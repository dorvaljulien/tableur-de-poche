import"./modulepreload-polyfill-P2Xu9kJm.js";/* empty css             */import{t as e}from"./ui-By9GTOgj.js";import{c as t,d as n,g as r,m as i,n as a,u as o,v as s}from"./tracker-CoH8vi8s.js";import{n as c,t as l}from"./code-ui-Ctlqqx81.js";var u=e=>String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`),d=r(),f=document.querySelector(`#app`);if(!d.seq)f.innerHTML=`<h1>${u(e.home.title)}</h1><p class="intro">${u(s.notFound)} <a href="./">${u(s.seeAll)}</a></p>`;else{let r=d.seq;document.title=`${r.title} — ${e.siteName}`;let p=d.steps.map(e=>n(e.id)).lastIndexOf(!0),m=d.steps.slice(p+1).find(e=>!n(e.id))||d.steps.find(e=>!n(e.id)),h=d.steps.some(e=>n(e.id)),g=t=>{let r=n(t.id);return`<li><a class="card${t===m?` next`:r?` done`:``}" href="${o(t,d)}"><span class="k">${u(t.kicker)}${r?`<span class="ok">✓ ${u(s.done)}</span>`:``}</span><span class="t">${u(t.title)}</span>${e.kindHelp[t.kind]?`<span class="h">${u(e.kindHelp[t.kind])}</span>`:``}</a></li>`};f.innerHTML=`
    <p class="site">${u(e.siteName)}</p>
    <h1>${u(r.title)}</h1>
    <p class="intro">${u(r.intro)}</p>
    ${m?`<a class="go" href="${o(m,d)}">${u(h?s.resume:s.start)}<small>${u(m.title)}</small></a>`:`<p class="alldone">${u(s.allDone)}</p>`}
    ${d.form?``:`<p class="nolink">${u(s.unknownLinkNote)}</p>`}
    ${r.paliers.map((e,n)=>{let r=i(e),[o]=a(e);return`<section class="palier">
      <h2><span class="n">${n+1}</span>${u(r.title)}</h2>
      <ul class="cards">${r.items.map(g).join(``)}</ul>
      ${o?`<div class="pcode"><div class="pcode-t">${u(s.yourCodes)}</div>${c(o.code,t(d.form,o.code),{compact:!0})}</div>`:``}
    </section>`}).join(``)}
    <p class="all"><a href="./">${u(s.seeAll)}</a></p>`,l(f)}