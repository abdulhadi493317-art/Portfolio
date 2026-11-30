const DATA=window.PORTFOLIO_DATA;
const grid=document.querySelector('#project-grid');
const modal=document.querySelector('#project-modal');
const modalContent=document.querySelector('#modal-content');
const projects=DATA.projects;
function renderProjects(filter='all'){
  grid.innerHTML='';
  projects.forEach((p,i)=>{
    const category=p.type.toLowerCase().includes('guideline')?'guidelines':'identity';
    if(filter!=='all'&&filter!==category)return;
    const card=document.createElement('article');card.className='project-card';card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-label',`View ${p.title} project`);
    card.innerHTML=`<div class="project-image"><img src="${p.cover}" alt="${p.title} project preview" loading="lazy"><span class="project-open">↗</span>${p.status.includes('IN PROGRESS')?'<span class="project-status">In progress</span>':''}</div><div class="project-info"><div><h3>${p.title}</h3><p>${p.type}</p></div><span class="project-year">${p.year}</span></div>`;
    card.addEventListener('click',()=>openProject(p));
    card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openProject(p)}});
    grid.appendChild(card);
  });
}
function openProject(p){
  modalContent.innerHTML=`<div class="modal-meta">${p.type.toUpperCase()} &nbsp; / &nbsp; ${p.year}</div><h2 id="modal-title">${p.title}</h2><p>${p.desc}</p><div class="modal-meta preview-note">${p.status}</div><div class="modal-gallery">${p.images.map((src,i)=>`<img src="${src}" alt="${p.title} project image ${i+1}" loading="lazy">`).join('')}</div>`;
  modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
}
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=''}
document.querySelector('.modal-close').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target.hasAttribute('data-close'))closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');renderProjects(btn.dataset.filter);
}));
const gallery=document.querySelector('#extra-gallery');
function renderGallery(type){
  const list=DATA[type]||[];gallery.innerHTML='';
  list.forEach((src,i)=>{const item=document.createElement('div');item.className='gallery-item';item.innerHTML=`<img src="${src}" alt="${type} creative work ${i+1}" loading="lazy">`;item.addEventListener('click',()=>{modalContent.innerHTML=`<div class="modal-meta">${type.toUpperCase()} / SELECTED WORK</div><h2 id="modal-title">Creative exploration</h2><div class="modal-gallery"><img src="${src}" alt="Selected ${type} design"></div>`;modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'});gallery.appendChild(item)});
}
document.querySelectorAll('.gallery-tab').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.gallery-tab').forEach(b=>b.classList.remove('active'));btn.classList.add('active');renderGallery(btn.dataset.gallery)}));
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open?'true':'false')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
document.querySelector('#year').textContent=new Date().getFullYear();
const glow=document.querySelector('.cursor-glow');
window.addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'},{passive:true});
renderProjects();renderGallery('social');
