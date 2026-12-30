import{a3 as B,a4 as F,u as z,r as d,d as E,b as P,j as r,N as A,T as S,m as T,F as _,i as $,y as R}from"./index-D61vyosT.js";import{R as L,a as O,b as y}from"./RdvInline-BydejP42.js";function V(l){return(l||"").split(/(\s|-)/).map(i=>i.length>1?i[0].toUpperCase()+i.slice(1).toLowerCase():i).join("")}function H(l){try{const i=new URL(l,"https://proplace.co");return i.pathname=i.pathname.replace(/\/open\/?$/,"/"),i.pathname.endsWith("/")||(i.pathname+="/"),`${i.pathname}${i.search}`}catch{return(l||"/").replace(/\/open\/?/,"/")}}function G(){var w,v;const{fund:l}=B(),i=F(l||""),{lang:C}=z(),o=C==="fr",[e,j]=d.useState(null),[g,c]=d.useState(""),[h,m]=d.useState(null),[N,x]=d.useState(!1);E({en:{title:e!=null&&e.company?`${e.company} — your Proplace deal flow`:"Your Proplace deal flow",description:"Deal flow + Stan, steered by Alexandre."},fr:{title:e!=null&&e.company?`${e.company} — votre deal flow Proplace`:"Votre deal flow Proplace",description:"Deal flow + Stan, piloté par Alexandre."}}),d.useEffect(()=>{if(!i)return;let p=!0;return fetch(`${P}/pour/page`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fund_slug:i})}).then(n=>n.json()).then(n=>{if(p){if(!(n!=null&&n.ok)){c((n==null?void 0:n.error)||"introuvable");return}j(n)}}).catch(n=>{p&&c(String(n))}),()=>{p=!1}},[i]);const u=[e==null?void 0:e.first_name,e==null?void 0:e.last_name].filter(p=>!!p).map(V).join(" "),t=(e==null?void 0:e.company)||i,a=e==null?void 0:e.criteria,k=!!(a&&(a.lead||(w=a.angles)!=null&&w.length||(v=a.gate)!=null&&v.length)),f=e!=null&&e.cibles_url?H(e.cibles_url):"",b=((a==null?void 0:a.angles)||[]).slice(0,3).map(p=>p.title).filter(Boolean);async function D(p){if(!h){m(p),c("");try{const n=window.location.origin,s=await(await fetch(`${R}/inbound/credits/checkout`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:((e==null?void 0:e.email)||"").trim().toLowerCase(),plan:p,company:t,website:(e==null?void 0:e.website)||"",fund_type:(e==null?void 0:e.fund)||t,interval:"year",success_url:`${n}${o?"/fr":""}/compte?plan=ok`,cancel_url:window.location.href})})).json();if(s!=null&&s.url){window.location.href=s.url;return}c(String((s==null?void 0:s.detail)||(s==null?void 0:s.error)||(o?"Paiement indisponible.":"Checkout unavailable.")))}catch(n){c(n instanceof Error?n.message:String(n))}m(null)}}return r.jsxs("div",{className:"pour-page",children:[r.jsx(A,{}),r.jsxs("main",{className:"pour",children:[r.jsx("style",{children:I}),r.jsxs("div",{className:"pour-grid",children:[r.jsxs("div",{className:"pour-who",children:[r.jsx("h1",{children:u||t}),!!((e==null?void 0:e.title)||"").trim()&&r.jsx("p",{className:"pour-role",children:e.title.trim()}),u&&t&&u.toLowerCase()!==t.toLowerCase()&&r.jsx("p",{className:"pour-co",children:t}),k&&r.jsx("div",{className:"pour-these",children:r.jsx(S,{criteria:a,lang:o?"fr":"en",variant:"pour"})})]}),r.jsxs("aside",{className:"pour-pay",children:[r.jsx("p",{className:"pour-k",children:"Deal flow + Stan"}),r.jsx("p",{className:"pour-ksub",children:o?"Piloté par Alexandre, professionnel de l’investissement.":"Steered by Alexandre, an investment professional."}),r.jsxs("div",{className:"pour-rdv",children:[r.jsx("p",{children:o?"Besoin d’aide ?":"Need a hand?"}),r.jsxs("p",{className:"pour-alex",children:["Alexandre — ",r.jsx("a",{href:O,children:L})," · ",r.jsx("a",{href:`mailto:${y}`,children:y})]}),r.jsx("button",{type:"button",className:"pour-creneau",onClick:()=>x(!0),children:o?"Choisir un créneau":"Pick a slot"})]})]})]}),r.jsx("section",{className:"pour-offers","aria-label":o?"Les offres Proplace":"Proplace plans",children:r.jsx(T,{context:"account",onTrialCta:()=>{window.location.href=f||(o?"/fr/#decouvrir":"/#decouvrir")},onRdvCta:()=>x(!0),accountExtras:{payBusy:!!h,onPay:p=>{D(p)}}})}),g&&r.jsx("p",{className:"pour-err",role:"alert",children:g}),f&&r.jsxs("a",{className:"pour-preview",href:f,children:[r.jsxs("span",{className:"pv-live",children:[r.jsx("i",{})," LIVE",r.jsx("span",{className:"pv-tick",children:o?"Aperçu du deal flow":"Deal flow preview"})]}),r.jsxs("span",{className:"pv-id",children:[r.jsx("b",{children:(t||"P").slice(0,1).toUpperCase()}),o?`Cibles pour ${t}`:`Targets for ${t}`]}),r.jsxs("span",{className:"pv-funnel",children:[r.jsxs("span",{children:[o?"À évaluer":"To screen"," 0"]}),r.jsxs("span",{className:"on",children:[o?"Retenues":"Kept"," ·"]}),r.jsxs("span",{children:[o?"Analysées":"Analyzed"," 0"]}),r.jsxs("span",{children:[o?"À trancher":"To decide"," 0"]})]}),r.jsx("span",{className:"pv-rows",children:(b.length?b.slice(0,2):[o?"Cible retenue — MATCH au crible":"Kept target — MATCH",o?"Cible en revue":"Target under review"]).map(p=>r.jsxs("span",{className:"pv-row",children:[r.jsx("em",{}),p]},p))}),r.jsx("span",{className:"pour-preview-cta",children:o?"Voir l’aperçu →":"See the preview →"})]})]}),r.jsx(_,{}),N&&r.jsx($,{subject:(t||(e==null?void 0:e.website)||"").slice(0,80)||void 0,onClose:()=>x(!1)})]})}const I=`
.pour-page{min-height:100dvh;display:flex;flex-direction:column;background:#fff}
.pour-page > .pour{flex:1 1 auto}
.pour-page > .ppf{margin-top:auto;flex:none}
.pour{max-width:1200px;width:100%;margin:0 auto;padding:28px 32px 48px;color:#0B3B2C;box-sizing:border-box}
.pour,.pour *{box-sizing:border-box}
.pour-grid{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:36px;align-items:start;margin-bottom:36px}
@media (max-width:860px){
  .pour-grid{grid-template-columns:1fr;gap:22px}
  .pour{padding:24px 18px 40px}
  .pour-pay{order:-1;position:static}
}
.pour-who h1{margin:0;font-size:clamp(28px,3.4vw,40px);font-weight:800;letter-spacing:-.03em;line-height:1.12}
.pour-role{margin:6px 0 0;font-size:15px;font-weight:600;color:#0B3B2C}
.pour-co{margin:6px 0 0;font-size:15px;color:#4F6357}
.pour-these{margin-top:22px}
.pour-offers{margin-bottom:30px}
.pour-pay{position:sticky;top:76px;padding:22px 18px 18px;border:1px solid #C3D2C8;border-radius:16px;background:#fff;
  box-shadow:0 16px 40px -16px rgba(11,59,44,.45)}
.pour-k{margin:0 0 4px;font-size:16px;font-weight:800;letter-spacing:-.02em;line-height:1.25;color:#0B3B2C}
.pour-ksub{margin:0 0 16px;font-size:13px;line-height:1.45;color:#4F6357}
.pour-btn{display:flex;flex-direction:column;align-items:flex-start;gap:4px;width:100%;margin:0 0 10px;padding:16px 18px;border:0;border-radius:12px;cursor:pointer;text-align:left;font:inherit;color:#fff;
  box-shadow:0 8px 20px -12px rgba(11,59,44,.55);transition:transform .12s,filter .12s,box-shadow .12s}
.pour-btn:hover:not(:disabled){transform:translateY(-1px);filter:brightness(1.06);box-shadow:0 12px 24px -10px rgba(11,59,44,.5)}
.pour-btn:disabled{opacity:.45;cursor:default}
.pour-btn.std{background:#0B3B2C}
.pour-btn.ent{background:#12684A}
.pour-btn em{font-style:normal;font-size:12px;font-weight:800;opacity:.78;letter-spacing:.08em;text-transform:uppercase;margin-bottom:4px}
.pour-btn .pour-row,.pour-btn .pour-due{display:flex;justify-content:space-between;align-items:baseline;gap:12px;width:100%;font-size:13.5px;font-weight:600}
.pour-btn .pour-row i,.pour-btn .pour-due i{font-style:normal;font-weight:600;opacity:.78;font-size:12.5px}
.pour-btn .pour-row b{font-weight:800;font-size:15px;letter-spacing:-.02em}
.pour-btn .pour-due{margin-top:4px;padding-top:8px;border-top:1px solid rgba(255,255,255,.22)}
.pour-btn .pour-due b{font-weight:800;font-size:18px;letter-spacing:-.02em}
.pour-go{display:inline-block;margin-top:2px;padding-top:8px;border-top:0;
  font-size:14.5px;font-weight:800;letter-spacing:-.01em}
.pour-fine{margin:10px 0 0;font-size:11.5px;line-height:1.45;color:#7A9488}
.pour-rdv{margin-top:16px;padding-top:14px;border-top:1px solid #DCE5DF}
.pour-rdv p{margin:0 0 8px;font-size:12.5px;line-height:1.45;color:#4F6357}
.pour-alex{font-size:12px!important;color:#7A9488!important}
.pour-alex a{color:#0B3B2C;text-decoration:none;border-bottom:1px solid #DCE5DF}
.pour-alex a:hover{border-bottom-color:#0B3B2C}
.pour-creneau{display:inline-block;margin-top:2px;padding:8px 12px;border:1px solid #DCE5DF;border-radius:8px;background:#fff;color:#4F6357;font:inherit;font-size:12.5px;font-weight:600;cursor:pointer}
.pour-creneau:hover{border-color:#0B3B2C;color:#0B3B2C}
.pour-err{padding:10px 12px;background:#FDECEC;color:#C0353A;border-radius:8px;font-size:13px;margin-bottom:16px}
.pour-preview{position:relative;display:block;max-width:720px;text-decoration:none;color:inherit;
  border:1px solid #DCE5DF;border-radius:12px;overflow:hidden;background:#F6F9F7;
  box-shadow:none;opacity:.88;transition:border-color .15s,opacity .15s}
.pour-preview:hover{border-color:#C3D2C8;opacity:1}
.pv-live{display:flex;align-items:center;gap:8px;padding:7px 14px;background:#F3F9F6;color:#4F6357;
  font-size:10px;font-weight:800;letter-spacing:.12em;border-bottom:1px solid #DCE5DF}
.pv-live i{width:6px;height:6px;border-radius:50%;background:#E5484D}
.pv-tick{font-weight:600;letter-spacing:0;opacity:.8;text-transform:none}
.pv-id{display:flex;align-items:center;gap:8px;padding:10px 14px 6px;font-size:13.5px;font-weight:700;color:#4F6357}
.pv-id b{width:22px;height:22px;border-radius:6px;background:#C3D2C8;color:#0B3B2C;display:flex;align-items:center;justify-content:center;font-size:11px}
.pv-funnel{display:flex;gap:5px;padding:0 14px 8px;flex-wrap:wrap}
.pv-funnel span{padding:3px 8px;border-radius:999px;background:#EEF6F2;font-size:10.5px;font-weight:600;color:#7A9488}
.pv-funnel .on{background:#D8EDE0;color:#177A55}
.pv-rows{display:flex;flex-direction:column;gap:6px;padding:0 14px 8px}
.pv-row{display:flex;align-items:center;gap:8px;padding:8px 10px;border:1px solid #DCE5DF;border-radius:8px;
  font-size:12.5px;font-weight:600;color:#4F6357;background:#fff}
.pv-row em{width:7px;height:7px;border-radius:50%;background:#A9CBB7;flex:none}
.pour-preview-cta{display:block;padding:10px 14px;background:transparent;color:#4F6357;
  text-align:left;font-size:12.5px;font-weight:650;border-top:1px solid #DCE5DF}
.pour-preview:hover .pour-preview-cta{color:#0B3B2C}
`;export{G as default};
