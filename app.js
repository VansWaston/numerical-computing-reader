const $ = selector => document.querySelector(selector)
const home = $('#libraryPage'), reader = $('#reader'), query = $('#query')
const resume = $('#resume'), dialog = $('dialog')
const link = (id,p=1) => '#'+id+'/p'+p
const pdf = id => 'ppt/'+encodeURIComponent(decks[id].file)
const normalize = text => text.normalize('NFKC').toLowerCase().replace(/\s/g,'')
const index = []
let current, homeScroll=0
for(const [id] of course){
  const {label,name,intro,pages,sections} = decks[id]
  $('#catalog').insertAdjacentHTML('beforeend',`<section>
    <small>${label}　/　${pages.length} 页</small>
    <h2><a href="${link(id)}">${name}</a></h2><p>${intro}</p>
    <div class="actions"><a class="primary" href="${link(id)}">开始伴读 →</a>
    <a target="_blank" rel="noopener" href="${pdf(id)}">原课件 PDF ↗</a></div>
    <details><summary>按小节跳转</summary><div class="links">${sections.map(s=>
      `<a href="${link(id,s.p)}">P${s.p}　${s.title}</a>`).join('')}</div></details>
  </section>`)
  pages.forEach((lines,i)=>{
    const p=i+1, section=sections.findLast(s=>s.p<=p)
    const body=lines.slice()
    if([0,1,2,3,5,6].includes(id)) body.splice(0,2)
    const extra=p===section.end ? [section.guide,section.q,section.a].join(' ') : ''
    const note=decks[id].notes[i]
    const text=[...body,extra,label,name,section.title,note.title,note.explanation,note.derivation,note.formula,note.example,note.question,note.answer,i?'':intro].join(' ')
    index.push({id,p,title:note.title,text:normalize(text)})
  })
}
function search(){
  const keys=query.value.trim().split(/\s+/).map(normalize)
  $('#library').hidden=!!keys[0]
  const output=$('#results')
  output.replaceChildren()
  if(!keys[0])return
  const hits=index.filter(row=>keys.every(k=>row.text.includes(k)))
  output.innerHTML=`<p>匹配 ${hits.length} 页${hits.length?'':'，试试更短的关键词。'}</p>`
  for(const {id,p,title} of hits){
    const a=document.createElement('a')
    a.href=link(id,p)
    a.textContent=decks[id].name+' · P'+p+'　'+title
    output.append(a)
  }
}
query.oninput=search
function parse(hash){
  const match=/^#(\d+)\/p([1-9]\d*)$/.exec(hash)
  if(match && decks[+match[1]]?.pages.length>=+match[2])return [+match[1],+match[2]]
}
function show(){
  dialog.close()
  const route=parse(location.hash)
  if(!route){
    reader.hidden=true
    home.hidden=false
    document.title='数值计算 · 课件伴读'
    try{
      const last=localStorage.getItem('nc-last')
      if(parse(last)){
        resume.hidden=false
        resume.href=last
        resume.textContent='继续阅读 P'+parse(last)[1]
        resume.title=decks[parse(last)[0]].name
      }
    }catch{}
    if(current)window.scrollTo(0,homeScroll)
    current=null
    return
  }
  if(!current)homeScroll=scrollY
  current=route
  const [id,p]=route, d=decks[id], total=d.pages.length
  const s=d.sections.findLast(x=>x.p<=p), note=d.notes[p-1]
  try{localStorage.setItem('nc-last',link(id,p))}catch{}
  resume.hidden=home.hidden=true
  reader.hidden=false
  document.title=note.title+' · '+d.name+' P'+p+' | 数值计算'
  reader.innerHTML=`<div class="bar"><a href="#home">← 目录</a><h2>${d.label} · ${d.name}</h2>
    <a target="_blank" rel="noopener" href="${pdf(id)}#page=${p}">原课件 PDF ↗</a>
    <button id="toggleNotes" aria-controls="notes"></button></div>
    <div class="layout"><div class="sheet">
    <button class="slide" aria-label="放大当前页"><img src="slides/${id}/${p}.webp" alt="${d.name} 第 ${p} 页"></button>
    <progress max="${total}" value="${p}"></progress>
    <form class="controls">
    <button type="button" id="prev" ${p===1?'disabled':''}>上一页</button>
    <input type="number" min="1" max="${total}" value="${p}" aria-label="跳转页码" required> / ${total}
    <button type="button" class="primary" id="next" ${p===total?'disabled':''}>下一页</button>
    </form><div>← → 翻页　·　输入页码回车跳转　·　点击课件放大</div></div>
    <article id="notes"><select aria-label="按小节和页码跳转"></select>
    <div class="lesson">
      <small>${s.title}　/　P${p}</small><h2 id="lessonTitle"></h2>
      <p id="explanation"></p>
      <h3>公式推导</h3>
      <p id="derivation"></p>
      <div class="equation" tabindex="0" aria-label="本页公式"></div>
      <h3>计算例题 · P${p}</h3><p id="example"></p>
      <aside class="quiz"><strong>本页自测 · P${p}</strong><p id="question"></p>
        <details><summary>查看答案</summary><p id="answer"></p></details>
      </aside>
    </div>
    <div class="bottomNav"><button data-step="-1" ${p===1?'disabled':''}>← 上一页</button>
      <a href="#home">目录</a><button data-step="1" ${p===total?'disabled':''}>下一页 →</button></div>
    <details><summary>延伸阅读 · 背景与相关公式</summary><p id="context"></p><div class="reference"></div></details>
    ${p===s.end ? `<details><summary>小节回顾 · ${s.title}</summary><p>${s.guide}</p>
    <details><summary>小节自测</summary><p>${s.q}</p>
    <details><summary>查看答案</summary>${s.a}</details></details></details>` : ''}
    <details><summary>切换课件</summary>${course.map(([n,,title])=>
      `<div><a href="${link(n)}">${title}</a></div>`).join('')}</details></article></div>`
  const picker=$('#notes select')
  for(const section of d.sections){
    const group=document.createElement('optgroup')
    group.label=section.title
    for(let page=section.p;page<=section.end;page++){
      group.append(new Option('P'+page+'　'+d.notes[page-1].title,page))
    }
    picker.append(group)
  }
  picker.value=String(p)
  const toggleNotes=$('#toggleNotes')
  function updateNotesButton(){
    const collapsed=reader.classList.contains('slidesOnly')
    toggleNotes.textContent=collapsed?'显示伴读':'收起伴读'
    toggleNotes.setAttribute('aria-expanded',String(!collapsed))
  }
  toggleNotes.onclick=()=>{
    reader.classList.toggle('slidesOnly')
    updateNotesButton()
  }
  updateNotesButton()
  $('#lessonTitle').textContent=note.title
  for(const field of ['explanation','context','derivation','example','question','answer']){
    $('#'+field).textContent=note[field]
  }
  const equation=$('.equation')
  // Wrap independent clauses at commas, keeping each mathematical expression intact.
  for(const part of note.formula.split(/(?<=,)\s*\\q{1,2}uad\s*/)){
    const span=document.createElement('span')
    katex.render(part,span,{displayMode:false,throwOnError:false})
    equation.append(span)
  }
  katex.render(note.reference,$('.reference'),{throwOnError:false})
  const go=n=>{location.hash=link(id,n)}
  for (const button of reader.querySelectorAll('[data-step]')){
    button.onclick=()=>go(p+Number(button.dataset.step))
  }
  $('#next').onclick=()=>go(p+1)
  $('#prev').onclick=()=>go(p-1)
  picker.onchange=e=>go(e.target.value)
  $('.controls').onsubmit=e=>{e.preventDefault();go($('.controls input').valueAsNumber)}
  $('.slide').onclick=()=>{
    $('dialog img').src=$('.slide img').src
    dialog.showModal()
    dialog.scrollTo(0,0)
  }
  window.scrollTo(0,0)
}
dialog.onclick=()=>dialog.close()
window.onkeydown=e=>{
  if(!current||dialog.open||e.target.matches('select,input')||e.altKey||e.ctrlKey||e.metaKey)return
  if(e.key==='ArrowRight')$('#next').click()
  if(e.key==='ArrowLeft')$('#prev').click()
}
history.scrollRestoration='manual'
window.onhashchange=show
show()
