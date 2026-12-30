import{r as o,j as a,O as g,E as m,ax as f}from"./index-UJRMBeGk.js";const b={fr:{eyebrow:"Réservé aux comptes Proplace",title:i=>`${i} est ouvert aux comptes en essai, Standard ou Entreprise.`,body:"Connectez-vous avec l’email de votre compte. Pas encore de compte ? Indiquez votre site : Stan en déduit vos critères et ouvre votre essai.",login:"Se connecter",signup:"Créer mon compte"},en:{eyebrow:"For Proplace accounts",title:i=>`${i} is open to trial, Standard and Enterprise accounts.`,body:"Log in with your account email. No account yet? Enter your site: Stan derives your criteria and opens your trial.",login:"Log in",signup:"Create my account"}};function h(){const i=f();return!!(i&&i.fund_type&&i.member_session)}function w({what:i,lang:d,popup:n=!0,children:l}){const s=h(),[x,e]=o.useState(!1),[c,r]=o.useState(!1);if(s)return a.jsx(a.Fragment,{children:l()});const p=b[d],t=d==="fr"?"/fr":"/";return a.jsxs("section",{className:"pp-member-gate","aria-labelledby":"pp-member-gate-title",children:[a.jsx("style",{children:u}),a.jsxs("div",{className:"pmg-card",children:[a.jsxs("svg",{width:"30",height:"30",viewBox:"0 0 24 24",fill:"none",stroke:"#177A55",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[a.jsx("rect",{x:"4",y:"11",width:"16",height:"10",rx:"2"}),a.jsx("path",{d:"M8 11V8a4 4 0 0 1 8 0v3"})]}),a.jsx("p",{className:"pmg-eyebrow",children:p.eyebrow}),a.jsx("h1",{id:"pp-member-gate-title",children:p.title(i)}),a.jsx("p",{className:"pmg-body",children:p.body}),a.jsx("div",{className:"pmg-actions",children:n?a.jsxs(a.Fragment,{children:[a.jsx("button",{type:"button",className:"pmg-btn pmg-green",onClick:()=>e(!0),children:p.login}),a.jsx("button",{type:"button",className:"pmg-btn",onClick:()=>r(!0),children:p.signup})]}):a.jsxs(a.Fragment,{children:[a.jsx("a",{className:"pmg-btn pmg-green",href:`${t}#login`,children:p.login}),a.jsx("a",{className:"pmg-btn",href:`${t}#decouvrir`,children:p.signup})]})})]}),x&&a.jsx(g,{onClose:()=>e(!1),onSignupClick:()=>{e(!1),r(!0)}}),c&&a.jsx(m,{onClose:()=>r(!1)})]})}const u=`
.pp-member-gate{min-height:56vh;display:flex;align-items:center;justify-content:center;padding:64px 16px;background:#F6F9F7;
font-family:var(--pp-body,"Instrument Sans",system-ui,sans-serif);color:#0B3B2C}
.pmg-card{width:100%;max-width:620px;box-sizing:border-box;background:#fff;border:1px solid #DCE5DF;border-radius:20px;padding:40px 36px 36px;
text-align:center;display:flex;flex-direction:column;align-items:center;gap:14px;box-shadow:0 24px 48px -32px rgba(11,59,44,.3)}
.pmg-eyebrow{display:flex;align-items:center;gap:10px;margin:0;font-size:11.5px;font-weight:600;letter-spacing:.14em;
text-transform:uppercase;color:#177A55}
.pmg-eyebrow::before{content:"";width:24px;height:2px;border-radius:2px;background:currentColor;flex:none}
.pp-member-gate h1{margin:0;font-family:var(--pp-display,"Marcellus",Georgia,serif);font-size:28px;line-height:1.22;
letter-spacing:-.006em;font-weight:400;color:#0B3B2C;text-wrap:balance}
.pmg-body{margin:0;font-size:15px;line-height:1.6;color:#3E5347;max-width:52ch}
.pmg-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:8px}
.pmg-btn{display:inline-block;border:1px solid #AFC2B6;background:#fff;color:#0B3B2C;border-radius:999px;padding:12px 22px;
font:inherit;font-size:15px;font-weight:500;letter-spacing:.01em;cursor:pointer;text-decoration:none;transition:background .18s,border-color .18s}
.pmg-btn:hover{border-color:#0B3B2C}
.pmg-btn.pmg-green{background:#0B3B2C;border-color:#0B3B2C;color:#fff}
.pmg-btn.pmg-green:hover{background:#177A55;border-color:#177A55}
@media (max-width:520px){.pmg-card{padding:32px 22px 26px}.pp-member-gate h1{font-size:24px}}
`,y=`
.pp-aidata{
  --brand:var(--pp-green); --brand-d:var(--pp-green-h); --brand-l:var(--pp-green-bg);
  --ink:var(--pp-ink); --muted:var(--pp-ink-2); --ink3:var(--pp-ink-3); --dim:var(--pp-ink-4);
  --line:var(--pp-line); --line-in:var(--pp-line-in); --panel:var(--pp-bg); --panel2:var(--pp-bg-zone);
  --panel3:var(--pp-bg-page); --navy:var(--pp-navy); --red:var(--pp-red); --red-tx:var(--pp-red-tx);
  --red-bg:var(--pp-red-bg); --red-bd:var(--pp-red-bd); --amber-bg:var(--pp-amber-bg); --amber-tx:var(--pp-amber-tx);
  background:var(--panel);color:var(--ink);font-family:var(--pp-body);font-size:16px;line-height:1.5;
  -webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;overflow-x:clip;
}
.pp-aidata,.pp-aidata *{box-sizing:border-box;min-width:0}
.pp-aidata button,.pp-aidata input,.pp-aidata select,.pp-aidata textarea{font-family:inherit;font-size:inherit}
.pp-aidata h1,.pp-aidata h2,.pp-aidata h3,.pp-aidata h4,.pp-aidata p,.pp-aidata ul,.pp-aidata ol,.pp-aidata figure,.pp-aidata pre{margin:0}
.pp-aidata ul,.pp-aidata ol{padding:0;list-style:none}
.pp-aidata a{color:var(--pp-green-tx);text-decoration:none}
.pp-aidata a:hover{text-decoration:underline}
.pp-aidata .aid-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.pp-aidata code,.pp-aidata pre,.pp-aidata .aid-mono{font-family:var(--pp-mono);font-size:12.5px}
.pp-aidata pre{white-space:pre-wrap;word-break:break-word;overflow-wrap:anywhere;line-height:1.55;
  background:var(--panel3);border:1px solid var(--line-in);border-radius:var(--pp-r-m);padding:12px 14px;color:var(--ink)}
.pp-aidata [id]{scroll-margin-top:96px}

/* ── gabarit ─────────────────────────────────────────────────────────────── */
/* la largeur du conteneur de l'en-tête du site (components/Nav · .pp-nav-inner : 1200 px, 32 px de marge) : titres,
   paragraphes et encadrés s'alignent sur ses bords gauche et droit */
.pp-aidata .aid-wrap{max-width:1200px;margin:0 auto;padding:0 32px}
.pp-aidata .aid-s{padding:88px 0;border-top:1px solid var(--line)}
.pp-aidata .aid-s.tint{background:var(--panel2)}
.pp-aidata .aid-eyeb{display:flex;align-items:center;gap:6px;margin:0 0 14px;font-size:12.5px;font-weight:600;color:var(--pp-green-tx)}
.pp-aidata .aid-eyeb::before{content:"—";font-weight:600;color:var(--brand)}
.pp-aidata .aid-h2{font-size:clamp(24px,2.8vw,36px);line-height:1.14;letter-spacing:-.03em;font-weight:700;text-wrap:balance}
.pp-aidata .aid-intro{margin:16px 0 0;font-size:clamp(15.5px,1.2vw,17px);line-height:1.65;color:var(--muted);text-wrap:pretty}
.pp-aidata .aid-text{margin:16px 0 0;display:flex;flex-direction:column;gap:10px;font-size:clamp(15.5px,1.2vw,17.5px);line-height:1.65;color:var(--muted)}
.pp-aidata .aid-note{font-size:13px;color:var(--ink3);line-height:1.55}
.pp-aidata .aid-warn{margin:14px 0 0;padding:10px 14px;border:1px solid var(--pp-amber-bd);background:var(--pp-amber-bg2);
  border-radius:var(--pp-r-s);font-size:13.5px;color:var(--amber-tx)}
.pp-aidata .aid-err{margin:14px 0 0;padding:10px 14px;border:1px solid var(--red-bd);background:var(--red-bg);
  border-radius:var(--pp-r-s);font-size:13.5px;color:var(--red-tx)}
.pp-aidata .aid-ok{margin:14px 0 0;padding:10px 14px;border:1px solid var(--pp-green-bd);background:var(--brand-l);
  border-radius:var(--pp-r-s);font-size:13.5px;color:var(--pp-green-tx)}
/* le bandeau de retour de Stripe : reçu, lien signé, sha256, et la clé API montrée une fois (sélectionnable d'un geste) */
.pp-aidata .aid-receipt{display:flex;flex-direction:column;gap:8px;max-width:820px}
.pp-aidata .aid-receipt-meta{font-size:12.5px}
.pp-aidata .aid-receipt code{overflow-wrap:anywhere;word-break:break-all}
.pp-aidata .aid-key{margin-top:4px;padding:12px 14px;border:1px solid var(--pp-green-bd);border-radius:var(--pp-r-s);background:#fff;
  display:flex;flex-direction:column;gap:8px;color:var(--ink)}
.pp-aidata .aid-key-row{display:flex;flex-wrap:wrap;align-items:center;gap:10px}
.pp-aidata .aid-key-row code{flex:1 1 260px;user-select:all;-webkit-user-select:all;background:var(--panel3);border:1px solid var(--line-in);
  border-radius:6px;padding:6px 8px;color:var(--ink)}

/* ── boutons et chips ────────────────────────────────────────────────────── */
.pp-aidata .aid-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 20px;
  border-radius:var(--pp-r-pill);font-size:14.5px;font-weight:650;letter-spacing:-.005em;text-decoration:none;cursor:pointer;
  white-space:nowrap;transition:background .18s,border-color .18s,color .18s,transform .18s,box-shadow .18s}
.pp-aidata .aid-btn:disabled{opacity:.55;cursor:default;transform:none}
.pp-aidata .aid-btn.pri{background:var(--brand);color:#fff;border:1px solid var(--brand);box-shadow:var(--pp-sh-cta)}
.pp-aidata .aid-btn.pri:hover:not(:disabled){background:var(--brand-d);border-color:var(--brand-d);transform:translateY(-1px)}
.pp-aidata .aid-btn.sec{background:#fff;color:var(--navy);border:1px solid var(--pp-line-strong)}
.pp-aidata .aid-btn.sec:hover:not(:disabled){border-color:var(--navy);transform:translateY(-1px)}
.pp-aidata .aid-btn.sm{min-height:34px;padding:0 14px;font-size:13px}
.pp-aidata a.aid-btn:hover{text-decoration:none}
.pp-aidata .aid-chip{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:var(--panel2);
  border-radius:99px;padding:4px 11px;font-size:12.5px;color:var(--muted);max-width:100%}
.pp-aidata .aid-chip b{color:var(--ink);font-weight:600}
.pp-aidata .aid-chips{display:flex;flex-wrap:wrap;gap:7px}
.pp-aidata .aid-badge{display:inline-flex;align-items:center;gap:6px;border-radius:var(--pp-r-s);padding:5px 10px;font-size:12.5px;font-weight:650}
.pp-aidata .aid-badge.pass{background:var(--brand-l);color:var(--pp-green-tx);border:1px solid var(--pp-green-bd)}
.pp-aidata .aid-badge.fail{background:var(--red-bg);color:var(--red-tx);border:1px solid var(--red-bd)}
.pp-aidata .aid-badge.na{background:var(--panel3);color:var(--ink3);border:1px solid var(--line)}
.pp-aidata .aid-badge.neutral{background:var(--panel2);color:var(--muted);border:1px solid var(--line)}

/* ── hero ────────────────────────────────────────────────────────────────── */
.pp-aidata .aid-hero{padding:72px 0 64px;border-top:0;
  background:radial-gradient(820px 460px at 86% 6%,rgba(23,122,85,.075),transparent 64%),
             radial-gradient(640px 360px at -4% 96%,rgba(11,59,44,.035),transparent 62%)}
.pp-aidata .aid-h1{font-size:clamp(30px,3.8vw,48px);line-height:1.08;letter-spacing:-.035em;font-weight:700;text-wrap:balance}
.pp-aidata .aid-lead{margin:20px 0 0;font-size:clamp(16px,1.35vw,19px);line-height:1.62;color:var(--muted);text-wrap:pretty}
.pp-aidata .aid-lead p+p{margin-top:8px}
.pp-aidata .aid-hero-meta{display:flex;flex-wrap:wrap;gap:8px;margin:22px 0 0}
.pp-aidata .aid-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:34px 0 0}
.pp-aidata .aid-fact{border:1px solid var(--line);border-radius:var(--pp-r-m);background:var(--panel);padding:14px 16px;
  font-size:13.5px;line-height:1.5;color:var(--muted);box-shadow:var(--pp-sh-card)}
.pp-aidata .aid-fact::before{content:"";display:block;width:22px;height:3px;border-radius:2px;background:var(--brand);margin:0 0 10px}
.pp-aidata .aid-hero-cta{display:flex;flex-wrap:wrap;gap:10px;margin:28px 0 0}
/* les ancres de la page, en tête du héros (elles passent à la ligne : jamais de défilement horizontal) */
.pp-aidata .aid-anchors{display:flex;flex-wrap:wrap;gap:6px 8px;margin:0 0 22px}
.pp-aidata .aid-anchors a{display:inline-flex;align-items:center;min-height:32px;padding:0 12px;border:1px solid var(--line);
  border-radius:var(--pp-r-pill);background:var(--panel);font-size:12.5px;font-weight:600;color:var(--muted)}
.pp-aidata .aid-anchors a:hover{color:var(--ink);border-color:var(--pp-line-strong);text-decoration:none}

/* ── sandbox ─────────────────────────────────────────────────────────────── */
.pp-aidata .aid-sb-head{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:16px;margin:28px 0 18px}
.pp-aidata .aid-select{display:flex;flex-direction:column;gap:6px;min-width:260px;max-width:100%}
.pp-aidata .aid-select label{font-size:12.5px;font-weight:600;color:var(--ink3)}
.pp-aidata .aid-select select{min-height:42px;border:1px solid var(--line);border-radius:var(--pp-r-s);background:#fff;padding:0 12px;
  color:var(--ink);font-size:14px;max-width:100%}
.pp-aidata .aid-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:start}
.pp-aidata .aid-col{border:1px solid var(--line);border-radius:var(--pp-r-l);background:var(--panel);box-shadow:var(--pp-sh-card);
  display:flex;flex-direction:column;min-height:420px}
.pp-aidata .aid-col-h{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:14px 16px;
  border-bottom:1px solid var(--line-in);background:var(--panel2);border-radius:var(--pp-r-l) var(--pp-r-l) 0 0}
.pp-aidata .aid-col-h h3{font-size:14px;font-weight:700;letter-spacing:-.01em}
.pp-aidata .aid-col-b{padding:14px 16px 18px;display:flex;flex-direction:column;gap:14px}
.pp-aidata .aid-col-b h4{font-size:12.5px;font-weight:650;color:var(--ink3);text-transform:none;letter-spacing:.005em}
.pp-aidata .aid-scroll{max-height:460px;overflow:auto;border-radius:var(--pp-r-m)}
.pp-aidata details{border:1px solid var(--line-in);border-radius:var(--pp-r-s);background:var(--panel);padding:0}
.pp-aidata details>summary{cursor:pointer;padding:9px 12px;font-size:13px;font-weight:600;color:var(--ink);list-style:none;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.pp-aidata details>summary::-webkit-details-marker{display:none}
.pp-aidata details>summary::before{content:"▸";color:var(--dim);font-size:11px}
.pp-aidata details[open]>summary::before{content:"▾"}
.pp-aidata details>div,.pp-aidata details>pre{margin:0 12px 12px}
.pp-aidata .aid-src{display:flex;flex-direction:column;gap:8px}
.pp-aidata .aid-src-meta{font-size:12px;color:var(--ink3);display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.pp-aidata .aid-src-meta a{word-break:break-all}
.pp-aidata .aid-src-id{font-family:var(--pp-mono);font-size:12px;font-weight:700;color:var(--pp-green-tx);background:var(--brand-l);
  border:1px solid var(--pp-green-bd);border-radius:6px;padding:1px 6px}
.pp-aidata .aid-tabs{display:flex;gap:4px;padding:4px;background:var(--panel3);border-radius:var(--pp-r-pill);border:1px solid var(--line-in)}
.pp-aidata .aid-tab{flex:1 1 auto;min-height:34px;border:0;border-radius:var(--pp-r-pill);background:transparent;color:var(--muted);
  font-size:13px;font-weight:600;cursor:pointer;padding:0 12px}
.pp-aidata .aid-tab[aria-selected="true"]{background:#fff;color:var(--ink);box-shadow:var(--pp-sh-card)}
.pp-aidata .aid-tab:focus-visible{outline:2px solid var(--pp-green-soft);outline-offset:2px}
.pp-aidata .aid-tabpanel{display:flex;flex-direction:column;gap:14px}
.pp-aidata .aid-tabpanel[hidden]{display:none}
.pp-aidata .aid-score{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.pp-aidata .aid-score b{font-size:26px;letter-spacing:-.03em;font-weight:700}
.pp-aidata .aid-score.pass b{color:var(--pp-green-tx)}
.pp-aidata .aid-score.fail b{color:var(--red-tx)}
.pp-aidata .aid-score small{flex-basis:100%;font-size:12.5px;color:var(--ink3)}
.pp-aidata .aid-checks{display:flex;flex-direction:column;gap:6px}
.pp-aidata .aid-check{display:grid;grid-template-columns:58px minmax(0,1fr);gap:10px;align-items:start;padding:7px 9px;border-radius:var(--pp-r-s);
  border:1px solid var(--line-in);background:var(--panel)}
.pp-aidata .aid-check.pass{border-color:var(--pp-green-bd);background:#F6FCF8}
.pp-aidata .aid-check.fail{border-color:var(--red-bd);background:#FFF7F7}
.pp-aidata .aid-check.na{background:var(--panel3)}
.pp-aidata .aid-check.hl{outline:2px solid var(--pp-green-soft);outline-offset:-2px}
.pp-aidata .aid-check .st{font-family:var(--pp-mono);font-size:11.5px;font-weight:700;padding-top:2px}
.pp-aidata .aid-check.pass .st{color:var(--pp-green-tx)}
.pp-aidata .aid-check.fail .st{color:var(--red-tx)}
.pp-aidata .aid-check.na .st{color:var(--ink3)}
.pp-aidata .aid-check .lb{font-size:13px;font-weight:600;color:var(--ink);line-height:1.35}
.pp-aidata .aid-check .id{font-family:var(--pp-mono);font-size:11px;color:var(--dim);margin-left:6px;font-weight:500}
.pp-aidata .aid-check .why{font-size:12.5px;color:var(--muted);line-height:1.45;margin-top:2px;overflow-wrap:anywhere}
.pp-aidata textarea{width:100%;min-height:180px;border:1px solid var(--line);border-radius:var(--pp-r-m);padding:12px 14px;
  font-family:var(--pp-mono);font-size:12.5px;line-height:1.5;color:var(--ink);background:#fff;resize:vertical}
.pp-aidata textarea:focus{border-color:var(--pp-green-soft)}
.pp-aidata .aid-diff{display:flex;flex-direction:column;gap:6px}
.pp-aidata .aid-drow{display:grid;grid-template-columns:52px 52px minmax(0,1fr);gap:8px;align-items:start;padding:6px 9px;border-radius:var(--pp-r-s);border:1px solid var(--line-in)}
.pp-aidata .aid-drow.changed{border-color:var(--red-bd);background:#FFF7F7}
.pp-aidata .aid-drow .st{font-family:var(--pp-mono);font-size:11px;font-weight:700;padding-top:2px}
.pp-aidata .aid-drow .st.pass{color:var(--pp-green-tx)}
.pp-aidata .aid-drow .st.fail{color:var(--red-tx)}
.pp-aidata .aid-drow .st.na,.pp-aidata .aid-drow .st.missing{color:var(--ink3)}
.pp-aidata .aid-dhead{display:grid;grid-template-columns:52px 52px minmax(0,1fr);gap:8px;padding:0 9px;font-size:11px;color:var(--dim);font-weight:600}
.pp-aidata .aid-frow{display:grid;grid-template-columns:minmax(0,1fr);gap:4px;padding:8px 10px;border-radius:var(--pp-r-s);border:1px solid var(--line-in);font-size:12.5px}
.pp-aidata .aid-frow.changed,.pp-aidata .aid-frow.added,.pp-aidata .aid-frow.removed{border-color:var(--red-bd)}
.pp-aidata .aid-frow .k{font-family:var(--pp-mono);font-weight:700;color:var(--ink)}
.pp-aidata .aid-frow .v{font-family:var(--pp-mono);font-size:11.5px;color:var(--muted);overflow-wrap:anywhere}
.pp-aidata .aid-frow .v.ref::before{content:"reference  ";color:var(--pp-green-tx);font-weight:700}
.pp-aidata .aid-frow .v.rej::before{content:"rejected   ";color:var(--red-tx);font-weight:700}

/* ── snippets ────────────────────────────────────────────────────────────── */
.pp-aidata .aid-snips{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:28px 0 0}
.pp-aidata .aid-snip{border:1px solid var(--line);border-radius:var(--pp-r-l);background:var(--panel);padding:16px;box-shadow:var(--pp-sh-card);display:flex;flex-direction:column;gap:10px}
.pp-aidata .aid-snip-h{display:flex;align-items:center;justify-content:space-between;gap:10px}
.pp-aidata .aid-snip-h h3{font-size:14px;font-weight:700}

/* ── baseline ────────────────────────────────────────────────────────────── */
.pp-aidata .aid-packs{display:flex;flex-direction:column;gap:18px;margin:28px 0 0}
.pp-aidata .aid-pack{border:1px solid var(--line);border-radius:var(--pp-r-l);background:var(--panel);box-shadow:var(--pp-sh-card);overflow:hidden}
.pp-aidata .aid-pack-h{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:14px 16px;background:var(--panel2);border-bottom:1px solid var(--line-in)}
.pp-aidata .aid-pack-h h3{font-size:15px;font-weight:700}
.pp-aidata .aid-pack-b{padding:14px 16px;display:flex;flex-direction:column;gap:12px}
.pp-aidata .aid-tbl{overflow-x:auto;-webkit-overflow-scrolling:touch}
.pp-aidata table{border-collapse:collapse;width:100%;min-width:640px;font-size:13.5px}
.pp-aidata th,.pp-aidata td{text-align:left;padding:8px 10px;border-bottom:1px solid var(--line-in);white-space:nowrap}
.pp-aidata th{font-size:12px;color:var(--ink3);font-weight:650}
.pp-aidata td.num,.pp-aidata th.num{text-align:right;font-variant-numeric:tabular-nums}
.pp-aidata td.model{font-family:var(--pp-mono);font-size:12.5px}

/* ── pricing ─────────────────────────────────────────────────────────────── */
.pp-aidata .aid-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:28px 0 0;align-items:stretch}
.pp-aidata .aid-card{border:1px solid var(--line);border-radius:var(--pp-r-l);background:var(--panel);padding:22px 20px;box-shadow:var(--pp-sh-card);
  display:flex;flex-direction:column;gap:12px}
.pp-aidata .aid-card.mid{border-color:var(--pp-green-bd);box-shadow:0 12px 32px rgba(23,122,85,.12)}
.pp-aidata .aid-card.aid-mult{margin-top:16px}
.pp-aidata .aid-card h3{font-size:17px;font-weight:700;letter-spacing:-.015em}
.pp-aidata .aid-price{font-size:15px;font-weight:650;color:var(--pp-green-tx)}
.pp-aidata .aid-card p{font-size:13.5px;line-height:1.55;color:var(--muted)}
.pp-aidata .aid-card .aid-lic{font-size:12.5px;color:var(--ink3);line-height:1.5;border-top:1px dashed var(--pp-line-dash);padding-top:10px}
.pp-aidata .aid-card .aid-cta{margin-top:auto;display:flex;flex-direction:column;gap:8px}
.pp-aidata .aid-cta .aid-btn{width:100%}
.pp-aidata .aid-pilot-packs{display:flex;flex-direction:column;gap:6px}
.pp-aidata .aid-pilot-packs li{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px;padding:8px 10px;border:1px solid var(--line-in);
  border-radius:var(--pp-r-s);background:var(--panel2);font-size:13px;color:var(--muted)}
.pp-aidata .aid-pilot-packs li b{color:var(--ink);font-weight:650}
.pp-aidata .aid-pilot-packs li code{color:var(--pp-green-tx)}
.pp-aidata .aid-pilot-packs li.missing{border-color:var(--pp-amber-bd);background:var(--pp-amber-bg2)}

/* ── configurateur ───────────────────────────────────────────────────────── */
.pp-aidata .aid-form{margin:20px 0 0;border:1px solid var(--line);border-radius:var(--pp-r-l);background:var(--panel);padding:22px 20px;box-shadow:var(--pp-sh-card)}
.pp-aidata .aid-form h3{font-size:18px;font-weight:700}
.pp-aidata .aid-fgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:18px 0 0}
.pp-aidata .aid-field{display:flex;flex-direction:column;gap:6px}
.pp-aidata .aid-field.full{grid-column:1 / -1}
.pp-aidata .aid-field label{font-size:12.5px;font-weight:600;color:var(--ink3)}
.pp-aidata .aid-field input,.pp-aidata .aid-field select{min-height:42px;border:1px solid var(--line);border-radius:var(--pp-r-s);background:#fff;padding:0 12px;color:var(--ink);font-size:14px}
.pp-aidata .aid-field input:focus,.pp-aidata .aid-field select:focus{border-color:var(--pp-green-soft)}
.pp-aidata .aid-field textarea{min-height:96px;font-family:var(--pp-body);font-size:14px}
.pp-aidata .aid-hp{position:absolute;left:-10000px;top:auto;width:1px;height:1px;overflow:hidden}
.pp-aidata .aid-factions{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:18px 0 0}

/* ── licences ────────────────────────────────────────────────────────────── */
.pp-aidata .aid-lics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:28px 0 0}
.pp-aidata .aid-lic-card{border:1px solid var(--line);border-radius:var(--pp-r-l);background:var(--panel);padding:18px;box-shadow:var(--pp-sh-card)}
.pp-aidata .aid-lic-card h3{font-size:15px;font-weight:700}
.pp-aidata .aid-lic-card code{display:inline-block;margin:0 0 8px;color:var(--pp-green-tx)}
.pp-aidata .aid-lic-card p{font-size:13.5px;line-height:1.55;color:var(--muted)}

/* ── refonte « clarté » : blocs de lecture ──────────────────────────────── */
.pp-aidata .aid-s h3{text-wrap:pretty}
.pp-aidata .aid-four{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin:26px 0 0}
.pp-aidata .aid-four li,.pp-aidata .aid-three li{border:1px solid var(--line);border-radius:var(--pp-r-l);background:var(--panel);
  padding:20px 22px 22px;box-shadow:var(--pp-sh-card)}
.pp-aidata .aid-four .n{display:inline-flex;width:28px;height:28px;border-radius:99px;align-items:center;justify-content:center;
  background:var(--brand-l);color:var(--pp-green-tx);font-weight:700;font-size:13.5px;margin:0 0 12px}
.pp-aidata .aid-four h3,.pp-aidata .aid-three h3{font-size:16px;font-weight:700;letter-spacing:-.01em;margin:0 0 6px}
.pp-aidata .aid-four p,.pp-aidata .aid-three p{font-size:14.5px;line-height:1.55;color:var(--muted)}
.pp-aidata .aid-three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:26px 0 0}
/* l'exemple concret, visible sans clic */
.pp-aidata .aid-example{margin:28px 0 0;border:1px solid var(--pp-green-bd);border-radius:var(--pp-r-l);background:var(--panel);
  padding:24px 26px 26px;box-shadow:var(--pp-sh-card)}
.pp-aidata .aid-example>h3{font-size:18px;font-weight:700;letter-spacing:-.015em;margin:0 0 4px}
.pp-aidata .aid-ex-rows{display:grid;grid-template-columns:minmax(180px,230px) minmax(0,1fr);gap:0;margin:18px 0 0;
  border-top:1px solid var(--line-in)}
.pp-aidata .aid-ex-rows dt,.pp-aidata .aid-ex-rows dd{margin:0;padding:14px 0;border-bottom:1px solid var(--line-in);font-size:15px;line-height:1.55}
.pp-aidata .aid-ex-rows dt{font-weight:650;color:var(--ink3);padding-right:18px}
.pp-aidata .aid-ex-rows dd{color:var(--ink)}
.pp-aidata .aid-ex-rows dd.good{color:var(--pp-green-tx);font-weight:650}
.pp-aidata .aid-ex-rows dd.bad{color:var(--red-tx);font-weight:650}
.pp-aidata .aid-ex-src{display:block;font-size:12.5px;color:var(--ink3);margin:0 0 4px}
.pp-aidata .aid-ex-fails{margin:6px 0 0;display:flex;flex-direction:column;gap:3px}
.pp-aidata .aid-ex-fails li{position:relative;padding-left:16px;font-size:14.5px;color:var(--muted)}
.pp-aidata .aid-ex-fails li::before{content:"✕";position:absolute;left:0;top:0;color:var(--red-tx);font-size:12px;font-weight:700}
/* les scores mesurés : un chiffre par modèle */
.pp-aidata .aid-scores{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:26px 0 0}
.pp-aidata .aid-scorecard{border:1px solid var(--line);border-radius:var(--pp-r-l);background:var(--panel);padding:20px 22px 18px;box-shadow:var(--pp-sh-card)}
.pp-aidata .aid-scorecard h3{font-size:17px;font-weight:700;margin:0 0 2px}
.pp-aidata .aid-scorelist{margin:14px 0 0;display:flex;flex-direction:column}
.pp-aidata .aid-scorelist li{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) auto;gap:14px;align-items:center;
  padding:12px 0;border-top:1px solid var(--line-in)}
.pp-aidata .aid-scorelist .who{display:flex;flex-direction:column;gap:1px}
.pp-aidata .aid-scorelist .who b{font-size:15px}
.pp-aidata .aid-scorelist .bar{height:8px;border-radius:99px;background:var(--panel3);overflow:hidden}
.pp-aidata .aid-scorelist .bar span{display:block;height:100%;border-radius:99px;background:var(--brand)}
.pp-aidata .aid-scorelist .num{white-space:nowrap;text-align:right}
.pp-aidata .aid-scorelist .num b{font-size:24px;font-weight:750;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.pp-aidata .aid-scorelist .num span{font-size:13px;color:var(--ink3)}
/* recentrage (22/10) : sous le taux, la médiane « réussis sur applicables » */
.pp-aidata .aid-scorelist .num small{display:block;font-size:12px;color:var(--ink3);margin-top:1px}
/* les blocs repliables de section (fermés par défaut) */
.pp-aidata details.aid-more>summary,.pp-aidata .aid-faq details>summary,.pp-aidata details.dp-more>summary{flex-wrap:nowrap;align-items:baseline}
.pp-aidata details.aid-more>summary::before,.pp-aidata .aid-faq details>summary::before,.pp-aidata details.dp-more>summary::before{flex:none}
.pp-aidata details.aid-more{margin:22px 0 0;border:1px solid var(--line);border-radius:var(--pp-r-m);background:var(--panel)}
.pp-aidata details.aid-more>summary,.pp-aidata .aid-faq details>summary{padding:15px 20px;font-size:15px;font-weight:650;color:var(--ink)}
.pp-aidata details.aid-more>.aid-more-b,.pp-aidata details.aid-more>.aid-packs{margin:0 20px 20px}
.pp-aidata details.aid-more>.aid-packs{margin-top:4px}
.pp-aidata .aid-more-b{display:flex;flex-direction:column;gap:12px}
.pp-aidata .aid-more-b h4{font-size:13.5px;font-weight:700;color:var(--ink)}
.pp-aidata .aid-answer{font-size:15px;font-weight:650;color:var(--pp-green-tx);line-height:1.5}
.pp-aidata .aid-col-h .aid-tabs{flex:1 1 auto}
/* les fiches des jeux de données */
.pp-aidata .aid-sheets{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:26px 0 0}
.pp-aidata .aid-sheet{border:1px solid var(--line);border-radius:var(--pp-r-l);background:var(--panel);padding:22px 24px;box-shadow:var(--pp-sh-card)}
.pp-aidata .aid-sheet h3{font-size:18px;font-weight:700;margin:0 0 6px}
.pp-aidata .aid-sheet>p{font-size:15px;line-height:1.55;color:var(--muted)}
.pp-aidata .aid-sheet dl{display:grid;grid-template-columns:110px minmax(0,1fr);margin:14px 0 0;border-top:1px solid var(--line-in)}
.pp-aidata .aid-sheet dt,.pp-aidata .aid-sheet dd{margin:0;padding:9px 0;border-bottom:1px solid var(--line-in);font-size:14px;line-height:1.5}
.pp-aidata .aid-sheet dt{color:var(--ink3);font-weight:650}
.pp-aidata .aid-sheet-common{display:grid;grid-template-columns:140px minmax(0,1fr);margin:16px 0 0;border:1px solid var(--line);border-radius:var(--pp-r-l);background:var(--panel);padding:6px 24px}
.pp-aidata .aid-sheet-common dt,.pp-aidata .aid-sheet-common dd{margin:0;padding:11px 0;border-bottom:1px solid var(--line-in);font-size:14.5px;line-height:1.5}
.pp-aidata .aid-sheet-common dt:last-of-type,.pp-aidata .aid-sheet-common dd:last-of-type{border-bottom:0}
.pp-aidata .aid-sheet-common dt{color:var(--ink3);font-weight:650}
.pp-aidata .aid-callout{margin:18px 0 0;padding:16px 20px;border-radius:var(--pp-r-m);background:var(--panel2);border:1px solid var(--line);
  font-size:15px;line-height:1.6;color:var(--muted)}
/* les offres, en trois lignes */
.pp-aidata .aid-lines{display:flex;flex-direction:column;gap:8px}
.pp-aidata .aid-lines li{font-size:14.5px;line-height:1.5;color:var(--muted)}
.pp-aidata .aid-lines b{color:var(--ink);font-weight:650}
.pp-aidata .aid-card details>div{display:flex;flex-direction:column;gap:8px}
.pp-aidata .aid-card details p{font-size:13px}
/* les questions fréquentes */
.pp-aidata .aid-faq{display:flex;flex-direction:column;gap:10px;margin:24px 0 0}
.pp-aidata .aid-faq details{border:1px solid var(--line);border-radius:var(--pp-r-m);background:var(--panel)}
.pp-aidata .aid-faq details>div{margin:0 20px 20px;display:flex;flex-direction:column;gap:10px}
.pp-aidata .aid-faq details>div>p{font-size:15px;line-height:1.6;color:var(--muted)}
.pp-aidata .aid-faq .aid-lics{margin:6px 0 0}
.pp-aidata .aid-faq-h3{font-size:14.5px;font-weight:700;margin:6px 0 0}
.pp-aidata .aid-checklist{list-style:decimal;padding-left:22px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 28px}
.pp-aidata .aid-checklist li{font-size:14px;line-height:1.5;color:var(--muted)}
.pp-aidata .aid-other{padding:28px 0}

/* ── responsive ──────────────────────────────────────────────────────────── */
@media (max-width:1100px){
  .pp-aidata .aid-four{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:1024px){
  .pp-aidata .aid-grid{grid-template-columns:minmax(0,1fr)}
  .pp-aidata .aid-col{min-height:0}
}
@media (max-width:860px){
  .pp-aidata .aid-wrap{padding:0 16px}
  .pp-aidata .aid-s{padding:56px 0}
  .pp-aidata .aid-hero{padding:44px 0 40px}
  .pp-aidata .aid-facts,.pp-aidata .aid-snips,.pp-aidata .aid-cards,.pp-aidata .aid-lics,.pp-aidata .aid-four,.pp-aidata .aid-three,
  .pp-aidata .aid-scores,.pp-aidata .aid-sheets,.pp-aidata .aid-checklist{grid-template-columns:minmax(0,1fr)}
  .pp-aidata .aid-ex-rows,.pp-aidata .aid-sheet-common{grid-template-columns:minmax(0,1fr)}
  .pp-aidata .aid-sheet-common{padding:4px 16px}
  .pp-aidata .aid-sheet-common dt{padding:10px 0 0;border-bottom:0}
  .pp-aidata .aid-ex-rows dt{padding:12px 0 2px;border-bottom:0}
  .pp-aidata .aid-ex-rows dd{padding:0 0 12px}
  .pp-aidata .aid-example{padding:18px 16px 20px}
  .pp-aidata .aid-scorelist li{grid-template-columns:minmax(0,1fr) auto}
  .pp-aidata .aid-scorelist .bar{grid-column:1 / -1;grid-row:2}
  .pp-aidata details.aid-more>summary,.pp-aidata .aid-faq details>summary{padding:14px 16px}
  .pp-aidata details.aid-more>.aid-more-b,.pp-aidata details.aid-more>.aid-packs,.pp-aidata .aid-faq details>div{margin:0 16px 16px}
  .pp-aidata .aid-fgrid{grid-template-columns:minmax(0,1fr)}
  .pp-aidata .aid-btn{white-space:normal;text-align:center}
  .pp-aidata .aid-select{min-width:0;width:100%}
  .pp-aidata .aid-scroll{max-height:380px}
}
@media (prefers-reduced-motion:reduce){
  .pp-aidata .aid-btn{transition:none}
}
/* 24/10 : le dossier, la question de prévision et sa mesure */
.pp-aidata .aid-fc-answers{display:flex;flex-direction:column;gap:6px}
.pp-aidata .aid-fc-answers b{font-weight:650}
.pp-aidata .aid-volume{margin:16px 0 0;font-size:15px;color:var(--ink3)}
.pp-aidata .aid-volume b{color:var(--ink)}
.pp-aidata .aid-validated{margin:22px 0 0}
.pp-aidata details.aid-more>.aid-more-b>.aid-scores{margin-top:8px}
@media (min-width:1001px){
  .pp-aidata .aid-sheets{grid-template-columns:repeat(3,minmax(0,1fr))}
}
`;export{y as A,w as M,h as u};
