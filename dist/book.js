const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
const menu=$('#menu'),header=$('header');
function setNav(on){header.classList.toggle('open',on);menu.setAttribute('aria-expanded',on)}
document.addEventListener('click',e=>setNav(menu.contains(e.target)&&!header.classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape')setNav(false)});
const view=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(entry.isIntersecting){entry.target.classList.add('arrive');view.unobserve(entry.target)}
}),{threshold:.08});
all('.card,.socials a,.note,.timeline article,.tiles>*,.steps>*').forEach(el=>view.observe(el));
const bio=$('.bio');
if(bio){
 function about(){bio.classList.toggle('seen',scrollY>45||reduce.matches)}
 window.addEventListener('scroll',about,{passive:true});about()
}
const story=$('.story');
if(story){
 function date(){
   let now=new Date();
   $('#clock').textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'}).format(now);
   $('#today').textContent=new Intl.DateTimeFormat('en-US',{weekday:'long',month:'long',day:'numeric',timeZone:'Asia/Kolkata'}).format(now)
 }
 date();setInterval(date,15000);
 const title=$('h1');
 title.setAttribute('aria-label',title.textContent);
 let count=0;
 function words(node){
  const f=document.createDocumentFragment();
  for(const w of node.textContent.split(/(\s+)/)){
    if(!w.trim()){f.append(w);continue}
    const word=document.createElement('span');word.className='letterword';word.setAttribute('aria-hidden','true');
    for(const c of w){const x=document.createElement('span');x.className='inkchar';x.textContent=c;x.style.setProperty('--del',(count++*.013)+'s');word.append(x)}
    f.append(word)
  }
  node.replaceWith(f)
 }
 const source=document.createTreeWalker(title,NodeFilter.SHOW_TEXT),parts=[];
 while(source.nextNode())parts.push(source.currentNode);
 parts.forEach(words);
 const paper=$('.paper'),sky=$('.sky'),follow=$('.follow');
 let scheduled=false;
 function transform(){
  const top=story.getBoundingClientRect().top;
  const free=story.offsetHeight-sky.offsetHeight;
  const progress=Math.max(0,Math.min(1,(145-top)/(free+120)));
  const travel=Math.max(0,Math.min(free+22,(145-top)*.93));
  story.style.setProperty('--drop',travel+'px');
  story.style.setProperty('--scale',reduce.matches?'1':String(1-progress*.15));
  story.style.setProperty('--tilt',reduce.matches?'0deg':(progress*4.1)+'deg');
  story.style.setProperty('--day',String(Math.min(1,Math.max(0,(1-progress)*2.6))));
  scheduled=false
 }
 function update(){if(!scheduled){scheduled=true;requestAnimationFrame(transform)}}
 window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);
 document.fonts.ready.then(transform);transform();
 paper.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||reduce.matches)return;
  const r=story.getBoundingClientRect();
  follow.classList.toggle('visible',!!e.target.closest('.pictures'));follow.style.left=(e.clientX-r.left)+'px';follow.style.top=(e.clientY-r.top)+'px'
 });
 paper.addEventListener('pointerleave',()=>follow.classList.remove('visible'));
 $('.pictures').addEventListener('click',()=>location.href='contact/')
}


const contactForm=$('#contact-form');
if(contactForm){
 $('#copy-email').addEventListener('click',async()=>{const email='mathan007.2007@gmail.com';try{await navigator.clipboard.writeText(email);$('#copy-status').textContent='Email copied.'}catch{const link=$('.contact-mail a'),r=document.createRange();r.selectNodeContents(link);getSelection().removeAllRanges();getSelection().addRange(r);$('#copy-status').textContent='Email selected. Copy it using your browser.'}});
 contactForm.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(contactForm);const body=data.get('message')+'\n\n'+data.get('name')+'\n'+data.get('email');const subject=data.get('topic')||'Portfolio enquiry';const draft=$('#draft');draft.hidden=false;draft.textContent='If no email app opens, send this to mathan007.2007@gmail.com\n\n'+body;location.href='mailto:mathan007.2007@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)});
}
