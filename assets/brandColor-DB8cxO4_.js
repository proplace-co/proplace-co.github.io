import{r as h,t as v,j as r}from"./index--Hr0XUH6.js";const x=t=>(Array.isArray(t)?t:[]).map(e=>String(e??"").trim()).filter(Boolean);function w(t){if(!t||typeof t!="object"||Array.isArray(t))return null;const e=t,a=x(e.chips),s=x(e.more);return!a.length&&!s.length?null:{chips:a,more:s,note:typeof e.note=="string"?e.note.trim():"",shared:!!e.shared,example:!!e.example}}function C(t,e){const a=(t||{})[e]??(t||{})[`${e}_engine`];return w(a)}function E(t,e=8){return t?[...t.chips,...t.more].slice(0,e).join(" · "):""}const j={fr:{title:"Le carnet de bord de Stan",sub:"Tout ce qui a fait bouger votre paramétrage — daté, avec le détail exact de ce qui a changé.",empty:"Rien n’a encore bougé. Chaque correction que vous ferez, et chaque passe automatique de la nuit, s’inscrira ici.",loading:"Lecture du carnet…",more:"Voir tout le détail",less:"Replier",today:"aujourd’hui",yesterday:"hier",sources:{popup:"Votre correction, à l’inscription",cockpit:"Vous, depuis le deal flow",edition:"Votre correction",autofix:"Mise au format automatique",evolution:"Révision hebdomadaire de Stan",veille:"Vos sources de veille",restore:"Restauration d’une version",annulation:"Vous avez annulé la révision",creation:"Création de votre thèse",compte:"Votre correction, depuis votre compte","daily-email":"Vous, depuis l’email du matin","chat-sourced":"Vous, depuis le chat","chat-qualified":"Vous, depuis le chat",worldmap:"Vous, depuis le deal flow"},kinds:{pouce:"Votre avis",note:"Votre note",these:"Paramétrage",veille:"Veille"}},en:{title:"Stan’s logbook",sub:"Everything that changed your setup — dated, with exactly what moved.",empty:"Nothing has moved yet. Every correction you make, and every nightly pass, will be recorded here.",loading:"Reading the logbook…",more:"See the full detail",less:"Collapse",today:"today",yesterday:"yesterday",sources:{popup:"Your correction, at signup",cockpit:"You, from the deal flow",edition:"Your correction",autofix:"Automatic formatting pass",evolution:"Stan’s weekly revision",veille:"Your monitoring sources",restore:"Version restored",annulation:"You undid the revision",creation:"Your thesis was created",compte:"Your correction, from your account","daily-email":"You, from the morning email","chat-sourced":"You, from the chat","chat-qualified":"You, from the chat",worldmap:"You, from the deal flow"},kinds:{pouce:"Your call",note:"Your note",these:"Setup",veille:"Monitoring"}}};function $(t,e,a){if(!t)return"";const s=new Date(t*1e3),o=new Date,l=u=>`${u.getFullYear()}-${u.getMonth()}-${u.getDate()}`,n=s.toLocaleTimeString(e==="fr"?"fr-FR":"en-GB",{hour:"2-digit",minute:"2-digit"});if(l(s)===l(o))return`${a.today} · ${n}`;const p=new Date(o.getTime()-864e5);return l(s)===l(p)?`${a.yesterday} · ${n}`:`${s.toLocaleDateString(e==="fr"?"fr-FR":"en-GB",{day:"numeric",month:"short"})} · ${n}`}function S({fund:t,lang:e="fr",limit:a=40,compact:s=!1}){const o=j[e]||j.fr,[l,n]=h.useState(null),[p,u]=h.useState({});return h.useEffect(()=>{let i=!0;if(!t){n([]);return}return(async()=>{try{const c=await(await fetch(`${v}/stan/journal?fund=${encodeURIComponent(t)}&limit=${a}`)).json();i&&n(Array.isArray(c==null?void 0:c.events)?c.events:[])}catch{i&&n([])}})(),()=>{i=!1}},[t,a]),r.jsxs("div",{className:`pp-sj${s?" compact":""}`,children:[r.jsx("style",{children:k}),r.jsx("p",{className:"pp-sj-h",children:o.title}),r.jsx("p",{className:"pp-sj-sub",children:o.sub}),l===null?r.jsx("p",{className:"pp-sj-empty",children:o.loading}):l.length===0?r.jsx("p",{className:"pp-sj-empty",children:o.empty}):r.jsx("ol",{className:"pp-sj-list",children:l.map((i,d)=>{const c=i.lines||[],f=!!p[d],g=f?c:c.slice(0,2),y=i.source==="autofix"||i.source==="veille",b=i.source==="evolution";return r.jsxs("li",{className:`pp-sj-ev${y?" auto":""}${b?" majeur":""}`,children:[r.jsx("span",{className:"pp-sj-dot","aria-hidden":!0}),r.jsxs("div",{className:"pp-sj-body",children:[r.jsxs("p",{className:"pp-sj-meta",children:[r.jsx("span",{className:"pp-sj-when",children:$(i.ts,e,o)}),r.jsx("span",{className:"pp-sj-src",children:o.sources[i.source]||i.source}),!!o.kinds[i.kind]&&i.kind!=="these"&&r.jsx("span",{className:"pp-sj-tag",children:o.kinds[i.kind]})]}),i.summary&&r.jsx("p",{className:"pp-sj-sum",children:i.summary}),!!g.length&&r.jsx("ul",{className:"pp-sj-diff",children:g.map(m=>r.jsx("li",{children:m},m))}),c.length>2&&r.jsx("button",{type:"button",className:"pp-sj-more",onClick:()=>u(m=>({...m,[d]:!m[d]})),children:f?o.less:`${o.more} (${c.length})`})]})]},`${i.ts}-${d}`)})})]})}const k=`
.pp-sj { font-family: var(--pp-body); }
.pp-sj-h { margin: 0 0 4px; font-size: 15px; font-weight: 700; color: #0B3B2C; }
.pp-sj-sub { margin: 0 0 16px; font-size: 12.5px; line-height: 1.5; color: #4F6357; }
.pp-sj-empty {
  margin: 0; padding: 14px 16px; border-radius: 10px;
  background: #F6F9F7; border: 1px dashed #CCDFD6;
  font-size: 12.5px; line-height: 1.55; color: #4F6357;
}
.pp-sj-list {
  list-style: none; margin: 0; padding: 0 0 0 6px;
  border-left: 2px solid #DCE5DF; margin-left: 6px;
}
.pp-sj-ev { position: relative; padding: 0 0 16px 20px; }
.pp-sj.compact .pp-sj-ev { padding-bottom: 12px; }
.pp-sj-ev:last-child { padding-bottom: 2px; }
.pp-sj-dot {
  position: absolute; left: -1px; top: 6px;
  width: 7px; height: 7px; border-radius: 999px;
  background: #177A55; border: 2px solid #177A55; box-sizing: border-box;
}
/* Une passe AUTOMATIQUE se distingue d'une décision humaine : le dirigeant doit
   voir d'un coup d'œil ce qu'il a décidé lui-même. */
.pp-sj-ev.auto .pp-sj-dot { background: #fff; border-color: #8A9C91; }
/* La révision hebdomadaire est automatique MAIS stratégique : elle ne doit pas
   se noyer parmi les reformatages. */
.pp-sj-ev.majeur .pp-sj-dot { background: #E0A81E; border-color: #E0A81E; }
.pp-sj-ev.majeur .pp-sj-src { color: #96690E; }
.pp-sj-body { min-width: 0; }
.pp-sj-meta { display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px; margin: 0 0 3px; }
.pp-sj-when {
  font-family: var(--pp-body);
  font-size: 11px; font-variant-numeric: tabular-nums; color: #8A9C91;
}
.pp-sj-src { font-size: 12.5px; font-weight: 700; color: #0B3B2C; }
.pp-sj-ev.auto .pp-sj-src { color: #4F6357; font-weight: 600; }
.pp-sj-tag {
  font-size:12px; font-weight:600;
  color: #177A55; background: #EAF2EC; border-radius: 999px; padding: 2px 8px;
}
.pp-sj-sum { margin: 0 0 5px; font-size: 13px; line-height: 1.5; color: #0B3B2C; overflow-wrap: anywhere; }
.pp-sj-diff { list-style: none; margin: 4px 0 0; padding: 0; display: flex; flex-direction: column; gap: 4px; }
.pp-sj-diff li {
  position: relative; padding: 6px 10px 6px 22px; border-radius: 8px;
  background: #F6F9F7; font-size: 12.5px; line-height: 1.5; color: #4F6357;
  overflow-wrap: anywhere;
}
.pp-sj-diff li::before {
  content: "→"; position: absolute; left: 9px; top: 6px; color: #177A55; font-weight: 700;
}
.pp-sj-more {
  margin-top: 6px; padding: 0; background: none; border: 0; cursor: pointer;
  font-family: inherit; font-size: 12px; font-weight: 600; color: #177A55;
  text-decoration: underline; text-underline-offset: 2px;
}
`;function A(t){const e=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(t||"").trim());return e?`#${(e[1].length===3?e[1].split("").map(s=>s+s).join(""):e[1]).toUpperCase()}`:""}function F(t){const e=A(t);if(!e)return"";let[a,s,o]=[1,3,5].map(n=>parseInt(e.slice(n,n+2),16));const l=()=>[a,s,o].map(n=>{const p=n/255;return p<=.03928?p/12.92:((p+.055)/1.055)**2.4}).reduce((n,p,u)=>n+p*[.2126,.7152,.0722][u],0);for(let n=0;n<40&&1.05/(l()+.05)<4.8;n+=1)[a,s,o]=[a,s,o].map(p=>p*.94);return`rgb(${Math.round(a)},${Math.round(s)},${Math.round(o)})`}export{j as C,S,C as a,A as n,E as p,F as r};
