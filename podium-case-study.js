(() => {
const file='d7hKqAXVLBKA9BPrUaG2Zj';
const flows={
 speaker:[
  {id:'2585-174',title:'Explore opportunities',desc:'The original speaker-facing job listings view.',points:['Scan opportunity cards','Review event dates and compensation','Browse the listings feed']},
  {id:'2575-1263',title:'Applicant sign-in',desc:'The original applicant login screen.',points:['Recognizable product identity','Form entry points','A clear action to continue']},
  {id:'2575-198',title:'Choose a role',desc:'The original app entry point separates speakers from event planners.',points:['Two explicit pathways','Strong top-level hierarchy','A shared product identity']}
 ],
 planner:[
  {id:'2575-198',title:'Choose a role',desc:'The original role-selection screen routes an event planner toward their journey.',points:['Clear role distinction','Consistent visual identity','Single entry point']},
  {id:'2595-210',title:'Review candidates',desc:'The candidate screen from the original Podium prototype.',points:['Browse prospective speakers','Review relevant information','Navigate the candidate experience']},
  {id:'2591-261',title:'Create an event',desc:'The original event creation screen.',points:['Enter event information','Organize a planning workflow','Keep actions discoverable']}
 ]};
let role='speaker',step=0;const $=id=>document.getElementById(id);
const render=()=>{const s=flows[role][step];$('flow-step').textContent=`STEP 0${step+1} / 03`;$('flow-title').textContent=s.title;$('flow-desc').textContent=s.desc;$('flow-points').replaceChildren(...s.points.map(t=>{const li=document.createElement('li');li.textContent=t;return li;}));$('step-count').textContent=`${step+1} of 3`;$('prev').disabled=step===0;$('next').disabled=step===2;const url=`https://embed.figma.com/design/${file}/App-Prototype?node-id=${s.id}&embed-host=share`;$('source-screen').src=url;$('source-screen').title=`Original Podium Figma screen: ${s.title}`;$('open-source').href=`https://www.figma.com/design/${file}/App-Prototype?node-id=${s.id}`;document.querySelectorAll('[data-role]').forEach(b=>{const selected=b.dataset.role===role;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected))});};
document.querySelectorAll('[data-role]').forEach(b=>b.addEventListener('click',()=>{role=b.dataset.role;step=0;render()}));$('prev').addEventListener('click',()=>{step=Math.max(0,step-1);render()});$('next').addEventListener('click',()=>{step=Math.min(2,step+1);render()});
const progress=document.querySelector('.progress');const updateProgress=()=>{const total=document.documentElement.scrollHeight-innerHeight;progress.style.width=(total>0?Math.min(100,scrollY/total*100):0)+'%'};addEventListener('scroll',updateProgress,{passive:true});render();updateProgress();
})();
