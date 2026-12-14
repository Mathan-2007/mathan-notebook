const projects = [
  {
    id:'restaurantos', title:'RestaurantOS', scope:'Web & Android', status:'In development', cover:'restaurant', repo:'restaurant',
    brief:'A shared order flow for waiters, kitchen staff and cashiers across restaurant branches.',
    tools:['React','TypeScript','Node.js','Express','MySQL','Prisma','Socket.IO','React Native','Expo'],
    lead:'A waiter adds one more dosa to an order. The kitchen needs to see what changed, while the cashier needs the correct total. I’m building RestaurantOS to keep all three views of that order in sync.',
    contribution:'I worked on the web app, backend and Android waiter app. An admin, manager, waiter, cashier and kitchen worker each see the actions for their role. Branch assignments determine which orders and tasks they see.',
    caption:'Follow a sample order',
    steps:[
      ['Waiter','Table 4 · 2 dosas','The waiter starts an order with a table reference and sends the ticket to the kitchen from the Android app.'],
      ['Kitchen','Table 4 · 1 dosa added','A customer changes the order. A real-time update shows the kitchen the extra item so staff can keep cooking from the same ticket.'],
      ['Cashier','3 dosas × ₹60 = ₹180','The cashier checks the updated bill and records cash or a verified UPI payment. The QR code alone doesn’t mark an order as paid.']
    ],
    progress:'Order entry and kitchen updates are in development alongside billing, task assignments and branch reporting. I’ve tested waiter sign-in and the order list on Android.'
  },
  {
    id:'devleakshield',title:'DevLeakShield',scope:'Developer security',status:'VS Code extension',cover:'shield',
    brief:'A VS Code extension that masks sensitive values before a developer shares a code snippet.',
    tools:['TypeScript','Node.js','VS Code Extension API'],
    lead:'A useful code sample can contain an API key just a few lines below the problem. I built a way to review that selection before it leaves the editor.',
    contribution:'I implemented local checks for sensitive values, a secure copy and paste flow, encrypted storage and checks for changes in Git. The extension lets the developer review what it found inside VS Code.',
    caption:'Inside the copy workflow',
    steps:[
      ['Select','Review the selected lines','A developer highlights a snippet. The extension checks the selection for values that look sensitive.'],
      ['Protect','Copy the masked version','The extension replaces flagged values with references for sharing. It keeps the mapping encrypted on the developer’s machine.'],
      ['Return','Restore in the editor','The developer can restore the original values inside VS Code when the local mapping is available.']
    ],
    progress:'Pattern matching can miss unusual formats or flag harmless text. I treat these checks as a prompt for manual review before sharing.'
  },
  {
    id:'obito',title:'OBITO AI',scope:'Local AI',status:'Working prototype',cover:'assistant',
    brief:'A voice assistant that finds files, opens apps and controls the desktop on Linux.',
    tools:['Python','Linux','Ollama','Speech recognition'],
    lead:'I wanted to start a task on my laptop without taking my hands off what I was doing. OBITO listens for a wake phrase and turns a spoken request into a desktop action.',
    contribution:'I built a Python prototype with voice and typed input. It uses a local model through Ollama, with desktop controls for opening applications, finding files and moving the cursor.',
    caption:'A sample voice command',
    steps:[
      ['Listen','“Hey Obito, open the browser.”','A wake phrase starts speech recognition. A typed command can enter the same workflow.'],
      ['Interpret','Find the requested action','The assistant interprets the request locally and identifies which application to launch.'],
      ['Act','Open the browser','The desktop handler runs the launch action. The same pattern also handles a file search or a cursor movement.']
    ],
    progress:'The prototype runs locally. My next priorities are more reliable wake-word recognition and reducing the wait for the first command.'
  },
  {
    id:'resume-analysis',title:'AI Resume Analyzer',scope:'Full-stack & NLP',status:'Team of four',cover:'resume',
    brief:'A résumé analysis tool that compares candidate skills with the language of a job description.',
    tools:['React','MongoDB','Natural language processing'],
    lead:'A student can know a skill and still leave it out of a résumé. We built an application to show where the document matches a job description and where it might need a second look.',
    contribution:'I worked as a full-stack developer on a four-person team. My work connected the résumé submission and results screens to the analysis workflow, which extracts information and compares relevant keywords.',
    caption:'An example comparison',
    steps:[
      ['Résumé','React · Java · MySQL','The application extracts text and identifies skills in a sample résumé.'],
      ['Job listing','React · Java · REST APIs','The role calls for two skills already in the sample and one that the document doesn’t mention.'],
      ['Feedback','Review the API experience','The student can decide whether they have API experience to describe and add a concrete project example if it applies.']
    ],
    progress:'The compatibility estimate is based on keyword relevance. Individual employers use different screening criteria, so the score can’t predict an interview.'
  },
  {
    id:'erp-lite',title:'ERP Lite',scope:'Inventory & billing',status:'In development',
    brief:'Sales, purchases and stock tracking with batch expiry dates.',
    tools:['Full-stack development','Relational databases','Inventory management'],
    lead:'Two cartons of the same product can expire weeks apart. A single stock count hides which units should be sold first.',
    contribution:'I’m working on customer, supplier and product records alongside sales and purchase workflows. Inventory is tracked by batch so the system can account for expiry dates and show stock movements.',
    caption:'How batches affect a sale',
    steps:[
      ['Receive','Record each batch','A purchase adds quantity to a product batch with its own expiry date.'],
      ['Sell','Use the earliest valid batch','The sales flow gives priority to available, unexpired stock with the earliest expiry date.'],
      ['Review','Trace the change','Stock movement history connects the change in quantity to the transaction that caused it.']
    ],
    progress:'Core inventory workflows are in development. Returns, stock adjustments and accounting reports are planned.'
  },
  {
    id:'neurocore',title:'NeuroCore',scope:'Linux systems',status:'Early research',
    brief:'Exploring whether Linux telemetry can predict resource pressure.',
    tools:['Python','Linux','/proc','PSI','cgroups v2'],
    lead:'Can a system see a slowdown coming? I’m exploring what Linux can tell us about CPU, memory and I/O pressure before an application starts to feel slow.',
    contribution:'I checked which system metrics are available on my Linux installation and designed a read-only first collector. The goal is to measure workload changes without modifying how the machine allocates resources.',
    caption:'Research plan',
    steps:[
      ['Inspect','Check available metrics','I confirmed that /proc/stat, /proc/meminfo, pressure stall information and cgroups v2 are available.'],
      ['Collect','Record a time series','The planned Python collector will sample counters and pressure signals at regular intervals.'],
      ['Evaluate','Compare predictions to a baseline','I plan to test whether a model can flag upcoming pressure more reliably than a simple baseline.']
    ],
    progress:'Environment discovery is complete. Collection and prediction are research milestones, and I haven’t measured model accuracy yet.'
  }
];

