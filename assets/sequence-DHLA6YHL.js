import"./content-D_eEbWp4.js";/* empty css              *//* empty css             *//* empty css                 */import{t as e}from"./ui-DVJgoX5l.js";import{f as t}from"./code-fDV59ARK.js";import{a as n,c as r,i,r as a,t as o,u as s}from"./sequence-C_85ofJW.js";import{n as c,r as l}from"./tracker-Ly-5qtZB.js";import{n as u,r as d,t as f}from"./code-ui-DQj8Xuhe.js";var p=e=>String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`),m=new URLSearchParams(location.search),h=!m.get(`seq`)&&n();h&&location.replace(`sequence.html?seq=`+encodeURIComponent(h));var g=s(m),_=document.querySelector(`#app`);if(!h){if(!g.seq)_.innerHTML=`<h1>${p(e.home.title)}</h1><p class="intro">${p(t.notFound)} <a href="./">${p(t.seeAll)}</a></p>`;else{let n=g.seq;document.title=`${n.title} — ${e.siteName}`;let s=g.steps.map(e=>i(e.id)).lastIndexOf(!0),m=g.steps.slice(s+1).find(e=>!i(e.id))||g.steps.find(e=>!i(e.id)),h=g.steps.some(e=>i(e.id)),v=n=>{let r=i(n.id);return`<li><a class="card${n===m?` next`:r?` done`:``}" href="${a(n,g)}"><span class="k">${p(n.kicker)}${r?`<span class="ok">✓ ${p(t.done)}</span>`:``}</span><span class="t">${p(n.title)}</span>${e.kindHelp[n.kind]?`<span class="h">${p(e.kindHelp[n.kind])}</span>`:``}</a></li>`},y=(e,n)=>{let i=r(e),[a]=c(e);return`<section class="palier">
      <h2><span class="n">${n+1}</span>${p(i.title)}</h2>
      <ul class="cards">${i.items.map(v).join(``)}</ul>
      ${a?`<div class="pcode"><div class="pcode-t">${p(t.yourCodes)}</div>${u(a.code,null,{compact:!0})}</div>`:``}
    </section>`};function b(){let e=l();return e.length?g.form?d(o(g.form,e),e.length):`<p class="nolink">${p(t.unknownLinkNote)}</p>`:``}_.innerHTML=`
    <p class="site">${p(e.siteName)}</p>
    <h1>${p(n.title)}</h1>
    <p class="intro">${p(n.intro)}</p>
    ${m?`<a class="go" href="${a(m,g)}">${p(h?t.resume:t.start)}<small>${p(m.title)}</small></a>`:`<p class="alldone">${p(t.allDone)}</p>`}
    ${b()}
    ${n.paliers.map(y).join(``)}
    <p class="all"><a href="./">${p(t.seeAll)}</a></p>`,f(_)}}