import"./code-DdaPkzS1.js";/* empty css             *//* empty css                 */import{a as e,c as t,i as n,m as r,p as i,r as a,t as o,u as s}from"./sequence-CqGIEwP9.js";import{n as c,r as l}from"./tracker-DFokLJzN.js";import{n as u,r as d,t as f}from"./code-ui-DxZs0xxb.js";var p=e=>String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`),m=new URLSearchParams(location.search),h=!m.get(`seq`)&&e();h&&location.replace(`sequence.html?seq=`+encodeURIComponent(h));var g=s(m),_=document.querySelector(`#app`);if(!h){if(!g.seq)_.innerHTML=`<h1>${p(r.home.title)}</h1><p class="intro">${p(i.notFound)} <a href="./">${p(i.seeAll)}</a></p>`;else{let e=g.seq;document.title=`${e.title} — ${r.siteName}`;let s=g.steps.map(e=>n(e.id)).lastIndexOf(!0),m=g.steps.slice(s+1).find(e=>!n(e.id))||g.steps.find(e=>!n(e.id)),h=g.steps.some(e=>n(e.id)),v=e=>{let t=n(e.id);return`<li><a class="card${e===m?` next`:t?` done`:``}" href="${a(e,g)}"><span class="k">${p(e.kicker)}${t?`<span class="ok">✓ ${p(i.done)}</span>`:``}</span><span class="t">${p(e.title)}</span>${r.kindHelp[e.kind]?`<span class="h">${p(r.kindHelp[e.kind])}</span>`:``}</a></li>`},y=(e,n)=>{let r=t(e),[a]=c(e);return`<section class="palier">
      <h2><span class="n">${n+1}</span>${p(r.title)}</h2>
      <ul class="cards">${r.items.map(v).join(``)}</ul>
      ${a?`<div class="pcode"><div class="pcode-t">${p(i.yourCodes)}</div>${u(a.code,null,{compact:!0})}</div>`:``}
    </section>`};function b(){let e=l();return e.length?g.form?d(o(g.form,e),e.length):`<p class="nolink">${p(i.unknownLinkNote)}</p>`:``}_.innerHTML=`
    <p class="site">${p(r.siteName)}</p>
    <h1>${p(e.title)}</h1>
    <p class="intro">${p(e.intro)}</p>
    ${m?`<a class="go" href="${a(m,g)}">${p(h?i.resume:i.start)}<small>${p(m.title)}</small></a>`:`<p class="alldone">${p(i.allDone)}</p>`}
    ${b()}
    ${e.paliers.map(y).join(``)}
    <p class="all"><a href="./">${p(i.seeAll)}</a></p>`,f(_)}}