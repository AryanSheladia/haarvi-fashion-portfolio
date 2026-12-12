const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function projectBody(p, {photo, projects}) {
  const base='../';
  const image=(name,alt,{kind='photo',eager=false,caption='',title='',className=''}={})=>`
    <figure class="editorial-image ${kind==='art'?'is-art':''} ${className}">
      <button class="image-zoom" data-lightbox="${base}assets/${name}.webp" data-caption="${esc(alt)}" aria-label="Enlarge ${esc(title||alt)}">
        ${photo(name,alt,{base,eager,sizes:'(max-width: 600px) 92vw, (max-width: 900px) 48vw, 36vw'})}
        <span class="zoom-label">${kind==='art'?'Examine sketch':'View image'} <span aria-hidden="true">+</span></span>
      </button>
      ${title||caption?`<figcaption>${title?`<h3>${esc(title)}</h3>`:''}${caption?`<p>${esc(caption)}</p>`:''}</figcaption>`:''}
    </figure>`;
  const next=projects[(projects.indexOf(p)+1)%projects.length];
  const development=p.development.type==='direction'
    ? `<div class="direction-notes">${p.development.items.map(([title,text])=>`<article data-reveal><h3>${esc(title)}</h3><p>${esc(text)}</p></article>`).join('')}</div>`
    : `<div class="development-gallery ${p.development.type==='material'?'material-trials':''}">${p.development.items.map(([name,title,text])=>image(name,text,{kind:p.development.type==='sketches'?'art':'photo',title,caption:text})).join('')}</div>${p.development.type==='sketches'?'<p class="gallery-hint">Swipe to explore the studies.</p>':''}`;
  const outcome=p.outcomePhotos
    ? `<section class="case-outcome outcome-editorial" aria-labelledby="outcome-title"><div class="outcome-introduction"><p class="eyebrow">THE FASHION STORY</p><h2 id="outcome-title" data-reveal>${esc(p.outcomeTitle)}</h2><p>${esc(p.outcome)}</p></div><div class="editorial-duet">${p.outcomePhotos.map(([name,alt,title])=>image(name,alt,{title})).join('')}</div></section>`
    : `<section class="case-outcome outcome-split" aria-labelledby="outcome-title">${image(p.outcomePhoto,p.outcomeAlt,{className:'outcome-portrait'})}<div class="outcome-copy"><p class="eyebrow">THE FINISHED PIECE</p><h2 id="outcome-title" data-reveal>${esc(p.outcomeTitle)}</h2><p>${esc(p.outcome)}</p><a class="text-link" href="../index.html#connect">Start a conversation</a></div></section>`;
  return `<main id="main"><article class="case-study theme-${p.theme}">
    <div class="case-return"><a class="text-link" href="../index.html#work">All selected work</a></div>
    <header class="case-opening">
      <div class="case-intro-copy"><p class="eyebrow">${esc(p.category)}</p><p class="case-context">${esc(p.context)}</p><h1 data-reveal>${esc(p.title)}</h1><p class="case-deck">${esc(p.intro)}</p><div class="discipline-tags">${p.disciplines.map(item=>`<span>${esc(item)}</span>`).join('')}</div><a class="text-link process-anchor" href="#process">Inside the process</a></div>
      ${image(p.hero[0],p.heroAlts[0],{eager:true,caption:p.detailNote,className:'case-lead-photo'})}
    </header>
    <section class="case-summary" aria-labelledby="intention-title"><div><p class="eyebrow">THE INTENTION</p><h2 id="intention-title" data-reveal>${esc(p.summary)}</h2></div><div class="case-summary-copy"><p>${esc(p.concept)}</p><dl class="case-role"><dt>My role</dt><dd>${esc(p.role)}</dd></dl></div></section>
    <section class="case-research" id="process" aria-labelledby="research-title"><div class="research-copy"><p class="eyebrow">INSPIRATION & RESEARCH</p><h2 id="research-title" data-reveal>${esc(p.researchTitle)}</h2><p>${esc(p.research)}</p><div class="colour-notes"><h3>Colour notes</h3><ul>${p.palette.map(([name,colour])=>`<li><span class="colour-swatch" style="--swatch:${colour}" aria-hidden="true"></span><span>${esc(name)}</span></li>`).join('')}</ul></div></div><div class="case-references references-${p.references.length}">${p.references.map(([name,title,caption])=>image(name,caption,{title,caption})).join('')}</div></section>
    <section class="case-development" aria-labelledby="development-title"><div class="development-heading"><div><p class="eyebrow">${p.development.type==='direction'?'CREATIVE DIRECTION':p.development.type==='material'?'MATERIAL EXPERIMENTS':'DESIGN DEVELOPMENT'}</p><h2 id="development-title" data-reveal>${esc(p.development.title)}</h2></div><p>${esc(p.development.body)}</p></div>${development}</section>
    ${outcome}
    </article><section class="next-project" aria-labelledby="next-title"><div><p class="eyebrow">ANOTHER EXPLORATION</p><h2 id="next-title"><a href="${next.slug}.html">${esc(next.title)}</a></h2><a class="text-link" href="${next.slug}.html">Explore next project</a></div><a href="${next.slug}.html" tabindex="-1" aria-hidden="true">${photo(next.cover,'',{base,sizes:'(max-width: 600px) 35vw, 22vw'})}</a></section></main>`;
}