const fs=require('node:fs'),path=require('node:path');
const email="mathan007.2007@gmail.com",mobile="+91 63807 36070",gh="https://github.com/Mathan-2007",linked="https://www.linkedin.com/in/mathans007/",leet="https://leetcode.com/u/mathan2007/",pdf="assets/Mathan-S-Resume.pdf";
const links=[['Email','mailto:'+email,email],['LinkedIn',linked,'linkedin.com/in/mathans007'],['GitHub',gh,'github.com/Mathan-2007'],['LeetCode',leet,'leetcode.com/u/mathan2007'],['Phone','tel:+916380736070',mobile]];
const anchor=(url,name,c='')=>'<a href="'+url+'" class="'+c+'"'+(url.startsWith('http')?' target="_blank" rel="noopener noreferrer"':'')+'>'+name+'</a>';
const social=links.slice(1,4).map(([n,u])=>anchor(u,n)).join(' ');
const skills=[['Programming','C, C++, Java, Python, JavaScript and TypeScript'],['Frontend & mobile','HTML, CSS, React, Vite, Tailwind CSS, React Native and Expo'],['Backend & data','Node.js, Express.js, REST APIs, Socket.IO, Prisma, MySQL and MongoDB'],['Developer tools','Git, GitHub, VS Code, Ollama and Linux'],['Security practice','Kali Linux, Burp Suite, Nmap and Wireshark'],['Fundamentals','Data structures and algorithms, OOP, DBMS, operating systems, computer networks and authentication']];
const education=[['2024–2028','B.E. Computer Science and Engineering','Bannari Amman Institute of Technology','CGPA 7.63/10 through semester 4'],['2023–2024','Class XII','Government Higher Secondary School, Ayyankalipalayam','84.17%'],['Class X','Secondary school','Government High School, Pichampalayam','81.2%']];
const practice=[['300+ problems on LeetCode','I practice in Java, including arrays, strings, linked lists, stacks, queues, trees and graphs. Recent topics include monotonic stacks, graph cycles and edge scores.',leet],['OverTheWire Bandit · Level 11','I’ve reached Level 11 while working with Linux files, permissions and command-line tools.','https://overthewire.org/wargames/bandit/'],['PortSwigger Web Security Academy','I’ve practiced SQL injection (including UNION-based queries) and DOM-based cross-site scripting in intentionally vulnerable web security labs.','https://portswigger.net/web-security']];
const team='I lead development at NexaWebWorks, where I build websites, web apps and AI features. Our team also handles planning, testing, documentation and client communication.';
const titles=['Multi-branch restaurant management','A safer clipboard for Visual Studio Code','A voice assistant for Linux','Résumé analysis and job matching','Batch-aware inventory management','Predicting Linux resource pressure'];
const evidence=[
 [['Staff roles','5','Admin, manager, cashier, waiter and kitchen staff'],['Interfaces','2','Web and Android, with an Expo app for waiters'],['Kitchen updates','Real time','Order changes travel over Socket.IO']],
 [['Development environment','VS Code','Checks happen inside the code editor'],['Storage','Local','Encrypted storage for sensitive mappings'],['Security checks','Git','Checks for changes in Git']],
 [['Voice trigger','Hey Obito','Wake phrase for a spoken request'],['Inputs','2','Voice and typed commands'],['Model runtime','Ollama','Local inference on Linux']],
 [['Team size','4','My role was full-stack development'],['Frontend','React','Résumé upload and feedback'],['Analysis','NLP','Keyword relevance to the job description']],
 [['Stock unit','Batch','The same product can have several expiry dates'],['Allocation','FEFO','First expiry, first out among unexpired batches'],['Reports','History','Stock movements linked to transactions']],
 [['Telemetry','/proc','CPU and memory counters'],['Pressure','PSI','CPU, memory and I/O stalls'],['Control groups','v2','Available on the test machine']]
];
projects.forEach((p,i)=>{p.i=i;p.subtitle=titles[i];p.stats=evidence[i];p.role=['Full Stack Developer','Extension Developer','Python Developer','Full Stack Developer','Full Stack Developer','Student Researcher'][i]});
const repo=p=>p.repo?anchor(gh+'/'+p.repo,'View on GitHub') :anchor('mailto:'+email+'?subject='+encodeURIComponent('About '+p.title),'Ask me about this project');
function save(slug,title,body,style,script){
 const dir=path.resolve('dist',slug);fs.mkdirSync(dir,{recursive:true});
 const base=slug?'../'.repeat(slug.split('/').length):'./';
 const seo='Mathan S, full-stack developer and computer science student in Tamil Nadu, India. Projects in cybersecurity, software development and AI.';
 const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><base href="${base}">
<title>${title} | Mathan S</title><meta name="description" content="${seo}"><meta property="og:title" content="${title} | Mathan S"><meta property="og:description" content="${seo}">
<link rel="icon" href="assets/mark.svg" type="image/svg+xml"><link rel="preload" href="assets/type/${style==='night'?'bric':'geist'}.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="${style}.css"><script defer src="${script}.js"></script></head>
<body>${body}</body></html>`;
 fs.writeFileSync(path.join(dir,'index.html'),html)
}
function product(p){
const i=p.i;
const nav=['Overview','Workspace','Assistant','My profile','Dashboard','System','Server'][i],metric=['Today’s orders','Workspace check','Hey Obito','Résumé overview','Stock by batch','CPU pressure','Default host'][i];
const vals=[['28','12','16'],['12','3','9'],['Voice','Text','Local'],['6','4','2'],['128','19','7'],['12%','4 GB','0.7'],['2','200','443']][i];
const labels=[['Total orders','In progress','Completed'],['Files reviewed','Check again','Clear'],['Speak','Type','Run'],['Skills','Matches','Review'],['Products','Batches','Expiring'],['CPU','Memory','I/O'],['Sites','Status','HTTPS']][i];
let lines=['Table 04 · 3 dosas','Screen selections','Open my browser','React experience','Coffee beans · A1','CPU usage','First site'][i];
let accent=['#2a73d1','#09ac8d','#8462ec','#7456d6','#e37d42','#3286d4','#417760'][i];
return `<svg role="img" aria-label="Illustrative ${p.title} interface" viewBox="0 0 760 456" xmlns="http://www.w3.org/2000/svg" font-family="Arial,sans-serif">
<rect width="760" height="456" rx="8" fill="#f4f5fa"/><rect width="150" height="456" fill="#fff"/><path d="M150 0v456" stroke="#dedfeb"/><rect width="26" height="26" rx="7" fill="${accent}" x="14" y="21"/><text x="27" y="40" font-size="18" fill="white" font-weight="bold" text-anchor="middle">${p.title[0]}</text><text x="47" y="39" font-size="13" font-weight="bold" fill="#1c2741">${p.title}</text>
${[nav,...p.steps.map(s=>s[0]),'Activity','Settings'].map((w,j)=>`<g transform="translate(10 ${78+42*j})">${j===0?'<rect width="130" height="34" rx="6" fill="'+accent+'"/>':''}<circle cx="15" cy="17" r="5" stroke="${j?'#789':'white'}" fill="none"/><text x="30" y="22" font-size="13" fill="${j?'#586174':'white'}">${w}</text></g>`).join('')}
<text x="175" y="49" font-weight="bold" font-size="24" fill="#182036">${metric}</text><rect x="644" y="23" width="84" height="30" fill="${accent}" rx="7"/><text x="686" y="43" fill="white" text-anchor="middle" font-size="13">${p.steps[0][0]}</text>
${vals.map((v,j)=>`<g transform="translate(${175+188*j},80)"><rect width="176" height="96" rx="10" fill="white"/><rect width="176" height="96" rx="10" fill="${accent}" opacity=".07"/><text x="14" y="30" font-size="14" fill="#414969">${labels[j]}</text><text x="14" y="74" font-weight="bold" font-size="30" fill="${accent}">${v}</text></g>`).join('')}
<rect x="175" y="195" width="345" height="231" rx="9" fill="#fff"/><text x="194" y="228" font-size="16" font-weight="bold" fill="#242a38">${lines}</text>
${Array.from({length:16},(_,j)=>{const n=22+(j*77+(i+3)*j*j+37)%126;return '<rect x="'+(193+j*19.5)+'" y="'+(392-n)+'" rx="4" width="12" height="'+n+'" fill="'+accent+'" opacity="'+(j%3==0?.45:.9)+'"/>'}).join('')}
<rect x="536" y="195" width="191" height="231" rx="9" fill="white"/><text x="554" y="228" font-size="16" fill="#242a38" font-weight="bold">Activity</text>
<circle cx="632" cy="325" r="58" stroke="#eef1f8" stroke-width="25" fill="none"/><circle cx="632" cy="325" r="58" fill="none" stroke="${accent}" stroke-width="25" stroke-dasharray="207 365"/><circle cx="632" cy="325" r="58" fill="none" stroke="#ffaf51" stroke-width="25" stroke-dasharray="75 365" stroke-dashoffset="-211"/></svg>`
}

const flower=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><g fill="#6b30a6">${[0,90,180,270].map(deg=>'<path transform="rotate('+deg+' 12 12)" d="M0 0Q11 1 12 12Q1 11 0 0"/>').join('')}</g></svg>`;
fs.writeFileSync('dist/assets/mark.svg',flower);
const header=`<header><nav><a href="./" class="logo">${flower}<span>Mathan S</span></a><div>${anchor('about/#moreaboutme','About Me')}${anchor('./#work','Work')}${anchor('contact/','Contact')}</div><button type="button" id="menu" aria-expanded="false" aria-label="Menu"><i></i><i></i></button></nav></header>`;
const contact=`<section id="contact" class="contact"><div class="sign" aria-hidden="true"></div><h2>Let’s talk software!</h2><p class="desc">If you’re building a website, a mobile app or an AI tool, I’d love to hear about it. I’m also open to internships.</p><div class="socials">${links.map(([key,url,label])=>anchor(url,'<span>'+key+'</span><span>'+label+'</span>')).join('')}</div><a class="action contact-cta" href="contact/">Send me a message ↗</a></section>
<footer><a class="signature" href="./">Mathan S</a><a class="download" href="${pdf}" download="Mathan-S-Resume.pdf">Download my resume</a><div>© &nbsp; 2026 &nbsp; | &nbsp; All Rights Reserved.</div></footer>`;
function light(route,title,content){save(route,title,header+'<main>'+content+'</main>'+(route==='contact'?contact.slice(contact.indexOf('<footer>')):contact),'book','book')}
const doodle=`<svg viewBox="0 0 68 76" class="sketch" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.1"><path d="M28 30C17 24 16 12 20 10c4-2 11 13 13 19C28 20 25 5 32 4c6-1 5 17 4 22 5-13 10-18 14-15 4 4-5 14-11 19 9-7 14-6 17-3 4 7-5 10-16 10 7 2 13 10 8 14-4 3-11-7-12-12 1 9-3 14-7 12-7-2-2-12 1-15-9 6-21 8-22 1-2-7 11-8 20-7Z"/><path d="M34 35c-2 12-2 21 4 33m-4-10c-9-8-13-6-17-5 2 5 7 9 17 7 7-9 13-7 19-6-3 6-10 9-17 7"/><circle cx="34" cy="32" r="4"/></g></svg>`;
const pictures=`<div class="pictures"><figure><div class="photo portrait"><img src="assets/portrait.jpg" alt="Mathan S wearing glasses"></div><figcaption>Behind the Code</figcaption></figure><figure><div class="photo hills" role="img" aria-label="An illustration of the hills of Tamil Nadu"></div><figcaption>Tamil Nadu</figcaption></figure><figure><div class="photo desk" role="img" aria-label="An illustration of a laptop and study notes"></div><figcaption>Learning by Building</figcaption></figure></div>`;
const intro=`<h1 class="headline">A little about <em>how I think</em>, and <em>what <span class="bring">I bring</span></em> to the products I build.</h1>
<section class="story" aria-label="A page from my notebook">
<div class="sky"></div>
<div class="paper">
 <div class="dateline"><time id="clock"></time><time id="today"></time></div>
 <div class="identity">${doodle}<div><span>Mathan S</span><span>Full Stack Developer</span></div><a href="contact/">Let’s Connect!</a></div>
 <p class="hand">Hi, I’m Mathan, a computer science student at Bannari Amman Institute of Technology. I build web and mobile apps, work on AI tools and practice cybersecurity. I like figuring out what happens behind the screen, from the moment a waiter edits an order to the moment the chef sees it.</p>
 ${pictures}
</div>
<div class="grass"></div><a href="contact/" class="follow">Let’s Connect! <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.7"><path d="m2 9 20-7-7 20-4-9Z M11 13 22 2"/></svg></a>
</section>`;
const galleryOrder=[3,0,1,2,4,5].map(i=>projects[i]);
const categories=['Full Stack · Web & Android','VS Code Extension','Local AI Assistant','AI & NLP','Inventory Management','Systems Research'];
const sample=p=>`<div class="art view${p.i}">${p.i===3?'<div class="art-title">Find your skills.<br>Check the fit.</div><small>AI-assisted résumé analysis</small>':''}<div class="laptop"><div>${product(p)}</div></div></div>`;
const cards=(ps)=>'<div class="cards">'+ps.map(p=>`<a class="card" href="works/${p.id}/">${sample(p)}<div class="words"><small>Illustrative interface · sample data</small><h3>${p.title}</h3><p>${p.brief}</p></div><div class="cardfoot"><span class="label">${categories[p.i]}</span><span class="go" aria-hidden="true">→</span></div></a>`).join('')+'</div>';
const works=`<section class="works" id="work"><h2>Selected Work</h2><div class="note"><strong>About these projects</strong><p>These projects range from a working voice assistant to a restaurant platform still in development. Open each case study to see my role, design choices and progress.</p></div>${cards(galleryOrder.slice(0,4))}<div class="buttons">${anchor(gh+'?tab=repositories','GitHub Projects','action')}${anchor('works/','Explore All Projects','action')}</div></section>`;
light('','Full Stack Developer & Cybersecurity Enthusiast',intro+works);
light('works','All Projects','<section class="works archive"><h1>All Projects</h1><p class="desc">Web apps, security tools, AI experiments and Linux projects I’ve worked on.</p>'+cards(galleryOrder)+'</section>');
const about=`<section id="moreaboutme" class="bio"><figure><img src="assets/portrait.jpg" alt="Mathan S"><figcaption><h1>Mathan S</h1><span>Full Stack Developer</span></figcaption></figure>
<p>I’m a computer science student from Tamil Nadu who enjoys building software and learning how to keep it safe. I work on web apps, mobile tools and local AI. <span>I’m also exploring security operations, reverse engineering and Linux systems security.</span></p></section>
<section class="inner"><h2>Experience &amp; Education</h2><section class="timeline"><article><div>Work Experience</div><div><h3>Development Lead</h3><strong>NexaWebWorks</strong><p>${team}</p></div></article>${education.map(([yr,k,school,d])=>'<article><div>'+yr+'</div><div><h3>'+k+'</h3><strong>'+school+'</strong><p>'+d+'</p></div></article>').join('')}</section>
<div class="buttons"><a href="${pdf}" download="Mathan-S-Resume.pdf" class="action">Download Resume</a>${anchor(linked,'LinkedIn','action')}</div>
<h2>Tools I frequently use</h2><div class="tiles">${skills.map(([k,d])=>'<div><h3>'+k+'</h3>'+d+'</div>').join('')}</div>
<h2>Beyond development</h2><div class="tiles practice">${practice.map(([n,d,url])=>anchor(url,'<h3>'+n+'</h3><p>'+d+'</p>')).join('')}</div><div class="buttons">${anchor('works/','Explore All Projects','action')}</div></section>`;
light('about','About Me',about);
galleryOrder.forEach((p,i)=>{
 const next=galleryOrder[(i+1)%galleryOrder.length];
 light('works/'+p.id,p.title,`<article class="case"><div class="caseintro"><h1>${p.title}</h1><p class="desc">${p.brief}</p><span class="label">${categories[p.i]}</span></div>
 ${sample(p)}<p class="illustration">Illustrative interface · ${p.status}</p><div class="copy"><h2>${p.subtitle}</h2><p>${p.lead}</p><h3>My role</h3><p>${p.contribution}</p><h3>${p.caption}</h3><div class="steps">${p.steps.map(([n,t,d])=>'<div><span>'+n+'</span><h4>'+t+'</h4><p>'+d+'</p></div>').join('')}</div><h3>Technology</h3><p>${p.tools.join(' · ')}</p><h3>Progress</h3><p>${p.progress}</p><div class="buttons">${repo(p)}</div></div><div class="next">${anchor('./','Back to Home')}${anchor('works/'+next.id+'/',next.title+' →')}</div></article>`)
});


const contactTopics=['Web development','Mobile app','AI tools','Cybersecurity','Internship','Something else'];
light('contact','Contact',`<section class="contact-page"><div class="contact-intro"><span class="contact-kicker"><i></i> Contact</span><h1>Building something ambitious? <em>Let’s talk.</em></h1><p class="contact-lead">I’m open to web and mobile projects, AI prototypes and internships in software development or cybersecurity.</p><div class="contact-mail"><a href="mailto:${email}">${email}</a><button type="button" id="copy-email">Copy email</button><span id="copy-status" role="status"></span></div><dl class="contact-details"><div><dt>Open to</dt><dd>Internships and freelance work</dd></div><div><dt>Phone</dt><dd>${anchor('tel:+916380736070',mobile)}</dd></div><div><dt>Based in</dt><dd>Tamil Nadu, India (IST)</dd></div><div><dt>Elsewhere</dt><dd>${anchor(gh,'GitHub ↗')} ${anchor(linked,'LinkedIn ↗')} ${anchor(leet,'LeetCode ↗')}</dd></div></dl><p class="contact-note">Tell me about your idea, your team, or the problem you’re trying to solve. Project enquiries and internship opportunities are welcome.</p></div><form class="contact-form" id="contact-form"><h2>Send a message</h2><p>Name, email and a few lines are enough.</p><fieldset><legend>What’s it about? <small>Optional</small></legend>${contactTopics.map(t=>'<label><input type="radio" name="topic" value="'+t+'"><span>'+t+'</span></label>').join('')}</fieldset><div class="contact-fields"><label>Name<input name="name" placeholder="Your name" autocomplete="name" maxlength="80" required></label><label>Email<input type="email" name="email" placeholder="you@company.com" autocomplete="email" required></label></div><label>Message<textarea name="message" rows="6" maxlength="1200" placeholder="What are you working on?" required></textarea></label><div class="contact-submit"><small>Review and send in your email app.</small><button type="submit">Send message ↗</button></div><pre id="draft" hidden></pre></form></section>`);
