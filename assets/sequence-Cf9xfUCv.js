import{f as e}from"./code-CzgHVwyj.js";/* empty css             *//* empty css                 */import{a as t,c as n,f as r,i,r as a,t as o,u as s}from"./sequence-wgZzn8hN.js";import{n as c,r as l}from"./tracker-BmN-DXDs.js";import{n as u,r as d,t as f}from"./code-ui-4EQEuLcN.js";var p=e=>String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`),m=new URLSearchParams(location.search),h=!m.get(`seq`)&&t();h&&location.replace(`sequence.html?seq=`+encodeURIComponent(h));var g=s(m),_=document.querySelector(`#app`);if(!h){if(!g.seq)_.innerHTML=`<h1>${p(r.home.title)}</h1><p class="intro">${p(e.notFound)} <a href="./">${p(e.seeAll)}</a></p>`;else{let t=g.seq;document.title=`${t.title} — ${r.siteName}`;let s=g.steps.map(e=>i(e.id)).lastIndexOf(!0),m=g.steps.slice(s+1).find(e=>!i(e.id))||g.steps.find(e=>!i(e.id)),h=g.steps.some(e=>i(e.id)),v=t=>{let n=i(t.id);return`<li><a class="card${t===m?` next`:n?` done`:``}" href="${a(t,g)}"><span class="k">${p(t.kicker)}${n?`<span class="ok">✓ ${p(e.done)}</span>`:``}</span><span class="t">${p(t.title)}</span>${r.kindHelp[t.kind]?`<span class="h">${p(r.kindHelp[t.kind])}</span>`:``}</a></li>`},y=(t,r)=>{let i=n(t),[a]=c(t);return`<section class="palier">
      <h2><span class="n">${r+1}</span>${p(i.title)}</h2>
      <ul class="cards">${i.items.map(v).join(``)}</ul>
      ${a?`<div class="pcode"><div class="pcode-t">${p(e.yourCodes)}</div>${u(a.code,null,{compact:!0})}</div>`:``}
    </section>`};function b(){let t=l();return t.length?g.form?d(o(g.form,t),t.length):`<p class="nolink">${p(e.unknownLinkNote)}</p>`:``}_.innerHTML=`
    <p class="site">${p(r.siteName)}</p>
    <h1>${p(t.title)}</h1>
    <p class="intro">${p(t.intro)}</p>
    ${m?`<a class="go" href="${a(m,g)}">${p(h?e.resume:e.start)}<small>${p(m.title)}</small></a>`:`<p class="alldone">${p(e.allDone)}</p>`}
    ${b()}
    ${t.paliers.map(y).join(``)}
    <p class="all"><a href="./">${p(e.seeAll)}</a></p>`,f(_)}}