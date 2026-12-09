'use strict';
const journeys = {
  garden: {overline:'PATH 01 · IMMERSIVE DISCOVERY',title:'Choose your garden.',description:'Three distinct garden categories invite visitors to enter the exhibition through a playful, thematic route.',points:['Category-led entry points','Interactive exploration concept','Links back to artwork information'],src:'images/digital-gardens/choose-your-garden.png',alt:'Garden selection interface with three different category cards',caption:'Screenshot: garden-selection prototype'},
  browse: {overline:'PATH 02 · DIRECT COLLECTION ACCESS',title:'Find a work directly.',description:'The Browse Works page offers a more familiar route into the same exhibition: filter the collection, view works, and open their detail pages without entering an immersive scene.',points:['Browsable collection and artwork cards','Category filters and search interface','Work pages with context and related items'],src:'images/digital-gardens/browse-works.png',alt:'Browse Works long page showing searchable and categorized exhibition collection',caption:'Screenshot: collaborative Browse Works design'}
};
const pathButtons=[...document.querySelectorAll('[data-path]')];
for (const button of pathButtons) button.addEventListener('click',()=>{
  const item=journeys[button.dataset.path]; if(!item)return;
  for(const control of pathButtons){const selected=control===button;control.classList.toggle('is-active',selected);control.setAttribute('aria-pressed',String(selected));}
  document.querySelector('#path-overline').textContent=item.overline;
  document.querySelector('#path-title').textContent=item.title;
  document.querySelector('#path-description').textContent=item.description;
  const points=document.querySelector('#path-points');points.replaceChildren(...item.points.map(s=>{const li=document.createElement('li');li.textContent=s;return li}));
  document.querySelector('#path-image').src=item.src;document.querySelector('#path-image').alt=item.alt;
  document.querySelector('#path-caption').textContent=item.caption;
  document.querySelector('#path-zoom').dataset.image=item.src;document.querySelector('#path-zoom').dataset.caption=item.caption;
});
const dialog=document.querySelector('#gallery-dialog');const dialogImage=document.querySelector('#dialog-image');const dialogCaption=document.querySelector('#dialog-caption');const zoomButton=document.querySelector('#dialog-zoom');let opener=null;
function setZoom(zoomed){dialogImage.classList.toggle('is-fit',!zoomed);zoomButton.textContent=zoomed?'Zoom out':'Zoom in';}
for(const trigger of document.querySelectorAll('.image-open')) trigger.addEventListener('click',()=>{
 opener=trigger;dialogImage.src=trigger.dataset.image;dialogImage.alt=(trigger.querySelector('img')?.alt||'Project screenshot')+' (enlarged)';dialogCaption.textContent=trigger.dataset.caption||'Project screenshot';setZoom(false);dialog.showModal();
});
function closeImage(){dialog.close();opener?.focus();}
document.querySelector('#dialog-close').addEventListener('click',closeImage);
dialog.addEventListener('click',event=>{if(event.target===dialog)closeImage()});
dialog.addEventListener('keydown',event=>{if(event.key==='Escape'&&!event.defaultPrevented){event.preventDefault();closeImage()}});
dialog.addEventListener('close',()=>opener?.focus());
zoomButton.addEventListener('click',()=>setZoom(dialogImage.classList.contains('is-fit')));
dialogImage.addEventListener('click',()=>setZoom(dialogImage.classList.contains('is-fit')));
function updateProgress(){const scrollable=document.documentElement.scrollHeight-window.innerHeight;document.documentElement.style.setProperty('--read-progress',`${scrollable>0?Math.min(100,Math.max(0,window.scrollY/scrollable*100)):0}%`)}
addEventListener('scroll',updateProgress,{passive:true});addEventListener('resize',updateProgress,{passive:true});updateProgress();
