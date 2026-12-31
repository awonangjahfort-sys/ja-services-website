import Script from "next/script";
import { VisitorTracker } from "@/components/VisitorTracker";

const SITE_CSS = `  :root{
    --navy:#16264F; --navy2:#1E3364; --navy3:#0F1B38;
    --gold:#C79A3C; --gold2:#E8C874;
    --cream:#F2EFE8; --muted:#9FB0D1; --faint:#7C8AAE;
    --copper:#D98C4A;
    --ease-soft: cubic-bezier(.25,.8,.4,1);
  }
  @media (prefers-reduced-motion: reduce){
    *{ animation-duration:.001ms !important; animation-iteration-count:1 !important; transition-duration:.001ms !important; }
  }
  *{box-sizing:border-box; margin:0; padding:0;}
  body{
    font-family:-apple-system,Inter,system-ui,sans-serif;
    background:var(--navy); color:var(--cream);
    min-height:100vh; padding-bottom:64px;
  }
  a{color:inherit; text-decoration:none;}
  button{font-family:inherit; cursor:pointer; border:none;}
  img{max-width:100%; display:block;}

  .topbar{
    position:sticky; top:0; z-index:40;
    background:rgba(22,38,79,0.97); backdrop-filter:blur(6px);
    border-bottom:1px solid rgba(232,200,116,0.2);
  }
  .topbar-inner{
    max-width:1100px; margin:0 auto; padding:10px 16px;
    display:flex; align-items:center; justify-content:space-between; gap:10px;
  }
  .logo-row{display:flex; align-items:center; gap:10px; background:none; cursor:pointer;}
  .logo-img{width:36px; height:36px; border-radius:6px; background:#fff; object-fit:contain;}
  .logo-text .t1{font-weight:700; font-size:15px; color:var(--cream);}
  .logo-text .t2{font-size:9px; letter-spacing:.2em; color:var(--gold2); font-weight:600;}
  .nav-links{display:none; gap:4px;}
  .nav-links button{
    padding:8px 14px; font-size:14px; font-weight:500; border-radius:6px;
    background:transparent; color:var(--cream);
  }
  .nav-links button:hover{background:rgba(232,200,116,0.15);}
  @media(min-width:768px){ .nav-links{display:flex;} }
  .right-controls{ display:flex; align-items:center; gap:8px; }
  .admin-btn{
    display:flex; align-items:center; gap:6px; font-size:12px; font-weight:600;
    padding:8px 12px; border-radius:6px; border:1px solid rgba(232,200,116,0.4);
    color:var(--gold2); background:transparent; white-space:nowrap;
    transition: background .15s var(--ease-soft), transform .1s var(--ease-soft);
  }
  .admin-btn:hover{ background:rgba(232,200,116,0.1); }
  .admin-btn:active{ transform: scale(0.96); background:rgba(232,200,116,0.2); }
  .admin-btn.active{ background:var(--gold2); color:var(--navy); border-color:var(--gold2); }

  .lang-select{
    position:relative;
  }
  .lang-btn{
    display:flex; align-items:center; gap:5px; font-size:12px; font-weight:700;
    padding:8px 10px; border-radius:6px; border:1px solid rgba(232,200,116,0.4);
    color:var(--gold2); background:transparent;
  }
  .lang-menu{
    display:none; position:absolute; right:0; top:calc(100% + 6px);
    background:var(--navy2); border:1px solid rgba(232,200,116,0.3); border-radius:8px;
    min-width:150px; overflow:hidden; z-index:50; box-shadow:0 8px 24px rgba(0,0,0,0.4);
  }
  .lang-menu.show{ display:block; }
  .lang-option{
    width:100%; text-align:left; padding:10px 14px; font-size:13px; color:var(--cream);
    background:transparent; display:flex; align-items:center; justify-content:space-between;
  }
  .lang-option:hover{ background:rgba(232,200,116,0.12); }
  .lang-option.selected{ color:var(--gold2); font-weight:700; }

  .bottombar{
    position:fixed; bottom:0; left:0; right:0; z-index:40;
    background:var(--navy3); border-top:1px solid rgba(232,200,116,0.25);
    display:grid; grid-template-columns:repeat(4,1fr);
  }
  @media(min-width:768px){ .bottombar{display:none;} }
  .bottombar button{
    background:transparent; display:flex; flex-direction:column; align-items:center;
    gap:4px; padding:10px 0; font-size:10px; font-weight:600; color:var(--faint);
  }
  .bottombar button.active{ color:var(--gold2); }
  .bottombar svg{width:19px; height:19px;}

  .wrap{ max-width:1100px; margin:0 auto; padding:40px 20px; }
  .crumbs{ display:flex; flex-wrap:wrap; gap:6px; font-size:12px; color:var(--muted); margin-bottom:24px; align-items:center; }
  .crumbs button{ background:none; color:var(--muted); text-decoration:underline; font-weight:500; }
  .crumbs .current{ color:var(--gold2); font-weight:600; }
  .tag{ font-size:10px; font-weight:700; letter-spacing:.15em; color:var(--gold2); margin-bottom:8px; }
  h2{ font-size:30px; font-weight:900; color:var(--cream); margin-bottom:8px; }
  .sub{ color:var(--muted); font-size:14px; max-width:640px; line-height:1.6; }

  @keyframes heroEnter{
    from{ opacity:0; transform:translateY(22px); }
    to{ opacity:1; transform:translateY(0); }
  }
  .hero{ position:relative; overflow:hidden; }
  .hero .pill{ animation:heroEnter .9s var(--ease-soft) both; animation-delay:.1s; }
  .hero h1{ animation:heroEnter .9s var(--ease-soft) both; animation-delay:.32s; }
  .hero p{ animation:heroEnter .9s var(--ease-soft) both; animation-delay:.54s; }
  .hero-btns{ animation:heroEnter .9s var(--ease-soft) both; animation-delay:.76s; }
  .cards .card{ animation:heroEnter .9s var(--ease-soft) both; }
  .cards .card:nth-child(1){ animation-delay:.98s; }
  .cards .card:nth-child(2){ animation-delay:1.14s; }
  .cards .card:nth-child(3){ animation-delay:1.30s; }
  .hero-inner{ max-width:1100px; margin:0 auto; padding:64px 20px 96px; position:relative; }
  .hero img.brand{ width:110px; border-radius:10px; background:#fff; padding:6px; margin-bottom:28px; }
  .pill{
    display:inline-flex; align-items:center; gap:8px; font-size:12px; font-weight:600;
    letter-spacing:.15em; color:var(--gold2); border:1px solid rgba(232,200,116,0.4);
    border-radius:999px; padding:6px 14px; margin-bottom:24px;
  }
  h1{ font-size:38px; font-weight:900; line-height:1.08; color:#fff; max-width:640px; }
  h1 span{ color:var(--gold2); }
  .hero p{ color:#C9D2E3; margin-top:22px; max-width:520px; font-size:15px; line-height:1.6; }
  .hero-btns{ display:flex; flex-wrap:wrap; gap:12px; margin-top:34px; }
  .btn-gold{ background:var(--gold2); color:var(--navy); font-weight:700; padding:12px 24px; border-radius:6px; font-size:14px; }
  .btn-outline{ border:1px solid rgba(232,200,116,0.5); color:var(--gold2); font-weight:600; padding:12px 24px; border-radius:6px; font-size:14px; background:transparent; }

  .cards{ display:grid; gap:18px; grid-template-columns:1fr; padding:0 20px 56px; max-width:1100px; margin:0 auto; }
  @media(min-width:768px){ .cards{ grid-template-columns:repeat(3,1fr); } }
  .card{
    text-align:left; background:var(--navy2); border:1px solid rgba(232,200,116,0.22);
    border-radius:14px; padding:24px; transition:transform .25s var(--ease-soft), box-shadow .25s var(--ease-soft), border-color .2s;
  }
  .card:hover, .card:active{ border-color:var(--gold2); box-shadow:0 14px 32px rgba(0,0,0,0.35); transform:translateY(-4px); }
  .card-top{ display:flex; align-items:center; justify-content:space-between; margin-bottom:20px; }
  .card-icon{ width:44px; height:44px; border-radius:10px; background:var(--gold2); display:flex; align-items:center; justify-content:center; }
  .card-icon svg{ width:20px; height:20px; color:var(--navy); }
  .card h3{ font-size:18px; font-weight:700; color:var(--cream); margin-bottom:8px; }
  .card p{ font-size:14px; color:var(--muted); line-height:1.6; margin-bottom:16px; }
  .card .explore{ font-size:14px; font-weight:600; color:var(--gold2); }

  .cat-grid{ display:grid; grid-template-columns:repeat(2,1fr); gap:14px; }
  @media(min-width:768px){ .cat-grid{ grid-template-columns:repeat(4,1fr); } }
  .cat-card{
    background:var(--navy2); border:1px solid rgba(232,200,116,0.2); border-radius:10px;
    padding:16px; text-align:left; transition:transform .22s var(--ease-soft), box-shadow .22s var(--ease-soft), border-color .2s;
  }
  .cat-card:hover, .cat-card:active{ border-color:var(--gold2); box-shadow:0 10px 24px rgba(0,0,0,0.3); transform:translateY(-3px); }
  .cat-emoji{ font-size:24px; margin-bottom:10px; }
  .cat-name{ font-weight:700; font-size:14px; color:var(--cream); margin-bottom:4px; }
  .cat-blurb{ font-size:12px; color:var(--muted); }
  .cat-count{ font-size:10px; color:var(--gold2); font-weight:600; margin-top:8px; }

  .back-btn{
    display:inline-flex; align-items:center; gap:6px; font-size:14px; font-weight:600;
    color:var(--gold2); background:var(--navy2); border:1px solid rgba(232,200,116,0.25);
    border-radius:6px; padding:8px 12px; margin-bottom:24px;
  }

  .prod-grid{ display:grid; grid-template-columns:1fr; gap:20px; }
  @media(min-width:640px){ .prod-grid{ grid-template-columns:repeat(2,1fr); } }
  @media(min-width:1024px){ .prod-grid.import{ grid-template-columns:repeat(3,1fr); } }
  @media(min-width:1024px){ .prod-grid.ready{ grid-template-columns:repeat(4,1fr); } }
  .prod-card{ background:var(--navy2); border:1px solid rgba(232,200,116,0.2); border-radius:12px; overflow:hidden; transition:transform .25s var(--ease-soft), box-shadow .25s var(--ease-soft), border-color .2s; }
  .prod-card:hover, .prod-card:active{ border-color:var(--gold2); box-shadow:0 14px 30px rgba(0,0,0,0.35); transform:translateY(-4px); }
  .prod-card img{ width:100%; height:220px; object-fit:contain; background:#0F1B38; }
  .img-slider{ position:relative; width:100%; height:220px; overflow:hidden; background:#0F1B38; }
  .img-slider .slider-track{ display:flex; height:100%; transition:transform 0.35s var(--ease-soft); touch-action:pan-y; }
  .img-slider .slider-track img{ width:100%; height:220px; object-fit:contain; flex-shrink:0; background:#0F1B38; }
  .slider-arrow{ position:absolute; top:50%; transform:translateY(-50%); background:rgba(15,27,56,0.65); color:#F2EFE8; border:none; width:26px; height:26px; border-radius:50%; cursor:pointer; z-index:2; font-size:15px; display:flex; align-items:center; justify-content:center; line-height:1; }
  .slider-arrow:hover{ background:rgba(15,27,56,0.9); }
  .slider-arrow.left{ left:6px; }
  .slider-arrow.right{ right:6px; }
  .slider-dots{ position:absolute; bottom:7px; left:0; right:0; display:flex; justify-content:center; gap:5px; z-index:2; }
  .slider-dots .dot{ width:6px; height:6px; border-radius:50%; background:rgba(255,255,255,0.45); cursor:pointer; }
  .slider-dots .dot.active{ background:#E8C874; }
  .prod-body{ padding:16px; }
  .prod-id{ font-size:10px; font-weight:700; letter-spacing:.15em; color:var(--gold2); margin-bottom:4px; }
  .prod-name{ font-weight:700; font-size:14px; color:var(--cream); margin-bottom:4px; }
  .prod-desc{ font-size:12px; color:var(--muted); line-height:1.5; margin-bottom:12px; }
  .price-box{ background:var(--navy3); border:1px solid rgba(232,200,116,0.25); border-radius:6px; padding:10px; margin-bottom:12px; }
  .price-row{ display:flex; justify-content:space-between; font-size:12px; margin-bottom:4px; }
  .price-row span:first-child{ color:var(--muted); }
  .price-row span:last-child{ color:var(--gold2); font-weight:700; }
  .no-price{ display:flex; align-items:center; gap:6px; font-size:12px; color:var(--muted); margin-bottom:12px; }
  .prod-price{ font-size:20px; font-weight:900; color:var(--gold2); margin-bottom:12px; }
  .prod-price small{ display:block; font-size:11px; color:var(--muted); font-weight:400; }
  .btn-full{
    width:100%; background:var(--gold2); color:var(--navy); font-weight:700; font-size:12px;
    padding:11px 0; border-radius:6px; display:flex; align-items:center; justify-content:center; gap:6px;
    transition:transform .15s var(--ease-soft), background .15s;
  }
  .btn-full:hover{ background:var(--copper); color:#fff; }
  .btn-full:active{ transform:scale(0.97); }

  .modal-overlay{
    display:none; position:fixed; inset:0; background:rgba(0,0,0,0.6); z-index:60;
    align-items:center; justify-content:center; padding:20px;
  }
  .modal-overlay.show{ display:flex; }
  .modal{
    background:var(--navy2); border:1px solid rgba(232,200,116,0.25); border-radius:14px;
    padding:24px; max-width:420px; width:100%; max-height:90vh; overflow-y:auto; position:relative;
  }
  .modal-close{ position:absolute; top:14px; right:14px; color:var(--muted); background:none; font-size:20px; }
  .modal input, .modal textarea{
    width:100%; background:var(--navy); border:1px solid rgba(232,200,116,0.25); border-radius:6px;
    padding:10px 12px; font-size:14px; color:var(--cream); margin-bottom:10px; font-family:inherit;
  }
  .modal input::placeholder, .modal textarea::placeholder{ color:var(--faint); }

  .toggle-group{ display:inline-flex; background:var(--navy2); border:1px solid rgba(232,200,116,0.2); border-radius:8px; padding:4px; }
  .toggle-group button{ background:transparent; color:var(--cream); font-size:12px; font-weight:700; padding:8px 16px; border-radius:6px; }
  .toggle-group button.active{ background:var(--gold2); color:var(--navy); }

  .info-box{ background:var(--navy2); border:1px solid rgba(232,200,116,0.2); border-radius:14px; padding:28px; }
  .feature-list{ display:grid; grid-template-columns:1fr; gap:14px; margin-bottom:28px; }
  @media(min-width:640px){ .feature-list{ grid-template-columns:1fr 1fr; } }
  .feature-item{ display:flex; gap:12px; align-items:flex-start; font-size:14px; color:var(--cream); padding:10px 0; border-bottom:1px solid rgba(232,200,116,0.08); }
  .feature-item:last-child{ border-bottom:none; }
  .feature-item svg{ flex-shrink:0; width:20px; height:20px; color:var(--gold2); margin-top:1px; }
  .feature-item span{ font-weight:600; }
  .mc-hook{ font-size:17px; font-weight:700; color:var(--gold2); margin-bottom:14px; line-height:1.4; }
  .founder-line{ display:flex; gap:10px; align-items:flex-start; font-size:13px; color:#C9D2E3; background:var(--navy3); border:1px solid rgba(232,200,116,0.2); border-radius:10px; padding:12px 14px; margin-bottom:20px; }
  .founder-line svg{ flex-shrink:0; width:18px; height:18px; color:var(--gold2); margin-top:1px; }
  .social-row{ margin-top:20px; display:flex; flex-wrap:wrap; gap:12px; }
  .social-btn{
    display:flex; align-items:center; gap:8px; font-size:13px; font-weight:600; color:var(--cream);
    background:var(--navy2); border:1px solid rgba(232,200,116,0.25); border-radius:8px; padding:10px 14px;
    text-decoration:none; transition:transform .15s var(--ease-soft), border-color .15s;
  }
  .social-btn:hover, .social-btn:active{ border-color:var(--gold2); transform:translateY(-2px); }
  .social-btn svg{ width:16px; height:16px; flex-shrink:0; }
  .footer-social{ display:flex; gap:16px; }
  .footer-social a{ color:var(--muted); transition:color .15s; }
  .footer-social a:hover{ color:var(--gold2); }
  .footer-social svg{ width:18px; height:18px; }
  .cart-btn{ position:relative; background:var(--navy2); border:1px solid rgba(232,200,116,0.3); border-radius:8px; width:38px; height:38px; display:flex; align-items:center; justify-content:center; color:var(--cream); transition:border-color .15s; }
  .cart-btn:hover, .cart-btn:active{ border-color:var(--gold2); }
  .cart-btn svg{ width:18px; height:18px; }
  .cart-count{ position:absolute; top:-6px; right:-6px; background:var(--gold2); color:var(--navy); font-size:10px; font-weight:800; width:17px; height:17px; border-radius:50%; display:flex; align-items:center; justify-content:center; }
  .cart-row{ display:flex; gap:12px; align-items:center; padding:12px 0; border-bottom:1px solid rgba(232,200,116,0.12); }
  .cart-row img{ width:52px; height:52px; object-fit:cover; border-radius:8px; flex-shrink:0; }
  .cart-row-name{ font-size:13px; font-weight:600; margin-bottom:2px; }
  .cart-row-price{ font-size:12px; color:var(--muted); }
  .cart-qty{ display:flex; align-items:center; gap:8px; }
  .cart-qty button{ width:24px; height:24px; border-radius:6px; background:var(--navy3); border:1px solid rgba(232,200,116,0.25); color:var(--cream); font-weight:700; }
  .cart-remove{ font-size:11px; color:#E88686; text-decoration:underline; background:none; margin-left:10px; }
  .cart-total-row{ display:flex; justify-content:space-between; align-items:center; padding-top:16px; font-weight:700; font-size:15px; }
  .feature-item svg{ width:16px; height:16px; color:var(--gold2); margin-top:2px; flex-shrink:0; }
  .price-line{ display:flex; align-items:center; justify-content:space-between; border-top:1px solid rgba(232,200,116,0.2); padding-top:24px; flex-wrap:wrap; gap:16px; }
  .tier-grid{ display:grid; grid-template-columns:1fr 1fr; gap:16px; }
  @media (max-width:560px){ .tier-grid{ grid-template-columns:1fr; } }
  .tier-card{ position:relative; background:var(--navy3); border:1px solid rgba(232,200,116,0.25); border-radius:12px; padding:20px; text-align:left; transition:transform .2s var(--ease-soft), box-shadow .2s var(--ease-soft); }
  .tier-card:hover, .tier-card:active{ transform:translateY(-3px); box-shadow:0 10px 24px rgba(0,0,0,0.3); }
  .tier-card.tier-premium{ border-color:var(--gold2); background:linear-gradient(160deg, var(--navy3), var(--navy2)); }
  .tier-badge{ position:absolute; top:-11px; right:16px; background:var(--gold2); color:var(--navy); font-size:10px; font-weight:800; padding:3px 10px; border-radius:20px; letter-spacing:.03em; }
  .tier-name{ font-size:13px; font-weight:700; text-transform:uppercase; letter-spacing:.04em; color:var(--gold2); margin-bottom:6px; }
  .tier-price{ font-size:20px; font-weight:800; }
  .tier-usd{ font-size:12px; color:var(--muted); margin-bottom:10px; }
  .tier-note{ font-size:12px; color:#C9D2E3; line-height:1.5; margin-bottom:16px; min-height:52px; }
  .import-banner{
    margin-top:22px; background:linear-gradient(120deg, var(--navy2), var(--navy3));
    border:1px solid rgba(232,200,116,0.3); border-radius:14px; padding:20px 22px;
    display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;
  }
  .import-banner-title{ font-size:16px; font-weight:700; margin-bottom:4px; }
  .import-banner-sub{ font-size:13px; color:var(--muted); max-width:420px; }
  .price-big{ font-size:26px; font-weight:900; color:var(--gold2); }

  .pay-option{
    width:100%; display:flex; align-items:center; gap:10px; border:1px solid rgba(232,200,116,0.2);
    border-radius:8px; padding:14px; font-size:14px; font-weight:500; color:var(--cream);
    background:transparent; margin-bottom:10px;
  }
  .pay-option.selected{ border-color:var(--gold2); background:rgba(232,200,116,0.15); }
  .btn-disabled{ opacity:.4; pointer-events:none; }

  table{ width:100%; border-collapse:collapse; font-size:14px; }
  thead tr{ background:var(--navy3); color:var(--gold2); text-align:left; }
  th,td{ padding:12px 14px; }
  tbody tr:nth-child(even){ background:rgba(0,0,0,0.15); }
  .admin-table-wrap{ background:var(--navy2); border:1px solid rgba(232,200,116,0.2); border-radius:14px; overflow-x:auto; }

  .footer{ border-top:1px solid rgba(232,200,116,0.2); margin-top:40px; display:none; }
  @media(min-width:768px){ .footer{ display:block; } }
  .footer-inner{ max-width:1100px; margin:0 auto; padding:40px 20px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:20px; }
  .footer-links{ display:flex; gap:24px; font-size:13px; color:var(--muted); }
  .footer-links span{ display:flex; align-items:center; gap:6px; }

  .hidden{ display:none !important; }
  .callout{ margin-top:20px; display:flex; align-items:center; gap:10px; font-size:12px; color:var(--muted); background:var(--navy2); border:1px solid rgba(232,200,116,0.2); border-radius:10px; padding:14px 16px; max-width:480px; }

  /* referral base rules */
  .ref-banner{ background:rgba(232,200,116,0.14); border-bottom:1px solid rgba(232,200,116,0.3); color:var(--gold2); font-size:12px; font-weight:600; text-align:center; padding:8px 16px; }
  .ref-strip{ width:calc(100% - 40px); max-width:1060px; margin:-28px auto 56px; display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap; background:var(--navy2); border:1px solid rgba(232,200,116,0.3); border-radius:14px; padding:20px 22px; }
  .ref-strip-text{ display:flex; flex-direction:column; gap:4px; font-size:13px; color:var(--muted); max-width:620px; line-height:1.5; }
  .ref-strip-text strong{ color:var(--cream); font-size:16px; }
  .ref-steps{ display:grid; gap:18px; margin-bottom:24px; }
  .ref-step{ display:flex; gap:14px; align-items:flex-start; }
  .ref-num{ width:30px; height:30px; border-radius:50%; background:var(--gold2); color:var(--navy); font-weight:900; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
  .ref-step b{ display:block; color:var(--cream); font-size:15px; margin-bottom:2px; }
  .ref-step p{ color:var(--muted); font-size:13px; line-height:1.55; }
  .ref-h3{ font-size:16px; font-weight:700; color:var(--cream); margin-bottom:6px; }
  .ref-small{ font-size:13px; color:var(--muted); margin-bottom:14px; }
  .ref-row{ display:flex; gap:10px; flex-wrap:wrap; align-items:center; }
  .ref-row input{ flex:1; min-width:160px; background:var(--navy); border:1px solid rgba(232,200,116,0.25); border-radius:6px; padding:11px 12px; font-size:14px; color:var(--cream); font-family:inherit; text-transform:uppercase; }
  .ref-link-box{ margin:14px 0 12px; background:var(--navy3); border:1px solid rgba(232,200,116,0.25); border-radius:8px; padding:12px; word-break:break-all; font-size:13px; color:var(--gold2); }
  .ern-box{margin-top:8px;border:1px solid rgba(232,200,116,.35);border-radius:12px;overflow:hidden}
  .ern-row{display:flex;justify-content:space-between;gap:12px;padding:11px 14px;border-bottom:1px solid rgba(232,200,116,.18)}
  .ern-row:last-child{border-bottom:0;background:rgba(232,200,116,.12)}
  .ern-row b{color:#E8C874}
  .ref-a{ display:inline-block; text-decoration:none; }
  .ref-error{ color:#f5b3b3; font-size:12px; margin-top:10px; }
  .ref-rules{ padding-left:18px; color:var(--muted); font-size:13px; line-height:1.7; }
/* ===== Stitch home redesign (Dec 2026) ===== */
  :root{ --surface-deep:#071942; --surface-card:#1F2F58; --outline:#4E5D89; --ice:#DBE1FF;
         --font-head:"Radio Canada Big",-apple-system,Inter,system-ui,sans-serif; --font-body:"Red Hat Text",-apple-system,Inter,system-ui,sans-serif; }
  body{ font-family:var(--font-body); }
  h1,h2,h3,.logo-text .t1{ font-family:var(--font-head); }
  .topbar{ background:var(--surface-deep); border-bottom:1px solid var(--outline); }
  .topbar-inner{ padding:12px 20px; }
  .logo-text .t1{ font-size:17px; font-weight:700; letter-spacing:0; color:#fff; }
  .logo-text .t2{ font-size:12px; letter-spacing:.03em; font-weight:600; color:var(--gold2); text-align:left; }
  .lang-btn{ border-radius:999px; padding:10px 16px; font-size:12px; letter-spacing:.08em; border:1px solid var(--outline); background:var(--surface-card); min-height:44px; }
  .bottombar{ background:var(--surface-deep); border-top:1px solid var(--outline); }
  .bottombar button{ padding:12px 0 10px; min-height:56px; font-size:11px; }

  .hero{ border-bottom:1px solid var(--outline); background:var(--navy); }
  .hero-slides{ position:absolute; inset:0; pointer-events:none; }
  .hero-bg{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:right center; opacity:0; transition:opacity .9s ease-out; pointer-events:none; user-select:none; }
  .hero-bg.on{ opacity:.4; }
  @media(prefers-reduced-motion:reduce){ .hero-bg{ transition:none; } }
  .hero-shade{ position:absolute; inset:0; pointer-events:none; background:linear-gradient(to right,var(--navy) 0%,rgba(22,38,79,.85) 45%,rgba(22,38,79,.35) 100%); }
  .hero-inner{ padding:48px 20px 56px; z-index:1; }
  .pill{ border:0; padding:0; border-radius:0; font-size:12px; letter-spacing:.12em; font-weight:600; margin-bottom:20px; }
  h1{ font-size:32px; line-height:1.18; font-weight:700; letter-spacing:-.25px; max-width:680px; }
  .hero p{ color:var(--ice); font-size:17px; line-height:1.55; max-width:560px; margin-top:20px; }
  .hero-btns{ margin-top:28px; gap:14px; }
  .btn-gold,.btn-outline{ min-height:52px; padding:14px 26px; border-radius:10px; font-size:16px; font-weight:600; display:inline-flex; align-items:center; justify-content:center; }
  .btn-gold{ color:var(--surface-deep); }
  .btn-outline{ border:2px solid var(--gold2); }
  @media(max-width:560px){ .hero-btns .btn-gold,.hero-btns .btn-outline{ width:100%; } }
  @media(min-width:768px){ h1{ font-size:48px; line-height:1.17; letter-spacing:-.5px; } .hero-inner{ padding:56px 20px 64px; } }

  .cards{ padding:48px 20px 32px; gap:20px; }
  .card{ display:flex; flex-direction:column; background:var(--surface-card); border:1px solid var(--outline); border-radius:12px; padding:24px; }
  .card:hover{ border-color:var(--gold2); box-shadow:0 8px 24px rgba(0,0,0,.3); }
  .card-top{ margin-bottom:18px; }
  .card-top .tag{ display:none; }
  .card-icon{ width:48px; height:48px; border-radius:10px; background:var(--surface-deep); border:1px solid var(--outline); }
  .card-icon svg{ width:24px; height:24px; color:var(--gold2); }
  .card h3{ font-size:22px; font-weight:600; line-height:1.25; margin-bottom:10px; color:#fff; }
  .card p{ font-size:15px; line-height:1.6; color:var(--ice); margin-bottom:20px; }
  .card .explore{ font-size:16px; font-weight:600; margin-top:auto; }

  .ref-strip{ margin:0 auto 32px; width:calc(100% - 40px); background:var(--surface-card); border:2px solid var(--gold2); border-radius:12px; padding:22px 24px; gap:18px; }
  .ref-strip-ico{ width:32px; height:32px; color:var(--gold2); flex-shrink:0; }
  .ref-strip-head{ display:flex; gap:14px; align-items:flex-start; flex:1 1 320px; }
  .ref-strip-text{ color:var(--ice); font-size:15px; max-width:640px; }
  .ref-strip-text strong{ font-family:var(--font-head); font-size:22px; font-weight:600; color:#fff; line-height:1.25; }
  .ref-pct{ color:var(--gold2); font-variant-numeric:tabular-nums; }
  .ref-strip .btn-gold{ min-height:48px; }
  @media(max-width:560px){ .ref-strip .btn-gold{ width:100%; } }

  .trust-row{ width:calc(100% - 40px); max-width:1060px; margin:0 auto 48px; background:var(--surface-deep); border:1px solid var(--outline); border-radius:12px; padding:8px 24px; display:grid; grid-template-columns:1fr; }
  .trust-item{ display:flex; align-items:center; gap:14px; padding:14px 0; color:#fff; font-size:15px; border-bottom:1px solid var(--outline); }
  .trust-item:last-child{ border-bottom:0; }
  .trust-item svg{ width:24px; height:24px; color:var(--gold2); flex-shrink:0; }
  @media(min-width:768px){ .trust-row{ grid-template-columns:repeat(3,1fr); padding:12px 24px; } .trust-item{ border-bottom:0; border-left:1px solid var(--outline); padding:10px 22px; } .trust-item:first-child{ border-left:0; padding-left:0; } }

  .footer{ display:block; background:var(--surface-deep); border-top:1px solid var(--outline); margin-top:40px; }
  .footer-inner{ padding:32px 20px; flex-direction:column; align-items:flex-start; gap:20px; }
  @media(min-width:768px){ .footer-inner{ flex-direction:row; align-items:center; } }
  .footer-brand .fb1{ font-family:var(--font-head); font-size:18px; font-weight:600; color:#fff; }
  .footer-brand .fb2{ font-size:15px; color:var(--gold2); margin-top:2px; }
  .footer-actions{ display:flex; flex-wrap:wrap; align-items:center; gap:16px; }
  .footer-wa{ display:inline-flex; align-items:center; gap:10px; min-height:48px; padding:10px 22px; border:2px solid var(--gold2); border-radius:10px; background:var(--surface-card); color:var(--gold2); font-weight:600; font-size:16px; }
  .footer-wa svg{ width:20px; height:20px; fill:currentColor; }
  .footer-social{ display:flex; align-items:center; gap:10px; }
  .footer-social a{ width:44px; height:44px; border-radius:50%; background:var(--surface-card); border:1px solid var(--outline); display:flex; align-items:center; justify-content:center; color:var(--gold2); }
  .footer-social a:hover{ border-color:var(--gold2); }
  .footer-social svg{ width:20px; height:20px; fill:currentColor; }
  .footer-social svg.stroke{ fill:none; stroke:currentColor; stroke-width:2; }
  @media(max-width:480px){ .topbar-inner{ padding:10px 14px; gap:8px; } .logo-text .t1{ font-size:15px; } .logo-text .t2{ font-size:10.5px; white-space:nowrap; letter-spacing:0; } .admin-btn span{ display:none; } .admin-btn{ padding:10px; min-height:44px; } .lang-btn{ padding:10px 12px; } }
  body{ padding-bottom:70px; }
  @media(min-width:768px){ body{ padding-bottom:0; } }

  /* ===== Importation redesign: framed, uncropped product photos ===== */
  .prod-card{ background:var(--surface-card); border:1px solid var(--outline); border-radius:12px; display:flex; flex-direction:column; }
  .prod-card > img, .prod-card > .img-slider{ width:calc(100% - 28px); margin:14px 14px 0; border-radius:10px; border:1px solid var(--outline); background:#fff; }
  .prod-card > img{ height:250px; padding:10px; object-fit:contain; }
  .img-slider{ height:250px; background:#fff; }
  .img-slider .slider-track{ height:100%; }
  .img-slider .slider-track img{ height:250px; padding:10px; object-fit:contain; background:#fff; }
  .slider-arrow{ background:rgba(7,25,66,.78); width:32px; height:32px; font-size:18px; }
  .slider-dots{ bottom:8px; }
  .slider-dots .dot{ width:8px; height:8px; background:rgba(22,38,79,.25); }
  .slider-dots .dot.active{ background:#C79A3C; }
  .prod-body{ padding:16px 18px 18px; display:flex; flex-direction:column; flex:1; }
  .prod-id{ font-family:"Red Hat Mono",ui-monospace,monospace; font-size:12px; letter-spacing:.08em; margin-bottom:6px; }
  .prod-name{ font-family:var(--font-head); font-size:19px; font-weight:600; color:#fff; line-height:1.25; margin-bottom:8px; }
  .prod-desc{ font-size:14px; color:var(--ice); line-height:1.55; }
  .no-price{ margin-top:auto; padding-top:4px; font-size:14px; color:var(--ice); }
  .prod-body .btn-full{ min-height:48px; font-size:15px; border-radius:10px; color:var(--surface-deep); }
  .chips{ display:flex; flex-wrap:wrap; gap:8px; margin:0 0 12px; }
  .chip{ font-family:"Red Hat Mono",ui-monospace,monospace; font-size:12px; font-weight:600; color:#fff; background:var(--surface-deep); border:1px solid var(--outline); border-radius:999px; padding:5px 12px; }

  .cat-card{ display:flex; flex-direction:column; background:var(--surface-card); border:1px solid var(--outline); border-radius:12px; padding:18px; }
  .cat-card:hover{ border-color:var(--gold2); }
  .cat-ico{ width:44px; height:44px; border-radius:10px; background:var(--surface-deep); border:1px solid var(--outline); display:flex; align-items:center; justify-content:center; margin-bottom:14px; }
  .cat-ico svg{ width:22px; height:22px; fill:none; stroke:var(--gold2); stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }
  .cat-name{ font-family:var(--font-head); font-size:17px; font-weight:600; color:#fff; line-height:1.25; margin-bottom:6px; }
  .cat-blurb{ font-size:14px; color:var(--ice); line-height:1.5; }
  .cat-count{ font-family:"Red Hat Mono",ui-monospace,monospace; font-size:12px; font-weight:600; margin-top:auto; padding-top:12px; }
  .back-btn{ border:2px solid var(--gold2); background:transparent; border-radius:10px; min-height:44px; padding:8px 16px; font-size:15px; }
  .imp-extras{ margin-top:32px; display:grid; gap:16px; }
  .imp-general{ background:var(--surface-card); border:2px solid var(--gold2); border-radius:12px; padding:22px 24px; display:flex; flex-wrap:wrap; gap:16px; align-items:center; justify-content:space-between; }
  .imp-general p{ color:#fff; font-size:16px; line-height:1.5; max-width:560px; }
  .imp-join{ display:inline-flex; align-items:center; justify-content:center; gap:10px; min-height:52px; padding:12px 22px; border:2px solid var(--gold2); border-radius:12px; color:var(--gold2); font-weight:600; font-size:16px; text-align:center; }
  .imp-join svg{ width:20px; height:20px; fill:currentColor; flex-shrink:0; }
  @media(max-width:560px){ .imp-general .btn-gold{ width:100%; } .imp-join{ width:100%; } .prod-grid.import{ grid-template-columns:1fr; } }

  /* ===== Products redesign ===== */
  .prod-controls{ display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px; margin:22px 0 24px; }
  .toggle-group{ background:var(--surface-deep); border:1px solid var(--outline); border-radius:999px; padding:5px; }
  .toggle-group button{ min-height:44px; padding:10px 24px; border-radius:999px; font-size:15px; font-weight:600; }
  .toggle-group button.active{ color:var(--surface-deep); }
  .callout{ margin-top:0; max-width:none; flex:1 1 280px; font-size:14px; color:var(--ice); background:var(--surface-card); border:1px solid var(--outline); border-radius:12px; padding:12px 16px; }
  .callout svg{ width:22px; height:22px; color:var(--gold2); flex-shrink:0; }
  @media(min-width:768px){ .callout{ flex:0 1 auto; } }
  .prod-grid.ready{ grid-template-columns:1fr; }
  @media(min-width:600px){ .prod-grid.ready{ grid-template-columns:repeat(2,1fr); } }
  @media(min-width:1000px){ .prod-grid.ready{ grid-template-columns:repeat(4,1fr); } }
  .prod-price{ font-family:"Red Hat Mono",ui-monospace,monospace; font-size:24px; font-weight:600; color:var(--gold2); margin:4px 0 14px; letter-spacing:.01em; }
  .prod-price small{ font-family:var(--font-body); font-size:13px; color:var(--ice); letter-spacing:0; margin-top:2px; }
  .prod-body .btn-full svg{ width:20px; height:20px; fill:currentColor; flex-shrink:0; }
  .prod-body .btn-full{ gap:10px; margin-top:auto; }
  .prod-body .prod-price + .btn-full{ margin-top:auto; }
  .prod-grid.ready .prod-desc{ flex:1; }
  .ref-strip-flow{ margin:32px 0 0; width:100%; max-width:none; }

  /* ===== Refer & Earn redesign ===== */
  #view-refer .sub{ max-width:720px; }
  .ref-steps{ display:grid; grid-template-columns:1fr; gap:16px; margin:0 0 24px; }
  @media(min-width:800px){ .ref-steps{ grid-template-columns:repeat(3,1fr); gap:24px; } }
  .ref-step{ display:block; background:var(--surface-card); border:1px solid var(--outline); border-radius:16px; padding:22px; }
  .ref-step-top{ display:flex; align-items:center; justify-content:space-between; margin-bottom:12px; color:var(--gold2); }
  .ref-step-top svg{ width:26px; height:26px; }
  .ref-step b{ display:flex; align-items:center; gap:10px; font-family:var(--font-head); font-size:19px; color:#fff; margin:0; }
  .ref-num{ width:auto; height:auto; background:none; color:var(--gold2); font-family:"Red Hat Mono",monospace; font-size:19px; font-weight:600; }
  .ref-step p{ color:var(--ice); font-size:15px; line-height:1.6; margin:0; }
  .ref-join-btn{ width:100%; gap:10px; margin-bottom:28px; }
  .ref-join-btn svg{ width:20px; height:20px; flex-shrink:0; }
  @media(min-width:800px){ .ref-join-btn{ width:auto; min-width:300px; } }
  #view-refer .info-box{ background:var(--surface-card); border:1px solid var(--outline); border-radius:16px; padding:26px; }
  .ref-two{ display:grid; grid-template-columns:1fr; gap:20px; margin-bottom:20px; align-items:start; }
  @media(min-width:900px){ .ref-two{ grid-template-columns:1fr 1fr; gap:24px; } }
  #view-refer .ref-h3{ font-family:var(--font-head); font-size:22px; color:#fff; margin-bottom:8px; }
  #view-refer .ref-small{ color:var(--ice); font-size:14px; }
  #view-refer .ref-row{ gap:12px; }
  #view-refer .ref-row input{ background:var(--surface-deep); border:1px solid var(--outline); border-radius:10px; min-height:52px; padding:0 14px; font-family:"Red Hat Mono",ui-monospace,monospace; font-size:15px; color:#fff; flex:1 1 150px; }
  #view-refer .ref-row input::placeholder{ color:var(--ice); opacity:.7; text-transform:none; }
  #view-refer .ref-row .btn-gold{ width:100%; }
  #view-refer .ref-row-code .btn-gold{ width:auto; flex:0 0 auto; }
  #view-refer .ref-row .btn-outline{ width:auto; flex:1 1 140px; }
  #view-refer .ref-link-box{ background:var(--surface-deep); border:1px solid var(--outline); border-radius:10px; font-family:"Red Hat Mono",monospace; color:var(--gold2); }
  #view-refer #refLinkOut{ margin-top:16px; }
  #view-refer #refLinkOut .ref-row .btn-gold{ width:auto; flex:1 1 140px; }
  #view-refer .ern-box{ background:var(--surface-deep); border:1px solid var(--outline); border-radius:12px; margin-top:14px; }
  #view-refer .ern-row{ border-bottom:1px solid var(--outline); color:var(--ice); font-size:14px; }
  #view-refer .ern-row b{ font-family:"Red Hat Mono",monospace; color:var(--gold2); }
  #view-refer .ern-row:last-child{ background:rgba(232,200,116,.1); }
  @media(max-width:599px){ #view-refer .ref-row-code .btn-gold{ width:100%; flex:1 1 100%; } }
  #ernOut .ref-small{ margin-top:14px; }
  #ernOut .ref-a{ width:100%; text-align:center; }
  .ref-rules{ list-style:none; padding:0; display:grid; grid-template-columns:1fr; gap:14px 32px; margin-top:12px; }
  @media(min-width:800px){ .ref-rules{ grid-template-columns:1fr 1fr; } }
  .ref-rules li{ display:flex; gap:12px; align-items:flex-start; color:var(--ice); font-size:15px; line-height:1.6; }
  .ref-rules li svg{ width:20px; height:20px; color:var(--gold2); flex-shrink:0; margin-top:3px; }

  /* ===== Masterclass redesign ===== */
  .mc-grid{ display:grid; grid-template-columns:1fr; gap:20px; align-items:start; }
  @media(min-width:900px){ .mc-grid{ grid-template-columns:1.5fr 1fr; gap:28px; } .mc-side{ position:sticky; top:92px; } }
  #view-masterclass .info-box{ background:var(--surface-card); border:1px solid var(--outline); border-radius:16px; padding:26px; }
  .mc-list{ list-style:none; padding:0; margin:14px 0 0; display:grid; gap:16px; }
  .mc-list li{ display:flex; gap:12px; align-items:flex-start; color:var(--ice); font-size:16px; line-height:1.5; }
  .mc-list li > svg{ width:22px; height:22px; color:var(--gold2); flex-shrink:0; margin-top:1px; }
  .mc-list li.mc-ai{ background:var(--surface-deep); border:1px solid var(--gold2); border-radius:12px; padding:14px; color:#fff; }
  .mc-new{ display:inline-block; margin-right:10px; font-family:"Red Hat Mono",monospace; font-size:11px; font-weight:600; letter-spacing:.08em; color:var(--gold2); border:1px solid var(--gold2); border-radius:999px; padding:2px 9px; vertical-align:middle; }
  .mc-ai div{ display:flex; flex-direction:column; gap:6px; align-items:flex-start; }
  #view-masterclass .mc-enroll{ border:2px solid var(--gold2); }
  #view-masterclass .price-big{ font-size:30px; font-weight:600; }
  .mc-note{ color:var(--ice); font-size:14px; line-height:1.55; margin:6px 0 18px; }
  #view-masterclass .pay-option{ background:var(--surface-deep); border:1px solid var(--outline); border-radius:12px; min-height:52px; color:#fff; font-size:16px; margin-top:12px; }
  #view-masterclass .pay-option.selected{ border-color:var(--gold2); background:rgba(232,200,116,.12); }
  .mc-back{ width:100%; text-align:center; font-size:14px; color:var(--ice); background:none; margin-top:14px; min-height:44px; }
  #view-masterclass .btn-gold, #view-masterclass .btn-full{ width:100%; }
  #view-masterclass .btn-full svg{ width:20px; height:20px; flex-shrink:0; }
  .mc-done-ico{ color:var(--gold2); margin-bottom:10px; } .mc-done-ico svg{ width:48px; height:48px; }

  .mc-plans{ display:grid; gap:16px; }
  .mc-plan{ position:relative; }
  .mc-plan-prem{ border:2px solid var(--gold2) !important; }
  .mc-plan-name{ font-family:var(--font-head); font-size:20px; font-weight:700; color:#fff; margin-bottom:6px; }
  .mc-usd{ color:var(--ice); font-size:14px; margin-top:2px; }
  .mc-plan .price-big{ font-family:"Red Hat Mono",monospace; font-size:28px; font-weight:600; color:var(--gold2); }
  .mc-plan .btn-outline, .mc-plan .btn-gold{ width:100%; }
  .mc-badge{ position:absolute; top:-12px; right:18px; background:var(--gold2); color:var(--surface-deep); font-family:"Red Hat Mono",monospace; font-size:11px; font-weight:700; letter-spacing:.06em; padding:4px 12px; border-radius:999px; }
  .mc-fine{ color:var(--ice); opacity:.8; font-size:12px; line-height:1.5; }
  
  /* ===== Port adjustments for the full app ===== */
  .bg-slides{ position:fixed; inset:0; z-index:0; pointer-events:none; }
  .bg-slides img{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; opacity:0; transition:opacity 1.6s ease; }
  .bg-slides img.on{ opacity:1; }
  .bg-slides::after{ content:""; position:absolute; inset:0; background:linear-gradient(180deg,rgba(22,38,79,.52) 0,rgba(22,38,79,.62) 50%,rgba(15,27,56,.82) 100%); }
  #view-importation>.wrap,#view-products>.wrap,#view-masterclass>.wrap,#view-refer>.wrap{ position:relative; z-index:1; }
  #view-importation .info-box,#view-products .info-box,#view-masterclass .info-box,#view-refer .info-box,
  #view-importation .cat-card,#view-importation .prod-card,#view-products .prod-card,#view-importation .import-banner,
  #view-masterclass .tier-card,#view-products .callout,#view-refer .ref-step{ background:rgba(31,47,88,.88); backdrop-filter:blur(3px); -webkit-backdrop-filter:blur(3px); }
  #view-importation .search-box input,#view-importation #impSearch{ background:rgba(7,25,66,.85); }
  .import-banner{ border:2px solid var(--gold2); border-radius:16px; }
  .import-banner .btn-gold{ width:auto; min-width:200px; }
  .social-btn{ min-height:52px; border:2px solid var(--gold2); border-radius:12px; color:var(--gold2); background:rgba(7,25,66,.6); justify-content:center; font-weight:600; }
  .cart-btn{ width:48px; height:48px; border-radius:12px; border:1px solid var(--outline); background:var(--surface-deep); }
  .tier-card{ border:1px solid var(--outline); border-radius:16px; }
  .tier-card.tier-premium{ border:2px solid var(--gold2); }
  .tier-price{ font-family:"Red Hat Mono",ui-monospace,monospace; font-weight:600; color:var(--gold2); font-size:26px; }
  .tier-usd,.tier-note{ color:var(--ice); }
  .tier-name{ font-family:var(--font-head); font-size:18px; color:#fff; text-transform:none; letter-spacing:0; }
  .feature-item{ color:var(--ice); font-size:16px; }
  .feature-item svg{ width:20px; height:20px; }
  .feature-item.mc-ai{ background:var(--surface-deep); border:1px solid var(--gold2); border-radius:12px; padding:12px 14px; color:#fff; align-items:center; }
  .mc-new{ display:inline-block; margin-right:8px; font-family:"Red Hat Mono",monospace; font-size:11px; font-weight:600; letter-spacing:.08em; color:var(--gold2); border:1px solid var(--gold2); border-radius:999px; padding:2px 9px; }
  .prod-controls{ display:flex; flex-wrap:wrap; align-items:center; gap:14px; margin:22px 0 24px; }
  .prod-controls .callout{ margin:0; flex:1 1 260px; }
  .prod-grid.ready{ grid-template-columns:1fr; }
  @media(min-width:600px){ .prod-grid.ready{ grid-template-columns:repeat(2,1fr); } }
  @media(min-width:1000px){ .prod-grid.ready{ grid-template-columns:repeat(4,1fr); } }
  .cat-card .cat-ico{ margin-bottom:12px; }
  #view-importation .sub,#view-products .sub,#view-masterclass .sub,#view-refer .sub,.crumbs{ text-shadow:0 1px 8px rgba(7,25,66,.9); }
  #view-importation .sub,#view-products .sub,#view-masterclass .sub,#view-refer .sub{ color:var(--ice); }
  .ref-banner{ position:relative; z-index:5; }


  /* referral base rules */
  .ref-banner{ background:rgba(232,200,116,0.14); border-bottom:1px solid rgba(232,200,116,0.3); color:var(--gold2); font-size:12px; font-weight:600; text-align:center; padding:8px 16px; }
  .ref-strip{ width:calc(100% - 40px); max-width:1060px; margin:-28px auto 56px; display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap; background:var(--navy2); border:1px solid rgba(232,200,116,0.3); border-radius:14px; padding:20px 22px; }
  .ref-strip-text{ display:flex; flex-direction:column; gap:4px; font-size:13px; color:var(--muted); max-width:620px; line-height:1.5; }
  .ref-strip-text strong{ color:var(--cream); font-size:16px; }
  .ref-steps{ display:grid; gap:18px; margin-bottom:24px; }
  .ref-step{ display:flex; gap:14px; align-items:flex-start; }
  .ref-num{ width:30px; height:30px; border-radius:50%; background:var(--gold2); color:var(--navy); font-weight:900; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
  .ref-step b{ display:block; color:var(--cream); font-size:15px; margin-bottom:2px; }
  .ref-step p{ color:var(--muted); font-size:13px; line-height:1.55; }
  .ref-h3{ font-size:16px; font-weight:700; color:var(--cream); margin-bottom:6px; }
  .ref-small{ font-size:13px; color:var(--muted); margin-bottom:14px; }
  .ref-row{ display:flex; gap:10px; flex-wrap:wrap; align-items:center; }
  .ref-row input{ flex:1; min-width:160px; background:var(--navy); border:1px solid rgba(232,200,116,0.25); border-radius:6px; padding:11px 12px; font-size:14px; color:var(--cream); font-family:inherit; text-transform:uppercase; }
  .ref-link-box{ margin:14px 0 12px; background:var(--navy3); border:1px solid rgba(232,200,116,0.25); border-radius:8px; padding:12px; word-break:break-all; font-size:13px; color:var(--gold2); }
  .ern-box{margin-top:8px;border:1px solid rgba(232,200,116,.35);border-radius:12px;overflow:hidden}
  .ern-row{display:flex;justify-content:space-between;gap:12px;padding:11px 14px;border-bottom:1px solid rgba(232,200,116,.18)}
  .ern-row:last-child{border-bottom:0;background:rgba(232,200,116,.12)}
  .ern-row b{color:#E8C874}
  .ref-a{ display:inline-block; text-decoration:none; }
  .ref-error{ color:#f5b3b3; font-size:12px; margin-top:10px; }
  .ref-rules{ padding-left:18px; color:var(--muted); font-size:13px; line-height:1.7; }
/* ===== Stitch home redesign (Dec 2026) ===== */
  :root{ --surface-deep:#071942; --surface-card:#1F2F58; --outline:#4E5D89; --ice:#DBE1FF;
         --font-head:"Radio Canada Big",-apple-system,Inter,system-ui,sans-serif; --font-body:"Red Hat Text",-apple-system,Inter,system-ui,sans-serif; }
  body{ font-family:var(--font-body); }
  h1,h2,h3,.logo-text .t1{ font-family:var(--font-head); }
  .topbar{ background:var(--surface-deep); border-bottom:1px solid var(--outline); }
  .topbar-inner{ padding:12px 20px; }
  .logo-text .t1{ font-size:17px; font-weight:700; letter-spacing:0; color:#fff; }
  .logo-text .t2{ font-size:12px; letter-spacing:.03em; font-weight:600; color:var(--gold2); text-align:left; }
  .lang-btn{ border-radius:999px; padding:10px 16px; font-size:12px; letter-spacing:.08em; border:1px solid var(--outline); background:var(--surface-card); min-height:44px; }
  .bottombar{ background:var(--surface-deep); border-top:1px solid var(--outline); }
  .bottombar button{ padding:12px 0 10px; min-height:56px; font-size:11px; }

  .hero{ border-bottom:1px solid var(--outline); background:var(--navy); }
  .hero-slides{ position:absolute; inset:0; pointer-events:none; }
  .hero-bg{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:right center; opacity:0; transition:opacity .9s ease-out; pointer-events:none; user-select:none; }
  .hero-bg.on{ opacity:.4; }
  @media(prefers-reduced-motion:reduce){ .hero-bg{ transition:none; } }
  .hero-shade{ position:absolute; inset:0; pointer-events:none; background:linear-gradient(to right,var(--navy) 0%,rgba(22,38,79,.85) 45%,rgba(22,38,79,.35) 100%); }
  .hero-inner{ padding:48px 20px 56px; z-index:1; }
  .pill{ border:0; padding:0; border-radius:0; font-size:12px; letter-spacing:.12em; font-weight:600; margin-bottom:20px; }
  h1{ font-size:32px; line-height:1.18; font-weight:700; letter-spacing:-.25px; max-width:680px; }
  .hero p{ color:var(--ice); font-size:17px; line-height:1.55; max-width:560px; margin-top:20px; }
  .hero-btns{ margin-top:28px; gap:14px; }
  .btn-gold,.btn-outline{ min-height:52px; padding:14px 26px; border-radius:10px; font-size:16px; font-weight:600; display:inline-flex; align-items:center; justify-content:center; }
  .btn-gold{ color:var(--surface-deep); }
  .btn-outline{ border:2px solid var(--gold2); }
  @media(max-width:560px){ .hero-btns .btn-gold,.hero-btns .btn-outline{ width:100%; } }
  @media(min-width:768px){ h1{ font-size:48px; line-height:1.17; letter-spacing:-.5px; } .hero-inner{ padding:56px 20px 64px; } }

  .cards{ padding:48px 20px 32px; gap:20px; }
  .card{ display:flex; flex-direction:column; background:var(--surface-card); border:1px solid var(--outline); border-radius:12px; padding:24px; }
  .card:hover{ border-color:var(--gold2); box-shadow:0 8px 24px rgba(0,0,0,.3); }
  .card-top{ margin-bottom:18px; }
  .card-top .tag{ display:none; }
  .card-icon{ width:48px; height:48px; border-radius:10px; background:var(--surface-deep); border:1px solid var(--outline); }
  .card-icon svg{ width:24px; height:24px; color:var(--gold2); }
  .card h3{ font-size:22px; font-weight:600; line-height:1.25; margin-bottom:10px; color:#fff; }
  .card p{ font-size:15px; line-height:1.6; color:var(--ice); margin-bottom:20px; }
  .card .explore{ font-size:16px; font-weight:600; margin-top:auto; }

  .ref-strip{ margin:0 auto 32px; width:calc(100% - 40px); background:var(--surface-card); border:2px solid var(--gold2); border-radius:12px; padding:22px 24px; gap:18px; }
  .ref-strip-ico{ width:32px; height:32px; color:var(--gold2); flex-shrink:0; }
  .ref-strip-head{ display:flex; gap:14px; align-items:flex-start; flex:1 1 320px; }
  .ref-strip-text{ color:var(--ice); font-size:15px; max-width:640px; }
  .ref-strip-text strong{ font-family:var(--font-head); font-size:22px; font-weight:600; color:#fff; line-height:1.25; }
  .ref-pct{ color:var(--gold2); font-variant-numeric:tabular-nums; }
  .ref-strip .btn-gold{ min-height:48px; }
  @media(max-width:560px){ .ref-strip .btn-gold{ width:100%; } }

  .trust-row{ width:calc(100% - 40px); max-width:1060px; margin:0 auto 48px; background:var(--surface-deep); border:1px solid var(--outline); border-radius:12px; padding:8px 24px; display:grid; grid-template-columns:1fr; }
  .trust-item{ display:flex; align-items:center; gap:14px; padding:14px 0; color:#fff; font-size:15px; border-bottom:1px solid var(--outline); }
  .trust-item:last-child{ border-bottom:0; }
  .trust-item svg{ width:24px; height:24px; color:var(--gold2); flex-shrink:0; }
  @media(min-width:768px){ .trust-row{ grid-template-columns:repeat(3,1fr); padding:12px 24px; } .trust-item{ border-bottom:0; border-left:1px solid var(--outline); padding:10px 22px; } .trust-item:first-child{ border-left:0; padding-left:0; } }

  .footer{ display:block; background:var(--surface-deep); border-top:1px solid var(--outline); margin-top:40px; }
  .footer-inner{ padding:32px 20px; flex-direction:column; align-items:flex-start; gap:20px; }
  @media(min-width:768px){ .footer-inner{ flex-direction:row; align-items:center; } }
  .footer-brand .fb1{ font-family:var(--font-head); font-size:18px; font-weight:600; color:#fff; }
  .footer-brand .fb2{ font-size:15px; color:var(--gold2); margin-top:2px; }
  .footer-actions{ display:flex; flex-wrap:wrap; align-items:center; gap:16px; }
  .footer-wa{ display:inline-flex; align-items:center; gap:10px; min-height:48px; padding:10px 22px; border:2px solid var(--gold2); border-radius:10px; background:var(--surface-card); color:var(--gold2); font-weight:600; font-size:16px; }
  .footer-wa svg{ width:20px; height:20px; fill:currentColor; }
  .footer-social{ display:flex; align-items:center; gap:10px; }
  .footer-social a{ width:44px; height:44px; border-radius:50%; background:var(--surface-card); border:1px solid var(--outline); display:flex; align-items:center; justify-content:center; color:var(--gold2); }
  .footer-social a:hover{ border-color:var(--gold2); }
  .footer-social svg{ width:20px; height:20px; fill:currentColor; }
  .footer-social svg.stroke{ fill:none; stroke:currentColor; stroke-width:2; }
  @media(max-width:480px){ .topbar-inner{ padding:10px 14px; gap:8px; } .logo-text .t1{ font-size:15px; } .logo-text .t2{ font-size:10.5px; white-space:nowrap; letter-spacing:0; } .admin-btn span{ display:none; } .admin-btn{ padding:10px; min-height:44px; } .lang-btn{ padding:10px 12px; } }
  body{ padding-bottom:70px; }
  @media(min-width:768px){ body{ padding-bottom:0; } }

  /* ===== Importation redesign: framed, uncropped product photos ===== */
  .prod-card{ background:var(--surface-card); border:1px solid var(--outline); border-radius:12px; display:flex; flex-direction:column; }
  .prod-card > img, .prod-card > .img-slider{ width:calc(100% - 28px); margin:14px 14px 0; border-radius:10px; border:1px solid var(--outline); background:#fff; }
  .prod-card > img{ height:250px; padding:10px; object-fit:contain; }
  .img-slider{ height:250px; background:#fff; }
  .img-slider .slider-track{ height:100%; }
  .img-slider .slider-track img{ height:250px; padding:10px; object-fit:contain; background:#fff; }
  .slider-arrow{ background:rgba(7,25,66,.78); width:32px; height:32px; font-size:18px; }
  .slider-dots{ bottom:8px; }
  .slider-dots .dot{ width:8px; height:8px; background:rgba(22,38,79,.25); }
  .slider-dots .dot.active{ background:#C79A3C; }
  .prod-body{ padding:16px 18px 18px; display:flex; flex-direction:column; flex:1; }
  .prod-id{ font-family:"Red Hat Mono",ui-monospace,monospace; font-size:12px; letter-spacing:.08em; margin-bottom:6px; }
  .prod-name{ font-family:var(--font-head); font-size:19px; font-weight:600; color:#fff; line-height:1.25; margin-bottom:8px; }
  .prod-desc{ font-size:14px; color:var(--ice); line-height:1.55; }
  .no-price{ margin-top:auto; padding-top:4px; font-size:14px; color:var(--ice); }
  .prod-body .btn-full{ min-height:48px; font-size:15px; border-radius:10px; color:var(--surface-deep); }
  .chips{ display:flex; flex-wrap:wrap; gap:8px; margin:0 0 12px; }
  .chip{ font-family:"Red Hat Mono",ui-monospace,monospace; font-size:12px; font-weight:600; color:#fff; background:var(--surface-deep); border:1px solid var(--outline); border-radius:999px; padding:5px 12px; }

  .cat-card{ display:flex; flex-direction:column; background:var(--surface-card); border:1px solid var(--outline); border-radius:12px; padding:18px; }
  .cat-card:hover{ border-color:var(--gold2); }
  .cat-ico{ width:44px; height:44px; border-radius:10px; background:var(--surface-deep); border:1px solid var(--outline); display:flex; align-items:center; justify-content:center; margin-bottom:14px; }
  .cat-ico svg{ width:22px; height:22px; fill:none; stroke:var(--gold2); stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }
  .cat-name{ font-family:var(--font-head); font-size:17px; font-weight:600; color:#fff; line-height:1.25; margin-bottom:6px; }
  .cat-blurb{ font-size:14px; color:var(--ice); line-height:1.5; }
  .cat-count{ font-family:"Red Hat Mono",ui-monospace,monospace; font-size:12px; font-weight:600; margin-top:auto; padding-top:12px; }
  .back-btn{ border:2px solid var(--gold2); background:transparent; border-radius:10px; min-height:44px; padding:8px 16px; font-size:15px; }
  .imp-extras{ margin-top:32px; display:grid; gap:16px; }
  .imp-general{ background:var(--surface-card); border:2px solid var(--gold2); border-radius:12px; padding:22px 24px; display:flex; flex-wrap:wrap; gap:16px; align-items:center; justify-content:space-between; }
  .imp-general p{ color:#fff; font-size:16px; line-height:1.5; max-width:560px; }
  .imp-join{ display:inline-flex; align-items:center; justify-content:center; gap:10px; min-height:52px; padding:12px 22px; border:2px solid var(--gold2); border-radius:12px; color:var(--gold2); font-weight:600; font-size:16px; text-align:center; }
  .imp-join svg{ width:20px; height:20px; fill:currentColor; flex-shrink:0; }
  @media(max-width:560px){ .imp-general .btn-gold{ width:100%; } .imp-join{ width:100%; } .prod-grid.import{ grid-template-columns:1fr; } }

  /* ===== Products redesign ===== */
  .prod-controls{ display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px; margin:22px 0 24px; }
  .toggle-group{ background:var(--surface-deep); border:1px solid var(--outline); border-radius:999px; padding:5px; }
  .toggle-group button{ min-height:44px; padding:10px 24px; border-radius:999px; font-size:15px; font-weight:600; }
  .toggle-group button.active{ color:var(--surface-deep); }
  .callout{ margin-top:0; max-width:none; flex:1 1 280px; font-size:14px; color:var(--ice); background:var(--surface-card); border:1px solid var(--outline); border-radius:12px; padding:12px 16px; }
  .callout svg{ width:22px; height:22px; color:var(--gold2); flex-shrink:0; }
  @media(min-width:768px){ .callout{ flex:0 1 auto; } }
  .prod-grid.ready{ grid-template-columns:1fr; }
  @media(min-width:600px){ .prod-grid.ready{ grid-template-columns:repeat(2,1fr); } }
  @media(min-width:1000px){ .prod-grid.ready{ grid-template-columns:repeat(4,1fr); } }
  .prod-price{ font-family:"Red Hat Mono",ui-monospace,monospace; font-size:24px; font-weight:600; color:var(--gold2); margin:4px 0 14px; letter-spacing:.01em; }
  .prod-price small{ font-family:var(--font-body); font-size:13px; color:var(--ice); letter-spacing:0; margin-top:2px; }
  .prod-body .btn-full svg{ width:20px; height:20px; fill:currentColor; flex-shrink:0; }
  .prod-body .btn-full{ gap:10px; margin-top:auto; }
  .prod-body .prod-price + .btn-full{ margin-top:auto; }
  .prod-grid.ready .prod-desc{ flex:1; }
  .ref-strip-flow{ margin:32px 0 0; width:100%; max-width:none; }

  /* ===== Refer & Earn redesign ===== */
  #view-refer .sub{ max-width:720px; }
  .ref-steps{ display:grid; grid-template-columns:1fr; gap:16px; margin:0 0 24px; }
  @media(min-width:800px){ .ref-steps{ grid-template-columns:repeat(3,1fr); gap:24px; } }
  .ref-step{ display:block; background:var(--surface-card); border:1px solid var(--outline); border-radius:16px; padding:22px; }
  .ref-step-top{ display:flex; align-items:center; justify-content:space-between; margin-bottom:12px; color:var(--gold2); }
  .ref-step-top svg{ width:26px; height:26px; }
  .ref-step b{ display:flex; align-items:center; gap:10px; font-family:var(--font-head); font-size:19px; color:#fff; margin:0; }
  .ref-num{ width:auto; height:auto; background:none; color:var(--gold2); font-family:"Red Hat Mono",monospace; font-size:19px; font-weight:600; }
  .ref-step p{ color:var(--ice); font-size:15px; line-height:1.6; margin:0; }
  .ref-join-btn{ width:100%; gap:10px; margin-bottom:28px; }
  .ref-join-btn svg{ width:20px; height:20px; flex-shrink:0; }
  @media(min-width:800px){ .ref-join-btn{ width:auto; min-width:300px; } }
  #view-refer .info-box{ background:var(--surface-card); border:1px solid var(--outline); border-radius:16px; padding:26px; }
  .ref-two{ display:grid; grid-template-columns:1fr; gap:20px; margin-bottom:20px; align-items:start; }
  @media(min-width:900px){ .ref-two{ grid-template-columns:1fr 1fr; gap:24px; } }
  #view-refer .ref-h3{ font-family:var(--font-head); font-size:22px; color:#fff; margin-bottom:8px; }
  #view-refer .ref-small{ color:var(--ice); font-size:14px; }
  #view-refer .ref-row{ gap:12px; }
  #view-refer .ref-row input{ background:var(--surface-deep); border:1px solid var(--outline); border-radius:10px; min-height:52px; padding:0 14px; font-family:"Red Hat Mono",ui-monospace,monospace; font-size:15px; color:#fff; flex:1 1 150px; }
  #view-refer .ref-row input::placeholder{ color:var(--ice); opacity:.7; text-transform:none; }
  #view-refer .ref-row .btn-gold{ width:100%; }
  #view-refer .ref-row-code .btn-gold{ width:auto; flex:0 0 auto; }
  #view-refer .ref-row .btn-outline{ width:auto; flex:1 1 140px; }
  #view-refer .ref-link-box{ background:var(--surface-deep); border:1px solid var(--outline); border-radius:10px; font-family:"Red Hat Mono",monospace; color:var(--gold2); }
  #view-refer #refLinkOut{ margin-top:16px; }
  #view-refer #refLinkOut .ref-row .btn-gold{ width:auto; flex:1 1 140px; }
  #view-refer .ern-box{ background:var(--surface-deep); border:1px solid var(--outline); border-radius:12px; margin-top:14px; }
  #view-refer .ern-row{ border-bottom:1px solid var(--outline); color:var(--ice); font-size:14px; }
  #view-refer .ern-row b{ font-family:"Red Hat Mono",monospace; color:var(--gold2); }
  #view-refer .ern-row:last-child{ background:rgba(232,200,116,.1); }
  @media(max-width:599px){ #view-refer .ref-row-code .btn-gold{ width:100%; flex:1 1 100%; } }
  #ernOut .ref-small{ margin-top:14px; }
  #ernOut .ref-a{ width:100%; text-align:center; }
  .ref-rules{ list-style:none; padding:0; display:grid; grid-template-columns:1fr; gap:14px 32px; margin-top:12px; }
  @media(min-width:800px){ .ref-rules{ grid-template-columns:1fr 1fr; } }
  .ref-rules li{ display:flex; gap:12px; align-items:flex-start; color:var(--ice); font-size:15px; line-height:1.6; }
  .ref-rules li svg{ width:20px; height:20px; color:var(--gold2); flex-shrink:0; margin-top:3px; }

  /* ===== Masterclass redesign ===== */
  .mc-grid{ display:grid; grid-template-columns:1fr; gap:20px; align-items:start; }
  @media(min-width:900px){ .mc-grid{ grid-template-columns:1.5fr 1fr; gap:28px; } .mc-side{ position:sticky; top:92px; } }
  #view-masterclass .info-box{ background:var(--surface-card); border:1px solid var(--outline); border-radius:16px; padding:26px; }
  .mc-list{ list-style:none; padding:0; margin:14px 0 0; display:grid; gap:16px; }
  .mc-list li{ display:flex; gap:12px; align-items:flex-start; color:var(--ice); font-size:16px; line-height:1.5; }
  .mc-list li > svg{ width:22px; height:22px; color:var(--gold2); flex-shrink:0; margin-top:1px; }
  .mc-list li.mc-ai{ background:var(--surface-deep); border:1px solid var(--gold2); border-radius:12px; padding:14px; color:#fff; }
  .mc-new{ display:inline-block; margin-right:10px; font-family:"Red Hat Mono",monospace; font-size:11px; font-weight:600; letter-spacing:.08em; color:var(--gold2); border:1px solid var(--gold2); border-radius:999px; padding:2px 9px; vertical-align:middle; }
  .mc-ai div{ display:flex; flex-direction:column; gap:6px; align-items:flex-start; }
  #view-masterclass .mc-enroll{ border:2px solid var(--gold2); }
  #view-masterclass .price-big{ font-size:30px; font-weight:600; }
  .mc-note{ color:var(--ice); font-size:14px; line-height:1.55; margin:6px 0 18px; }
  #view-masterclass .pay-option{ background:var(--surface-deep); border:1px solid var(--outline); border-radius:12px; min-height:52px; color:#fff; font-size:16px; margin-top:12px; }
  #view-masterclass .pay-option.selected{ border-color:var(--gold2); background:rgba(232,200,116,.12); }
  .mc-back{ width:100%; text-align:center; font-size:14px; color:var(--ice); background:none; margin-top:14px; min-height:44px; }
  #view-masterclass .btn-gold, #view-masterclass .btn-full{ width:100%; }
  #view-masterclass .btn-full svg{ width:20px; height:20px; flex-shrink:0; }
  .mc-done-ico{ color:var(--gold2); margin-bottom:10px; } .mc-done-ico svg{ width:48px; height:48px; }

  .mc-plans{ display:grid; gap:16px; }
  .mc-plan{ position:relative; }
  .mc-plan-prem{ border:2px solid var(--gold2) !important; }
  .mc-plan-name{ font-family:var(--font-head); font-size:20px; font-weight:700; color:#fff; margin-bottom:6px; }
  .mc-usd{ color:var(--ice); font-size:14px; margin-top:2px; }
  .mc-plan .price-big{ font-family:"Red Hat Mono",monospace; font-size:28px; font-weight:600; color:var(--gold2); }
  .mc-plan .btn-outline, .mc-plan .btn-gold{ width:100%; }
  .mc-badge{ position:absolute; top:-12px; right:18px; background:var(--gold2); color:var(--surface-deep); font-family:"Red Hat Mono",monospace; font-size:11px; font-weight:700; letter-spacing:.06em; padding:4px 12px; border-radius:999px; }
  .mc-fine{ color:var(--ice); opacity:.8; font-size:12px; line-height:1.5; }
  
  /* ===== Port adjustments for the full app ===== */
  .bg-slides{ position:fixed; inset:0; z-index:0; pointer-events:none; }
  .bg-slides img{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; opacity:0; transition:opacity 1.6s ease; }
  .bg-slides img.on{ opacity:1; }
  .bg-slides::after{ content:""; position:absolute; inset:0; background:linear-gradient(180deg,rgba(22,38,79,.52) 0,rgba(22,38,79,.62) 50%,rgba(15,27,56,.82) 100%); }
  #view-importation>.wrap,#view-products>.wrap,#view-masterclass>.wrap,#view-refer>.wrap{ position:relative; z-index:1; }
  #view-importation .info-box,#view-products .info-box,#view-masterclass .info-box,#view-refer .info-box,
  #view-importation .cat-card,#view-importation .prod-card,#view-products .prod-card,#view-importation .import-banner,
  #view-masterclass .tier-card,#view-products .callout,#view-refer .ref-step{ background:rgba(31,47,88,.88); backdrop-filter:blur(3px); -webkit-backdrop-filter:blur(3px); }
  #view-importation .search-box input,#view-importation #impSearch{ background:rgba(7,25,66,.85); }
  .import-banner{ border:2px solid var(--gold2); border-radius:16px; }
  .import-banner .btn-gold{ width:auto; min-width:200px; }
  .social-btn{ min-height:52px; border:2px solid var(--gold2); border-radius:12px; color:var(--gold2); background:rgba(7,25,66,.6); justify-content:center; font-weight:600; }
  .cart-btn{ width:48px; height:48px; border-radius:12px; border:1px solid var(--outline); background:var(--surface-deep); }
  .tier-card{ border:1px solid var(--outline); border-radius:16px; }
  .tier-card.tier-premium{ border:2px solid var(--gold2); }
  .tier-price{ font-family:"Red Hat Mono",ui-monospace,monospace; font-weight:600; color:var(--gold2); font-size:26px; }
  .tier-usd,.tier-note{ color:var(--ice); }
  .tier-name{ font-family:var(--font-head); font-size:18px; color:#fff; text-transform:none; letter-spacing:0; }
  .feature-item{ color:var(--ice); font-size:16px; }
  .feature-item svg{ width:20px; height:20px; }
  .feature-item.mc-ai{ background:var(--surface-deep); border:1px solid var(--gold2); border-radius:12px; padding:12px 14px; color:#fff; align-items:center; }
  .mc-new{ display:inline-block; margin-right:8px; font-family:"Red Hat Mono",monospace; font-size:11px; font-weight:600; letter-spacing:.08em; color:var(--gold2); border:1px solid var(--gold2); border-radius:999px; padding:2px 9px; }
  .prod-controls{ display:flex; flex-wrap:wrap; align-items:center; gap:14px; margin:22px 0 24px; }
  .prod-controls .callout{ margin:0; flex:1 1 260px; }
  .prod-grid.ready{ grid-template-columns:1fr; }
  @media(min-width:600px){ .prod-grid.ready{ grid-template-columns:repeat(2,1fr); } }
  @media(min-width:1000px){ .prod-grid.ready{ grid-template-columns:repeat(4,1fr); } }
  .cat-card .cat-ico{ margin-bottom:12px; }
  #view-importation .sub,#view-products .sub,#view-masterclass .sub,#view-refer .sub,.crumbs{ text-shadow:0 1px 8px rgba(7,25,66,.9); }
  #view-importation .sub,#view-products .sub,#view-masterclass .sub,#view-refer .sub{ color:var(--ice); }
  .ref-banner{ position:relative; z-index:5; }

`;

