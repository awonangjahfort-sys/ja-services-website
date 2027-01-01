import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

// POST /api/admin/commission   body: { id: "<purchase request id>" }
//
// Called by the admin dashboard right after an order is marked "delivered".
// Sends the sale to the private earnings sheet (Google Apps Script) so the
// referrer's balance goes up. Safe to call twice: the sheet ignores an order
// it has already recorded, and commission_logged_at is set once it succeeds.
//
// Rules live in the sheet (Settings tab): 5% retail / 2% wholesale, nothing on
// Importation or Masterclass, nothing if the buyer is the referrer.

function normalisePhone(raw: string | null | undefined): string {
  let d = String(raw || "").replace(/\D/g, "");
  if (d.length === 9 && d.startsWith("6")) d = "237" + d;
  return d;
}

export async function POST(req: Request) {
  // 1. Only a signed-in admin may do this.
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });

  const { data: me } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (me?.role !== "admin") return NextResponse.json({ error: "Not allowed" }, { status: 403 });

  const { id } = (await req.json().catch(() => ({}))) as { id?: string };
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const scriptUrl = process.env.EARNINGS_SCRIPT_URL;
  const secret = process.env.EARNINGS_SECRET;
  if (!scriptUrl || !secret) {
    return NextResponse.json(
      { ok: false, error: "Referral sheet is not connected yet (EARNINGS_SCRIPT_URL / EARNINGS_SECRET missing in Vercel)." },
      { status: 500 }
    );
  }

  // 2. Read the order (service role: the customer's profile is needed).
  const admin = createAdminClient();
  const { data: order, error } = await admin
    .from("purchase_requests")
    .select("id, type, status, amount_xaf, ref_code, price_mode, contact_phone, commission_logged_at, created_at, profiles(full_name, phone)")
    .eq("id", id)
    .single();
  if (error || !order) return NextResponse.json({ error: "Order not found" }, { status: 404 });

  if (order.commission_logged_at) return NextResponse.json({ ok: true, result: "already_logged" });
  if (order.status !== "delivered") {
    return NextResponse.json({ ok: false, error: "Only delivered orders earn commission." }, { status: 400 });
  }
  if (order.type !== "product_order" || !order.ref_code) {
    return NextResponse.json({ ok: true, result: "no_referral" });
  }
  if (!order.amount_xaf || order.amount_xaf <= 0) {
    return NextResponse.json({ ok: false, error: "This order has no amount." }, { status: 400 });
  }

  const prof = (Array.isArray(order.profiles) ? order.profiles[0] : order.profiles) as
    | { full_name: string | null; phone: string | null }
    | null;
  const customerPhone = normalisePhone(prof?.phone || order.contact_phone);
  if (customerPhone.length < 9) {
    return NextResponse.json(
      { ok: false, error: "The customer has no phone number, so the sale cannot be matched. Add it to the Sales tab by hand." },
      { status: 400 }
    );
  }

  // 3. Send it to the sheet.
  let data: { ok?: boolean; result?: string; error?: string } = {};
  try {
    const res = await fetch(scriptUrl, {
      method: "POST",
      redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "addsale",
        secret,
        orderId: order.id,
        refCode: order.ref_code,
        customerPhone,
        customerName: prof?.full_name || "",
        orderType: order.price_mode === "wholesale" ? "Wholesale" : "Product",
        amount: order.amount_xaf,
        date: new Date().toISOString().slice(0, 10),
      }),
    });
    data = await res.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Could not reach the referral sheet. Try again in a minute." }, { status: 502 });
  }

  if (!data.ok) {
    return NextResponse.json({ ok: false, error: data.error || "The sheet refused the sale." }, { status: 502 });
  }

  await admin.from("purchase_requests").update({ commission_logged_at: new Date().toISOString() }).eq("id", id);
  return NextResponse.json({ ok: true, result: data.result || "logged" });
}
