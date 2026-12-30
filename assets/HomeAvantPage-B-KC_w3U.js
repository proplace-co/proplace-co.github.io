import{d as a,r as o,k as t,j as e,R as p,N as n,H as i,n as h,o as l,p as s,q as m,s as d,F as x}from"./index-UJRMBeGk.js";const c=`
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
.home3{
  --brand:#0E8A4F; --brand-d:#0A6B3D; --brand-l:#E4F2EA;
  --red:#DC2626;
  --panel:#FFFFFF; --panel2:#F8FAFC; --panel3:#F1F5F9;
  --line:#E7EBF0; --line2:#CBD5E1;
  --ink:#0F172A; --muted:#5B6B7F; --dim:#94A3B8;
  --p1:#E7F3EC; --p2:#C4E0D0; --p3:#7FC0A0; --p4:#0E8A4F;
  --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  --body:"IBM Plex Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
  --surf:0 1px 2px rgba(15,23,42,.04), 0 24px 54px -34px rgba(15,23,42,.30);
  --surf-h:0 1px 2px rgba(15,23,42,.05), 0 32px 66px -34px rgba(15,23,42,.38);
  background:var(--panel);color:var(--ink);font-family:var(--body);font-size:16px;
  line-height:1.5;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;
}
.home3,.home3 *{box-sizing:border-box}
.home3 button,.home3 input{font-family:inherit}

/* ── gabarit ─────────────────────────────────────────────────────────────── */
.home3 .h3-wrap{max-width:1120px;margin:0 auto;padding:0 32px}
.home3 .h3-wrap.nar{max-width:840px}
.home3 .h3s{padding:104px 0;border-top:1px solid var(--line)}
.home3 .h3s.tint{background:var(--panel2)}
.home3 .h3s.center{text-align:center}
.home3 .h3s[id]{scroll-margin-top:80px}

/* ── typographie ─────────────────────────────────────────────────────────── */
.home3 .h3-h1{margin:0;font-size:clamp(33px,5vw,58px);line-height:1.04;
  letter-spacing:-.042em;font-weight:700;text-wrap:balance}
.home3 .h3-h2{margin:0;font-size:clamp(25px,3.2vw,39px);line-height:1.13;
  letter-spacing:-.036em;font-weight:700;text-wrap:balance}
.home3 .h3-h2 .soft{color:var(--muted);font-weight:600}
.home3 .h3-lead{margin:24px 0 0;font-size:clamp(16.5px,1.35vw,19px);line-height:1.66;
  color:var(--muted);text-wrap:pretty}
.home3 .h3-lead b{color:var(--ink);font-weight:600}
.home3 .h3-p{margin:0;font-size:15.5px;line-height:1.72;color:var(--muted)}
.home3 .h3-p b{color:var(--ink);font-weight:600}
.home3 .h3-eyeb{display:flex;align-items:center;gap:12px;margin:0 0 18px;
  font-family:var(--mono);font-size:10px;font-weight:500;letter-spacing:.24em;
  text-transform:uppercase;color:var(--dim)}
.home3 .h3-eyeb::before{content:"";display:block;width:22px;height:2px;
  background:var(--brand);border-radius:2px;flex:none}
/* Rythme éditorial : l'en-tête de CHAQUE section est centré (chapeau, titre,
   chapô) ; seuls les blocs de contenu — entonnoir, cartes, tarifs — reprennent
   l'alignement à gauche, qui est celui de la lecture. */
.home3 .h3s>.h3-wrap>.h3-eyeb{justify-content:center}
.home3 .h3s>.h3-wrap>.h3-h2{text-align:center;margin-left:auto;margin-right:auto}
.home3 .h3s>.h3-wrap>.h3-lead{text-align:center;margin-left:auto;margin-right:auto;
  max-width:70ch}
.home3 .h3-pull{margin:0;font-size:clamp(18px,1.75vw,23px);line-height:1.52;
  letter-spacing:-.022em;font-weight:500;color:var(--ink);text-wrap:balance}

/* ── le champ d'adresse (Home2/SiteField, restylé ici) ───────────────────── */
.home3 .h3-field{margin:42px auto 0;max-width:600px}
.home3 .h3-fieldlbl{margin:0 0 13px;font-family:var(--mono);font-size:10px;
  letter-spacing:.2em;text-transform:uppercase;color:var(--dim)}
.home3 .ur{display:flex;gap:10px;align-items:stretch;flex-wrap:wrap;justify-content:center}
.home3 .uf{display:flex;align-items:center;gap:11px;flex:1 1 260px;min-width:0;height:56px;
  padding:0 18px;border:1px solid rgba(15,23,42,.11);border-radius:14px;background:var(--panel);
  font-size:16px;box-shadow:0 1px 2px rgba(15,23,42,.04);transition:border-color .18s,box-shadow .18s}
.home3 .uf:focus-within{border-color:rgba(15,23,42,.30);box-shadow:0 0 0 4px rgba(15,23,42,.05)}
.home3 .uf input{flex:1;min-width:0;border:0;outline:none;background:none;
  font-size:16.5px;color:var(--ink);letter-spacing:-.01em}
.home3 .uf input::placeholder{color:var(--dim)}
.home3 .uf input.shake{animation:h3-shk .42s}
@keyframes h3-shk{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.home3 .uf.uf-err{border-color:#DC2626;box-shadow:0 0 0 4px rgba(220,38,38,.10)}
.home3 .uf-err-msg{margin:10px 0 0;font-size:13px;color:#DC2626;font-weight:500}
.home3 .ub{flex:none;height:56px;padding:0 26px;border:0;border-radius:14px;
  background:var(--brand);color:#fff;font-size:15.5px;font-weight:700;cursor:pointer;
  white-space:nowrap;letter-spacing:-.01em;
  box-shadow:0 2px 4px rgba(14,138,79,.20), 0 14px 28px -16px rgba(14,138,79,.75);
  transition:background .18s,transform .18s,box-shadow .18s}
.home3 .ub::after{content:"→";margin-left:10px;display:inline-block}
.home3 .ub:hover{background:var(--brand-d);transform:translateY(-1px);
  box-shadow:0 2px 4px rgba(14,138,79,.22), 0 18px 34px -16px rgba(14,138,79,.8)}
.home3 .ub:active{transform:none}
.home3 .usug{display:flex;gap:7px;margin-top:11px;flex-wrap:wrap;justify-content:center}
.home3 .usg{border:1px solid var(--line);background:var(--panel2);border-radius:99px;
  padding:5px 13px;font-size:12.5px;color:var(--muted);cursor:pointer;transition:border-color .16s,color .16s}
.home3 .usg:hover{border-color:var(--ink);color:var(--ink)}

/* ── hero ────────────────────────────────────────────────────────────────── */
.home3 .h3-hero{padding:88px 0 78px;text-align:center;border-top:0}
.home3 .h3-hero .h3-h1{max-width:980px;margin:0 auto}
.home3 .h3-hero .h3-lead{max-width:66ch;margin:28px auto 0}
.home3 .h3-steps{display:grid;grid-template-columns:1fr 1fr;max-width:900px;
  margin:52px auto 0;text-align:left;border-top:1px solid var(--line)}
.home3 .h3-step{padding:26px 30px}
.home3 .h3-step+.h3-step{border-left:1px solid var(--line)}
.home3 .h3-step b{display:grid;place-items:center;width:27px;height:27px;border-radius:50%;
  border:1px solid var(--line2);color:var(--muted);font-family:var(--mono);font-size:11px;
  font-weight:600;margin-bottom:13px}
.home3 .h3-step p{margin:0;font-size:14.5px;line-height:1.66;color:var(--muted)}
.home3 .h3-angles{display:flex;align-items:center;justify-content:center;gap:9px;
  flex-wrap:wrap;margin-top:40px}
@media (max-width:520px){
.home3 .h3-angles{flex-wrap:nowrap;gap:6px;margin-top:30px}
.home3 .h3-angle{padding:5px 10px;font-size:11px;white-space:nowrap}
}
.home3 .h3-angle{border:1px solid var(--line);border-radius:99px;padding:6px 15px;
  font-size:12.5px;font-weight:600;color:var(--ink);background:var(--panel2)}

/* ── le tri : l'entonnoir ────────────────────────────────────────────────── */
.home3 .h3-funnel{margin:54px 0 0;display:flex;flex-direction:column;gap:12px}
.home3 .h3-fr{display:grid;grid-template-columns:104px minmax(0,1fr) minmax(0,1.02fr);
  gap:26px;align-items:center}
.home3 .h3-frail{font-family:var(--mono);font-size:9.5px;letter-spacing:.17em;
  text-transform:uppercase;color:var(--dim);text-align:right;line-height:1.4}
.home3 .h3-fbar{display:flex;align-items:center;height:64px;border-radius:11px;padding:0 22px;
  font-size:clamp(20px,2.1vw,29px);font-weight:700;letter-spacing:-.04em;color:var(--ink);
  font-variant-numeric:tabular-nums;line-height:1;white-space:nowrap;min-width:136px}
.home3 .h3-fr:nth-child(1) .h3-fbar{background:var(--p1)}
.home3 .h3-fr:nth-child(2) .h3-fbar{background:var(--p2)}
.home3 .h3-fr:nth-child(3) .h3-fbar{background:var(--p3)}
.home3 .h3-fr:nth-child(4) .h3-fbar{background:var(--p4);color:#fff;
  box-shadow:0 10px 26px -14px rgba(14,138,79,.85)}
.home3 .h3-flabel{font-size:14.5px;line-height:1.58;color:var(--muted)}
.home3 .h3-fr:nth-child(4) .h3-flabel{color:var(--ink);font-weight:600}
.home3 .h3-fcover{display:grid;grid-template-columns:104px minmax(0,1fr) minmax(0,1.02fr);
  gap:26px;align-items:center;margin-top:10px;padding-top:24px;border-top:1px solid var(--line)}
.home3 .h3-fcval{display:flex;align-items:baseline;gap:11px;flex-wrap:wrap}
.home3 .h3-fcval b{font-size:clamp(20px,2.1vw,29px);font-weight:700;letter-spacing:-.04em;
  color:var(--ink);font-variant-numeric:tabular-nums;line-height:1}
.home3 .h3-fcval em{font-style:normal;font-size:15px;font-weight:600;color:var(--muted)}
.home3 .h3-tri-p{max-width:74ch;margin:34px auto 0;text-align:center}
/* Le taux de MATCH est un DETAIL de la phrase du dessus : plus petit, plus pale. */
.home3 .h3-tri-note{max-width:84ch;margin:9px auto 0;text-align:center;
  font-size:12.5px;line-height:1.6;color:var(--dim)}
/* Chapo des PLANS : 2 lignes (le chapo generique plafonne a 70ch). */
.home3 .h3s>.h3-wrap>.h3-plans-lead{max-width:86ch}
.home3 .h3-tri-pull{margin:36px auto 0;padding-top:36px;border-top:1px solid var(--line);
  max-width:60ch;text-align:center}

/* ── la décision ─────────────────────────────────────────────────────────── */
.home3 .h3-dec{display:grid;grid-template-columns:minmax(0,.88fr) minmax(0,1.12fr);
  gap:24px;margin-top:50px;align-items:stretch;text-align:left}
.home3 .h3-card{background:var(--panel);border:1px solid rgba(15,23,42,.08);
  border-radius:20px;padding:30px;box-shadow:var(--surf)}
.home3 .h3-yn{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.home3 .h3-btn{display:flex;align-items:center;justify-content:center;gap:11px;
  border-radius:14px;padding:24px 10px;color:#fff;
  font-size:19px;font-weight:800;letter-spacing:.04em}
.home3 .h3-btn svg{flex:none;display:block}
.home3 .h3-btn.y{background:var(--brand);box-shadow:0 10px 24px -14px rgba(14,138,79,.9)}
.home3 .h3-btn.n{background:var(--red);box-shadow:0 10px 24px -14px rgba(220,38,38,.85)}
.home3 .h3-route{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:16px}
.home3 .h3-route span{font-size:12.5px;line-height:1.5;color:var(--muted);text-align:center}
.home3 .h3-route span::before{content:"↓";display:block;margin-bottom:7px;
  color:var(--line2);font-size:14px}
.home3 .h3-decnote{margin:26px 0 0;padding-top:24px;border-top:1px solid var(--line);
  font-size:14px;line-height:1.72;color:var(--muted)}
.home3 .h3-revh{display:flex;align-items:center;gap:12px;flex-wrap:wrap;
  padding-bottom:20px;border-bottom:1px solid var(--line)}
.home3 .h3-revk{font-family:var(--mono);font-size:9.5px;letter-spacing:.18em;
  text-transform:uppercase;color:var(--brand-d);background:var(--brand-l);
  border-radius:99px;padding:6px 12px;font-weight:600}
.home3 .h3-revt{font-size:16px;font-weight:700;letter-spacing:-.022em}
/* La revue est une LISTE (plus de rails Stan/Nous/Vous) : puce verte, filets
   entre les points, dernier sans filet. */
.home3 .h3-revr{position:relative;margin:0;padding:14px 0 14px 20px;
  border-bottom:1px solid var(--line);font-size:13.8px;line-height:1.7;color:var(--muted)}
.home3 .h3-revr:last-child{border-bottom:0;padding-bottom:0}
.home3 .h3-revr::before{content:"";position:absolute;left:2px;top:23px;
  width:6px;height:6px;border-radius:50%;background:var(--brand);opacity:.7}

/* ── qui est Stan ────────────────────────────────────────────────────────── */
.home3 .h3-trip{display:grid;grid-template-columns:repeat(3,1fr);max-width:900px;
  margin:0 auto;border-top:1px solid var(--line2);border-bottom:1px solid var(--line2)}
.home3 .h3-trip span{padding:28px 16px;text-align:center;font-size:clamp(19px,2.2vw,27px);
  font-weight:700;letter-spacing:-.032em;line-height:1.15}
.home3 .h3-trip span+span{border-left:1px solid var(--line)}
.home3 .h3-stan-p{margin:34px auto 0;max-width:62ch}
.home3 .h3-logoswrap{margin:52px auto 0;max-width:780px}
.home3 .h3-logoslbl{margin:0 0 20px;font-family:var(--mono);font-size:9.5px;
  letter-spacing:.2em;text-transform:uppercase;color:var(--dim)}
/* mix-blend-mode:multiply — trust-logos.png porte des fonds BLANCS opaques
   (Ardian, Mirakl) qui se verraient comme des rectangles sur la section teintée. */
.home3 .h3-logos{display:block;width:100%;height:auto;opacity:.88;mix-blend-mode:multiply}
.home3 .h3-stan-pull{margin:52px auto 0;max-width:44ch}
.home3 .h3-closing{margin:22px auto 0;max-width:64ch;font-size:clamp(16px,1.4vw,18.5px);
  line-height:1.65;color:var(--muted);text-wrap:pretty}
.home3 .h3-closing b{color:var(--ink);font-weight:600}

/* ── les plans : raffinements de la grille partagée .prc2 ────────────────── */
/* La grille est un bloc de LECTURE : elle reste alignée à gauche même quand
   l'en-tête de section est centré. */
.home3 .prc2{text-align:left}
.home3 .prc2 .prices{gap:20px;margin-top:40px;align-items:stretch}
.home3 .prc2 .price{display:flex;flex-direction:column;padding:30px;border-radius:20px;
  border:1px solid rgba(15,23,42,.08);box-shadow:var(--surf);
  transition:box-shadow .22s ease,transform .22s ease}
.home3 .prc2 .price:hover{transform:translateY(-3px);box-shadow:var(--surf-h)}
.home3 .prc2 .price.hi{border-color:rgba(14,138,79,.38);
  box-shadow:0 0 0 4px rgba(14,138,79,.07), var(--surf)}
.home3 .prc2 .price.hi:hover{box-shadow:0 0 0 4px rgba(14,138,79,.07), var(--surf-h)}
.home3 .prc2 .price .badge{top:-12px;padding:4px 13px;font-size:10.5px;letter-spacing:.01em}
.home3 .prc2 .price .p{font-size:clamp(28px,2.6vw,34px);letter-spacing:-.04em;margin:10px 0 4px}
.home3 .prc2 .price ul{flex:1 1 auto;margin-bottom:22px}
.home3 .prc2 .price li{font-size:13.5px;line-height:1.6;margin-bottom:11px}
.home3 .prc2 .price button{border-radius:12px;padding:14px;font-size:14px;
  transition:opacity .18s,transform .18s}
.home3 .prc2 .price button:hover{opacity:.9;transform:translateY(-1px)}
/* Les trois listes de puces démarrent à la MÊME hauteur : en-tête et jauge
   calés (l'Essai n'a ni mentions fines ni note de cadence). */
.home3 .prc2 .phead{min-height:184px}
.home3 .prc2 .q2{border-radius:10px;padding:14px 16px;margin-bottom:20px;
  min-height:118px;display:flex;flex-direction:column;justify-content:center}
/* Les deux mentions sous la grille tiennent chacune sur UNE ligne au-dessus de
   1180 px (demande Antoine) ; en dessous elles se replient normalement. */
.home3 .prc2 .under{border:0;background:none;padding:0;margin:34px auto 0;
  max-width:none;text-align:center;font-size:12.5px;line-height:1.7}
.home3 .prc2 .under .ment{margin-top:7px;font-size:11.5px}
@media (min-width:1180px){
.home3 .prc2 .under,.home3 .prc2 .under .ment{white-space:nowrap}
}

/* ── la reprise ──────────────────────────────────────────────────────────── */
.home3 .h3-reprise{padding:96px 0 108px}
.home3 .h3-repcard{background:linear-gradient(175deg,#111E33 0%,#0B1220 100%);
  border-radius:28px;padding:clamp(46px,5vw,76px) clamp(26px,4vw,60px);text-align:center;
  box-shadow:0 30px 72px -44px rgba(11,18,32,.85)}
.home3 .h3-repcard .h3-h2{color:#fff;max-width:800px;margin:0 auto}
.home3 .h3-repcard .h3-lead{color:#9FB6CA;max-width:64ch;margin:26px auto 0}
.home3 .h3-repcard .h3-lead b{color:#fff}
.home3 .h3-repcard .uf{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.17);
  box-shadow:none}
.home3 .h3-repcard .uf:focus-within{border-color:rgba(255,255,255,.42);
  box-shadow:0 0 0 4px rgba(255,255,255,.07)}
.home3 .h3-repcard .uf input{color:#fff}
.home3 .h3-repcard .uf input::placeholder{color:rgba(255,255,255,.40)}
.home3 .h3-repcard .usg{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.16);
  color:#B8C6D6}
.home3 .h3-repcard .usg:hover{border-color:#fff;color:#fff}

/* ── adaptations ─────────────────────────────────────────────────────────── */
@media (max-width:1000px){
.home3 .h3-dec{grid-template-columns:1fr}
.home3 .h3-fr,.home3 .h3-fcover{grid-template-columns:88px minmax(0,1fr) minmax(0,1fr);gap:20px}
}
@media (max-width:820px){
.home3 .h3s{padding:66px 0}
.home3 .h3-hero{padding:58px 0 56px}
.home3 .h3-wrap{padding:0 22px}
.home3 .h3-hero .h3-h1{max-width:none}
.home3 .h3-steps{grid-template-columns:1fr;margin-top:42px}
.home3 .h3-step+.h3-step{border-left:0;border-top:1px solid var(--line)}
.home3 .h3-step{padding:22px 0}
.home3 .h3-fr,.home3 .h3-fcover{grid-template-columns:1fr;gap:9px}
.home3 .h3-fcover{margin-top:4px;padding-top:22px}
.home3 .h3-frail{text-align:left}
.home3 .h3-fbar{height:56px;padding:0 18px}
.home3 .h3-funnel{gap:22px}
.home3 .h3-trip{grid-template-columns:1fr}
.home3 .h3-trip span{padding:20px 12px}
.home3 .h3-trip span+span{border-left:0;border-top:1px solid var(--line)}
.home3 .h3-revr{grid-template-columns:1fr;gap:7px}
.home3 .h3-card{padding:24px}
.home3 .h3-reprise{padding:66px 0 76px}
.home3 .h3-repcard{border-radius:22px}
.home3 .ub{width:100%}
.home3 .prc2 .phead,.home3 .prc2 .q2{min-height:0}
}
@media (max-width:420px){
.home3 .h3-btn{font-size:17px;padding:20px 6px}
.home3 .h3-route span{font-size:11.5px}
}
@media (prefers-reduced-motion:reduce){
.home3 *{transition:none!important;animation:none!important}
}
`,g=`
:root{
  --green:#4AC67F;--green-dk:#36a866;--red:#C0392B;--ink:#0A0A0A;--sub:#444;
  --mid:#777;--lite:#AAA;--line:#E8E8E4;--bg:#F6F6F3;--gp:#EFF9F4;--rp:#FEF5F4;
  --white:#FFF;
  --pp-green:#0E8A4F;--pp-green-h:#0A6B3D;--pp-green-p:#0A6B3D;
  --pp-green-tx:#0A6B3D;--pp-green-bg:#E4F2EA;--pp-green-chip:#E4F2EA;
  --pp-green-bd:#C4E0D0;--pp-green-soft:#7FC0A0;
  --pp-navy:#0B1220;--pp-navy-h:#111E33;
  --pp-ink:#0F172A;--pp-ink-2:#5B6B7F;--pp-ink-3:#64748B;--pp-ink-4:#94A3B8;
  --pp-ink-5:#CBD5E1;
  --pp-line:#E7EBF0;--pp-line-in:#EEF2F7;--pp-line-in2:#F1F5F9;
  --pp-line-dash:#CBD5E1;--pp-line-strong:#CBD5E1;
  --pp-bg:#FFFFFF;--pp-bg-zone:#F8FAFC;--pp-bg-page:#F1F5F9;--pp-bg-hover:#F8FAFC;
  --pp-body:"IBM Plex Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
  --pp-mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  --font-sans:'Inter','Helvetica Neue',sans-serif;
  --pp-r-s:8px;--pp-r-m:10px;--pp-r-l:14px;--pp-r-xl:16px;--pp-r-pill:8px;
  --pp-sh-cta:none;--pp-sh-step:none;
}
/* le globe du champ d'adresse : il était rendu par le composant, que le
   restyle a nettoyé (la pastille verte l'a remplacé). On le remet par la
   feuille, pour ne pas rouvrir un composant vivant au nom d'une archive. */
.home3 .uf::before{content:"🌐";margin-right:2px}
`;function u(){return a({en:{title:"Proplace — Home (before the v3 restyle)",description:"Archived look of the Proplace home page, kept for comparison."},fr:{title:"Proplace — Accueil (avant le restyle v3)",description:"Apparence archivée de la page d’accueil Proplace, conservée pour comparaison."}}),o.useEffect(()=>{try{t()}catch{}},[]),o.useEffect(()=>{const r=document.createElement("meta");return r.name="robots",r.content="noindex,nofollow",document.head.appendChild(r),()=>{try{document.head.removeChild(r)}catch{}}},[]),e.jsxs(p,{children:[e.jsx("style",{children:g}),e.jsx("style",{children:c}),e.jsx(n,{}),e.jsxs("main",{className:"home3",children:[e.jsx(i,{avant:!0}),e.jsx(h,{}),e.jsx(l,{}),e.jsx(s,{}),e.jsx(m,{}),e.jsx(d,{})]}),e.jsx(x,{})]})}export{u as default};