const SITE_BODY_HTML = `
<div class="topbar">
  <div class="topbar-inner">
    <button class="logo-row" onclick="setView('home')">
      <img class="logo-img" src="data:image/jpeg;base64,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" alt="J.A Services" style="width:52px;height:36px;object-fit:contain;border-radius:6px;background:#fff;">
      <div class="logo-text"><div class="t1">J.A SERVICES</div><div class="t2" data-i18n="tagline">IMPORTING QUALITY</div></div>
    </button>
    <div class="nav-links">
      <button onclick="setView('home')" data-i18n="nav_home">Home</button>
      <button onclick="setView('importation')" data-i18n="nav_importation">Importation</button>
      <button onclick="setView('masterclass')" data-i18n="nav_masterclass">Masterclass</button>
      <button onclick="setView('products')" data-i18n="nav_products">Products</button>
    </div>
    <div class="right-controls">
      <div class="lang-select">
        <button class="lang-btn" onclick="toggleLangMenu()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z"/></svg>
          <span id="langBtnLabel">EN</span>
        </button>
        <div class="lang-menu" id="langMenu">
          <button class="lang-option selected" data-lang="en" onclick="setLang('en')">English <span>EN</span></button>
          <button class="lang-option" data-lang="fr" onclick="setLang('fr')">Fran&ccedil;ais <span>FR</span></button>
        </div>
      </div>
      <a href="/account" class="admin-btn" style="text-decoration:none;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/></svg>
        <span>My Account</span>
      </a>
    </div>
  </div>
</div>

<div id="refBanner" class="ref-banner hidden"></div>

<div id="view-home">
  <div class="hero">
    <div class="hero-slides" aria-hidden="true">
      <img class="hero-bg on" src="/images/hero-ship.jpg" alt="" width="1376" height="768">
      <img class="hero-bg" src="/images/hero-air.jpg" alt="" width="1376" height="768" loading="lazy">
      <img class="hero-bg" src="/images/hero-stock.jpg" alt="" width="1376" height="768" loading="lazy">
    </div>
    <div class="hero-shade"></div>
    <div class="hero-inner">
      <div class="pill" data-i18n="hero_pill">CONNECTING MARKETS, DELIVERING VALUE EVERYWHERE</div>
      <h1 data-i18n-html="hero_h1">Your bridge to <span>China's markets</span>, delivered to your door.</h1>
      <p data-i18n="hero_p">Source products through our platform, learn the trade with our Masterclass, or shop what's already on ground -- all under one roof.</p>
      <div class="hero-btns">
        <button class="btn-gold" onclick="setView('importation')" data-i18n="hero_btn1">Browse Importation Catalog</button>
        <button class="btn-outline" onclick="setView('products')" data-i18n="hero_btn2">Shop Ready Products</button>
      </div>
    </div>
  </div>
  <div class="cards">
    <button class="card" onclick="setView('importation')">
      <div class="card-top"><div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10V4"/><path d="M9 4h6"/></svg></div></div>
      <h3 data-i18n="card1_title">J.A Importation</h3>
      <p data-i18n="card1_desc">Browse product categories, book a session with us, and we handle sourcing, shipping and customs.</p>
      <span class="explore" data-i18n="explore">Explore &rarr;</span>
    </button>
    <button class="card" onclick="setView('masterclass')">
      <div class="card-top"><div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5-10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg></div></div>
      <h3 data-i18n="card2_title">Importation Masterclass</h3>
      <p data-i18n="card2_desc">Enroll and learn how to import from China yourself -- plus join our private WhatsApp group.</p>
      <span class="explore" data-i18n="explore">Explore &rarr;</span>
    </button>
    <button class="card" onclick="setView('products')">
      <div class="card-top"><div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg></div></div>
      <h3 data-i18n="card3_title">J.A Products</h3>
      <p data-i18n="card3_desc">Shop items we already have in stock. Retail or wholesale, we deliver across the world.</p>
      <span class="explore" data-i18n="explore">Explore &rarr;</span>
    </button>
  </div>
  <div id="refStrip" class="ref-strip"></div>
  <div class="trust-row">
    <div class="trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg><span data-i18n="trust1">Delivery across Cameroon</span></div>
    <div class="trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg><span data-i18n="trust2">Mobile Money accepted (MTN)</span></div>
    <div class="trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg><span data-i18n="trust3">WhatsApp support</span></div>
  </div>
</div>

<div id="view-importation" class="hidden">
<div class="bg-slides" aria-hidden="true"><img class="on" src="/images/bg/importation-1.jpg" alt=""><img class="" src="/images/bg/importation-2.jpg" alt="" loading="lazy"><img class="" src="/images/bg/importation-3.jpg" alt="" loading="lazy"></div>
  <div class="wrap">
    <div class="crumbs">
      <button onclick="setView('home')" data-i18n="crumb_home">J.A Services</button><span>&rsaquo;</span>
      <button id="importCrumbLink" onclick="showCategories()" data-i18n="nav_importation">Importation</button>
      <span id="importCrumbCat" class="hidden">&rsaquo; <span class="current" id="importCrumbCatName"></span></span>
      <span id="importCrumbBase" class="current" data-i18n="nav_importation">Importation</span>
    </div>
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
      <img src="LOGOSRC" alt="J.A Importation Hub" style="width:44px;height:44px;border-radius:8px;background:#fff;padding:3px;">
      <div class="tag" style="margin-bottom:0;" data-i18n="ctn01">J.A IMPORTATION</div>
    </div>
    <h2 id="importTitle" data-i18n="import_title">Browse categories, book a consultation</h2>
    <p class="sub" id="importSub" data-i18n="import_sub">No prices are shown here -- every product is sourced individually. Pick a category, choose a product, and book a slot with us.</p>

    <div class="import-banner">
      <div>
        <div class="import-banner-title">Not sure where to start?</div>
        <div class="import-banner-sub">Book a free consultation and we'll help you find the right product to import.</div>
      </div>
      <button class="btn-gold" onclick="openBooking(GENERAL_CONSULT_PRODUCT)">Book Consultation</button>
    </div>

    <div class="social-row">
      <a href="https://chat.whatsapp.com/EQCkLkERn077wAdNXlX7sS?s=cl&p=a&mlu=4" target="_blank" class="social-btn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
        Join the J.A Importation WhatsApp Community
      </a>
    </div>

    <div style="height:28px"></div>
    <div id="categoryGrid" class="cat-grid"></div>
    <div id="productSection" class="hidden">
      <button class="back-btn" onclick="showCategories()" data-i18n="all_categories">&larr; All categories</button>
      <div id="importProductGrid" class="prod-grid import"></div>
    </div>
  </div>
</div>

<div id="view-masterclass" class="hidden">
<div class="bg-slides" aria-hidden="true"><img class="on" src="/images/bg/masterclass-1.jpg" alt=""><img class="" src="/images/bg/masterclass-2.jpg" alt="" loading="lazy"><img class="" src="/images/bg/masterclass-3.jpg" alt="" loading="lazy"></div>
  <div class="wrap" style="max-width:820px;">
    <div class="crumbs"><button onclick="setView('home')" data-i18n="crumb_home">J.A Services</button><span>&rsaquo;</span><span class="current" data-i18n="nav_masterclass">Masterclass</span></div>
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
      <img src="data:image/jpeg;base64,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" alt="J.A Masterclass" style="width:44px;height:44px;border-radius:8px;background:#fff;padding:3px;">
      <div class="tag" style="margin-bottom:0;" data-i18n="ctn02">MASTERCLASS</div>
    </div>
    <h2 data-i18n="mc_title">J.A Importation Masterclass</h2>
    <p class="sub" style="margin-bottom:28px;" data-i18n="mc_sub">Learn how to source, negotiate and import goods from China yourself -- from finding verified suppliers to handling shipping and customs. Enroll and get instant access to our private WhatsApp group.</p>

    <div id="mcStepInfo" class="info-box">
      <div class="mc-hook">Everything you need to start importing profitably from China -- even with zero experience.</div>
      <div class="founder-line">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2 4 6v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6z"/><path d="m9 12 2 2 4-4"/></svg>
        <span>Importing from China since 2023 -- proven quality products, delivered on time, across every category we source.</span>
      </div>
      <div class="feature-list">
        <div class="feature-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21 21-4.3-4.3"/><circle cx="11" cy="11" r="8"/><path d="m8 11 2 2 4-4"/></svg><span data-i18n="mc_f1">Finding & vetting verified suppliers</span></div>
        <div class="feature-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg><span data-i18n="mc_f2">Negotiating price & MOQs</span></div>
        <div class="feature-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10V4"/><path d="M9 4h6"/></svg><span data-i18n="mc_f3">Understanding shipping terms (FOB, CIF)</span></div>
        <div class="feature-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M9 13h6"/><path d="M9 17h6"/></svg><span data-i18n="mc_f4">Customs & import duties in Cameroon</span></div>
        <div class="feature-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16.5 9.4 7.55 4.24"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="M3.29 7 12 12l8.71-5"/><path d="M12 22V12"/></svg><span data-i18n="mc_f5">Consolidating shipments to save cost</span></div>
        <div class="feature-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l7.29-7.29c.94-.94.94-2.48 0-3.42L12 2Z"/><path d="M7 7h.01"/></svg><span data-i18n="mc_f6">Pricing your goods for resale</span></div>
        <div class="feature-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg><span>Setting up your Facebook Marketplace page</span></div>
        <div class="feature-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg><span>Setting up WhatsApp Business</span></div>
        <div class="feature-item mc-ai"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/></svg><span><span class="mc-new" data-i18n="mc_new">NEW</span><span data-i18n="mc_f7">Managing your business with AI: reduce your workload and improve your business</span></span></div>
        <div class="feature-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg><span>Running online marketing on Facebook & WhatsApp</span></div>
      </div>

      <h3 style="font-size:15px;font-weight:700;margin:26px 0 14px;">Choose your plan</h3>
      <div class="tier-grid">
        <div class="tier-card" id="tierStandardCard">
          <div class="tier-name">Standard</div>
          <div class="tier-price">15,000 FCFA</div>
          <div class="tier-usd">~ $27 USD (fees included)</div>
          <div class="tier-note">Full training, all topics above</div>
          <button class="btn-gold btn-full" onclick="selectTier('standard')">Choose Standard</button>
        </div>
        <div class="tier-card tier-premium" id="tierPremiumCard">
          <div class="tier-badge">MOST POPULAR</div>
          <div class="tier-name">Premium</div>
          <div class="tier-price">25,000 FCFA</div>
          <div class="tier-usd">$45 USD (fees included)</div>
          <div class="tier-note">Everything in Standard + a free Mystery Box, imported together with the group during the class</div>
          <button class="btn-gold btn-full" onclick="selectTier('premium')">Choose Premium</button>
        </div>
      </div>
      <div style="font-size:11px;color:var(--muted);margin-top:10px;">Includes WhatsApp group access.</div>
    </div>

    <div id="mcStepPay" class="info-box hidden" style="max-width:420px;">
      <h3 style="font-size:16px;font-weight:700;margin-bottom:16px;" data-i18n="mc_choose_pay">Choose payment method</h3>
      <button class="pay-option" data-method="momo" onclick="selectPay(this,'momo')" data-i18n="pay_momo">MTN Mobile Money</button>
      <div id="momoDetails" class="hidden" style="font-size:13px;background:var(--navy3);border:1px solid rgba(232,200,116,0.2);border-radius:8px;padding:12px;margin-top:10px;">
        Send payment to <strong>+237 670 303 644</strong><br>Name on account: <strong>JAHFORT AWONANG</strong>
      </div>
      <button class="btn-gold btn-full btn-disabled" id="payBtn" onclick="mcStep('done')" style="margin-top:8px;">Pay</button>
      <button style="width:100%;text-align:center;font-size:12px;color:var(--muted);background:none;margin-top:12px;" onclick="mcStep('info')" data-i18n="back">Back</button>
    </div>

    <div id="mcStepDone" class="info-box hidden" style="max-width:420px; text-align:center;">
      <div style="font-size:42px;margin-bottom:8px;">&#10003;</div>
      <h3 style="font-size:18px;font-weight:700;margin-bottom:8px;" data-i18n="mc_done_title">You're enrolled</h3>
      <p style="font-size:14px;color:var(--muted);margin-bottom:20px;">Send us a screenshot of your payment on WhatsApp so we can confirm your seat and add you to the group.</p>
      <a class="btn-gold btn-full" id="mcWaProofBtn" href="#" target="_blank" style="display:block;text-decoration:none;">Send Payment Proof on WhatsApp</a>
    </div>
  </div>
</div>

<div id="view-products" class="hidden">
<div class="bg-slides" aria-hidden="true"><img class="on" src="/images/bg/products-1.jpg" alt=""><img class="" src="/images/bg/products-2.jpg" alt="" loading="lazy"><img class="" src="/images/bg/products-3.jpg" alt="" loading="lazy"></div>
  <div class="wrap">
    <div class="crumbs"><button onclick="setView('home')" data-i18n="crumb_home">J.A Services</button><span>&rsaquo;</span><span class="current" data-i18n="nav_products">Products</span></div>
    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;margin-bottom:28px;">
      <div><div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
        <img src="data:image/jpeg;base64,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" alt="J.A Products" style="width:44px;height:44px;border-radius:8px;background:#fff;padding:3px;">
        <div class="tag" style="margin-bottom:0;" data-i18n="ctn03">J.A PRODUCTS</div>
      </div><h2 style="margin-bottom:0;" data-i18n="prod_heading">Ready on ground</h2></div>
      <div class="toggle-group">
        <button class="active" data-mode="retail" onclick="setPriceMode(this,'retail')" data-i18n="retail">Retail</button>
        <button data-mode="wholesale" onclick="setPriceMode(this,'wholesale')" data-i18n="wholesale">Wholesale</button>
      </div>
      <button class="cart-btn" onclick="openCart()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
        <span id="cartCount" class="cart-count hidden">0</span>
      </button>
    </div>
    <p class="sub" data-i18n="prod_sub" style="max-width:720px;">Items we already have in stock. Choose retail or wholesale, and order on WhatsApp.</p>
    <div class="prod-controls"><div class="callout"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg><span data-i18n="delivery_note">Delivery available across the world -- paid via MTN Mobile Money</span></div></div>
    <div id="readyProductGrid" class="prod-grid ready"></div>
    <h2 id="newArrivalsHeading" style="margin:32px 0 14px;font-size:18px;" class="hidden">New Arrivals</h2>
    <div id="newArrivalsGrid" class="prod-grid ready"></div>
    <div class="social-row">
      <a href="https://chat.whatsapp.com/CcQ4psUxHwTD9dlvoBQ0Lb?s=cl&p=a&mlu=4" target="_blank" class="social-btn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
        Join the J.A Products WhatsApp Community
      </a>
    </div>
    <div id="refStrip2" class="ref-strip ref-strip-flow"></div>
  </div>
</div>

<div id="view-refer" class="hidden">
<div class="bg-slides" aria-hidden="true"><img class="on" src="/images/bg/refer-1.jpg" alt=""><img class="" src="/images/bg/refer-2.jpg" alt="" loading="lazy"><img class="" src="/images/bg/refer-3.jpg" alt="" loading="lazy"></div>
  <div class="wrap" style="max-width:1136px;">
    <div class="crumbs"><button onclick="setView('home')" data-i18n="crumb_home">J.A Services</button><span>&rsaquo;</span><span class="current" id="referCrumb"></span></div>
    <div id="referContent"></div>
  </div>
</div>

<div id="view-admin" class="hidden">
  <div class="wrap">
    <div class="crumbs"><button onclick="setView('home')" data-i18n="crumb_home">J.A Services</button><span>&rsaquo;</span><span class="current" data-i18n="admin_dashboard">Admin Dashboard</span></div>
    <div class="tag" data-i18n="admin_only">ADMIN ONLY</div>
    <h2 data-i18n="admin_dashboard">Sourcing dashboard</h2>
    <p class="sub" style="margin-bottom:28px;" data-i18n="admin_sub">Alibaba cost, supplier links and MOQ -- never visible to customers.</p>
    <div class="admin-table-wrap">
      <table>
        <thead><tr>
          <th data-i18n="th_id">ID</th><th data-i18n="th_product">Product</th><th data-i18n="th_cost">Alibaba Cost</th><th data-i18n="th_moq">MOQ</th><th data-i18n="th_link">Supplier Link</th>
        </tr></thead>
        <tbody id="adminTableBody"></tbody>
      </table>
    </div>
    <div class="callout" style="max-width:600px;" data-i18n="admin_callout">This table and supplier links only render when Admin View is active. Customers never receive this data.</div>
  </div>
</div>

<div class="modal-overlay" id="bookingModal">
  <div class="modal">
    <button class="modal-close" onclick="closeModal()">&times;</button>
    <div id="modalFormState">
      <div class="prod-id" id="modalProdId"></div>
      <h3 style="font-size:18px;font-weight:700;margin-bottom:6px;" id="modalProdName"></h3>
      <p style="font-size:13px;color:var(--muted);margin-bottom:6px;" id="modalProdDesc"></p>
      <p style="font-size:12px;color:var(--muted);margin-bottom:18px;" data-i18n="modal_note">Pricing is discussed one-on-one. Book a slot and we'll confirm cost, minimum order quantity and delivery timeline with you.</p>
      <input id="mName" data-i18n-ph="ph_name" placeholder="Your name">
      <input id="mPhone" data-i18n-ph="ph_phone" placeholder="Phone / WhatsApp number">
      <input type="date" id="mDate">
      <textarea rows="3" id="mNotes" data-i18n-ph="ph_notes" placeholder="Quantity needed, colour/size preferences, questions..."></textarea>
      <button class="btn-gold btn-full" onclick="submitBooking()" data-i18n="request_consultation">Request Consultation</button>
    </div>
    <div id="modalSentState" class="hidden" style="text-align:center;padding:20px 0;">
      <div style="font-size:38px;margin-bottom:8px;">&#10003;</div>
      <h3 style="font-size:18px;font-weight:700;margin-bottom:6px;" data-i18n="request_sent">Request sent</h3>
      <p style="font-size:13px;color:var(--muted);margin-bottom:16px;" id="modalSentText"></p>
      <a class="btn-gold btn-full" id="modalWaBtn" href="#" target="_blank" style="display:block;text-decoration:none;margin-bottom:10px;">Message Us on WhatsApp Now</a>
      <a class="pay-option" id="modalEmailBtn" href="#" style="display:block;text-decoration:none;margin-bottom:10px;">Or Email Us</a>
      <button style="font-size:13px;font-weight:600;color:var(--gold2);text-decoration:underline;background:none;" onclick="closeModal()" data-i18n="close">Close</button>
    </div>
  </div>
</div>

<div class="modal-overlay" id="loginModal">
  <div class="modal" style="max-width:340px;">
    <button class="modal-close" onclick="closeLoginModal()">&times;</button>
    <h3 style="font-size:18px;font-weight:700;margin-bottom:6px;">Staff Login</h3>
    <p style="font-size:12px;color:var(--muted);margin-bottom:18px;">Enter the staff password to view supplier pricing and MOQ details.</p>
    <input type="password" id="loginPassword" placeholder="Password" onkeydown="if(event.key==='Enter') submitLogin()">
    <div id="loginError" class="hidden" style="font-size:12px;color:#E88686;margin:-4px 0 10px;">Incorrect password.</div>
    <button class="btn-gold btn-full" onclick="submitLogin()">Log In</button>
  </div>
</div>

<div class="modal-overlay" id="cartModal">
  <div class="modal" style="max-width:440px;">
    <button class="modal-close" onclick="closeCart()">&times;</button>
    <h3 style="font-size:18px;font-weight:700;margin-bottom:16px;">Your Basket</h3>
    <div id="cartEmptyState" class="hidden" style="text-align:center;padding:20px 0;color:var(--muted);font-size:13px;">Your basket is empty.</div>
    <div id="cartItemsList"></div>
    <div id="cartTotalRow" class="cart-total-row hidden">
      <span>Total</span>
      <span id="cartTotalAmount"></span>
    </div>
    <div id="cartPayInfo" class="hidden" style="font-size:13px;background:var(--navy3);border:1px solid rgba(232,200,116,0.2);border-radius:8px;padding:12px;margin-top:14px;">
      <div style="font-weight:700;margin-bottom:4px;">Pay via MTN Mobile Money</div>
      <div>+237 670 303 644</div>
      <div style="color:var(--muted);">Name on account: JAHFORT AWONANG</div>
    </div>
    <a class="btn-gold btn-full" id="cartCheckoutBtn" href="#" target="_blank" onclick="return handleCheckoutClick(event)" style="display:block;text-decoration:none;margin-top:12px;">Send Order & Payment Proof on WhatsApp</a>
    <div style="font-size:11px;color:var(--muted);margin-top:10px;text-align:center;">Pay via MoMo above, then tap the button to send us your order and payment screenshot.</div>
  </div>
</div>

<div class="footer">
  <div class="footer-inner">
    <div class="footer-brand"><div class="fb1">J.A Services</div><div class="fb2" data-i18n="footer_tagline">Import Smart, Profit More</div></div>
    <div class="footer-actions">
      <a class="footer-wa" href="https://wa.me/237670303644" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.03 2C6.51 2 2.04 6.48 2.04 12c0 1.76.46 3.48 1.33 4.99L2 22l5.15-1.35c1.47.8 3.13 1.22 4.88 1.22 5.52 0 9.99-4.48 9.99-10S17.55 2 12.03 2zm5.82 14.2c-.25.7-1.45 1.34-2 1.4-.52.06-1.17.09-1.89-.12-.44-.14-1-.32-1.72-.63-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.12s.78-2.21 1.05-2.51c.28-.3.6-.38.8-.38h.58c.19 0 .43-.07.67.51.25.6.84 2.07.91 2.22.08.15.13.32.03.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.05 1.13 1 2.09 1.31 2.39 1.46.3.15.47.13.65-.08.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.28.1 1.75.83 2.05.98.3.15.5.22.57.35.08.12.08.72-.17 1.42z"/></svg><span data-i18n="footer_wa">Contact on WhatsApp</span></a>
      <div class="footer-social">
        <a href="https://www.facebook.com/share/1N4RX8umg7/" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14C17.17 2.1 15.94 2 14.64 2 11.93 2 10 3.66 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg></a>
        <a href="https://whatsapp.com/channel/0029Vb6u7X3LdQeVi0UIil3V" target="_blank" rel="noopener" aria-label="WhatsApp Channel"><svg class="stroke" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg></a>
        <a href="mailto:j.aservices237@gmail.com" aria-label="Email"><svg class="stroke" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg></a>
      </div>
    </div>
  </div>
</div>

<div class="bottombar">
  <button class="active" data-tab="home" onclick="setView('home')">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/></svg><span data-i18n="nav_home">Home</span>
  </button>
  <button data-tab="importation" onclick="setView('importation')">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/></svg><span data-i18n="nav_importation">Importation</span>
  </button>
  <button data-tab="masterclass" onclick="setView('masterclass')">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5-10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg><span data-i18n="nav_masterclass">Masterclass</span>
  </button>
  <button data-tab="products" onclick="setView('products')">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="M12 22V12"/></svg><span data-i18n="nav_products">Products</span>
  </button>
</div>

`;

export default function HomePage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: SITE_CSS }} />
      <div dangerouslySetInnerHTML={{ __html: SITE_BODY_HTML }} />
      <Script src="/js/site.js" strategy="afterInteractive" />
      <VisitorTracker />
    </>
  );
}
