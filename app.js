/* Presentation shell: navigation, accessibility, notes and reading mode. */
(() => {
  'use strict';
  const stage = document.getElementById('stage');
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modalBody');
  const chapters = [...new Set(slides.map(s => s.chapter))];
  let current=0, reading=false, lastFocus=null;
  const parseHash=()=>{const m=location.hash.match(/^#slide-(\d+)$/);return m?Math.max(0,Math.min(slides.length-1,+m[1]-1)):0};
  const updateHash=i=>{const hash='#slide-'+(i+1);if(location.hash!==hash) history.replaceState(null,'',hash)};
  function renderSlide(i) {
    const s=slides[i], el=document.createElement('section');
    el.className='slide'; el.id='slide-'+(i+1); el.dataset.index=i;
    el.setAttribute('aria-label',s.title);
    el.innerHTML=(i===0?'':`<div class="eyebrow">${s.chapter}</div><div><h2>${s.title}</h2>${s.sub?`<p class="subtitle" style="margin-top:9px">${s.sub}</p>`:''}</div>`)+s.html;
    stage.append(el);
    if (s.init) s.init(el);
    if (i===0) el.querySelector('[data-action=start]').addEventListener('click',()=>go(1));
    return el;
  }
  function chrome() {
    document.getElementById('counter').textContent=String(current+1).padStart(2,'0')+' / '+slides.length;
    document.getElementById('chapterName').textContent=slides[current].chapter;
    document.getElementById('progress').style.width=((current+1)/slides.length*100)+'%';
    document.getElementById('prevBtn').disabled=current===0;
    document.getElementById('nextBtn').disabled=current===slides.length-1;
    document.getElementById('nextBtn').textContent=current===slides.length-1?'Кінець':'Далі →';
    const ch=chapters.indexOf(slides[current].chapter);
    document.querySelectorAll('#chapterTrack button').forEach((b,i)=>{b.className=i===ch?'current':i<ch?'done':'';b.setAttribute('aria-current',i===ch?'step':'false')});
  }
  function go(i,hash=true) {
    current=Math.max(0,Math.min(slides.length-1,i));
    if (reading) {
      document.getElementById('slide-'+(current+1))?.scrollIntoView({block:'start'});
    } else {
      stage.replaceChildren(); renderSlide(current); stage.scrollTop=0;
    }
    chrome();if(hash)updateHash(current);
  }
  function setReading(value) {
    reading=value;
    document.body.classList.toggle('reading',reading);
    document.getElementById('readBtn').innerHTML=reading?'▣ <span class="read-label">Слайди</span>':'▤ <span class="read-label">Читання</span>';
    stage.replaceChildren();
    if(reading){slides.forEach((_,i)=>renderSlide(i));go(current,false)}
    else{window.scrollTo(0,0);go(current)}
  }
  function openModal(title,body) {
    lastFocus=document.activeElement;
    document.getElementById('modalTitle').textContent=title;
    modalBody.replaceChildren();
    modalBody.append(body);
    modal.hidden=false;document.getElementById('closeModal').focus();
  }
  function closeModal() {modal.hidden=true;lastFocus?.focus()}
  function overview() {
    if(!modal.hidden){closeModal();return}
    const grid=document.createElement('div');grid.className='overview-grid';
    slides.forEach((s,i)=>{const b=document.createElement('button');b.className=i===current?'selected':'';const label=document.createElement('span');label.textContent=String(i+1).padStart(2,'0')+' · '+s.chapter.slice(5);b.append(label,document.createTextNode(s.title));b.onclick=()=>{closeModal();go(i)};grid.append(b)});
    openModal('Зміст презентації',grid);
  }
  function notes() {if(!modal.hidden){closeModal();return}const doc=document.createElement('div');doc.className='notes-text';doc.textContent=slides[current].notes;openModal('Нотатки · '+(current+1),doc)}
  async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen()}catch(e){console.warn('Fullscreen unavailable',e.message)}}
  chapters.forEach(ch=>{const b=document.createElement('button');b.title=ch;b.setAttribute('aria-label',ch);b.onclick=()=>go(slides.findIndex(s=>s.chapter===ch));document.getElementById('chapterTrack').append(b)});
  document.getElementById('prevBtn').onclick=()=>go(current-1);document.getElementById('nextBtn').onclick=()=>go(current+1);
  document.getElementById('overviewBtn').onclick=overview;document.getElementById('notesBtn').onclick=notes;document.getElementById('readBtn').onclick=()=>setReading(!reading);document.getElementById('fullBtn').onclick=fullscreen;document.getElementById('closeModal').onclick=closeModal;
  modal.onclick=e=>{if(e.target===modal)closeModal()};
  window.addEventListener('hashchange',()=>go(parseHash(),false));
  window.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!modal.hidden){closeModal();return}
    if(!modal.hidden){
      if(e.key==='Tab'){const els=[...modal.querySelectorAll('button,a[href],input,[tabindex="0"]')];if(els.length){if(e.shiftKey&&document.activeElement===els[0]){e.preventDefault();els.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===els.at(-1)){e.preventDefault();els[0].focus()}}}return;
    }
    if(e.target instanceof Element && e.target.closest('input,textarea,select,[contenteditable]'))return;
    if(e.key === ' ' && e.target instanceof Element && e.target.closest('button,tr[data-row],a'))return;
    if(e.key==='ArrowRight'||e.key==='PageDown'||e.key===' '){e.preventDefault();go(current+1)}
    else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();go(current-1)}
    else if(e.key==='Home'){e.preventDefault();go(0)}
    else if(e.key==='End'){e.preventDefault();go(slides.length-1)}
    else if(e.key.toLowerCase()==='o')overview();
    else if(e.key.toLowerCase()==='n')notes();
    else if(e.key.toLowerCase()==='r')setReading(!reading);
    else if(e.key.toLowerCase()==='f')fullscreen();
  });
  window.addEventListener('scroll',()=>{if(!reading)return;const sections=[...stage.querySelectorAll('.slide')];let target=sections.findLast(el=>el.getBoundingClientRect().top<=140);if(target){current=+target.dataset.index;chrome();updateHash(current)}},{passive:true});
  go(parseHash(),false);
})();
