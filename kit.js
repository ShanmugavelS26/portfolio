const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const put=(s,h)=>{const e=$(s);if(e)e.innerHTML=h;return e};
const li=a=>a.map(x=>`<li>${x}</li>`).join('');
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
/* run once when an element comes into view */
const seen=(els,fn,o=.25)=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);fn(e.target)}}),{threshold:o});els.forEach(e=>io.observe(e))};
/* frame loop that pauses when its element is off screen */
const loop=(el,fn)=>{let on=0,id,last;const f=n=>{const dt=Math.min(.05,(n-(last||n))/1000);last=n;fn(dt,n/1000);if(on)id=requestAnimationFrame(f)};
 if(calm){fn(0,2);return}
 new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v&&!on){on=1;last=0;id=requestAnimationFrame(f)}else if(!v){on=0;cancelAnimationFrame(id)}}).observe(el)};
const count=(el,to,dec=0,suf='')=>{if(calm){el.textContent=to.toFixed(dec)+suf;return}const s=performance.now();const f=n=>{const p=clamp((n-s)/1300);el.textContent=(to*(1-(1-p)**4)).toFixed(dec)+suf;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
/* project details window */
const dlg=document.createElement('dialog');document.body.append(dlg);
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-x]'))dlg.close()});
const CL={ITC:'ITC Limited',IITM:'IIT Madras',GUVI:'GUVI',NTTF:'NTTF'};
function openP(i){const n=D.projects.length;i=(i+n)%n;const p=D.projects[i],x=p.x,sec=(h,b)=>b?`<h4>${h}</h4>${b}`:'',many=v=>Array.isArray(v)?`<ul>${li(v)}</ul>`:v?`<p>${v}</p>`:'';
dlg.innerHTML=`<div class="pd"><button class="px" data-x aria-label="Close project details">×</button><h3 id="pdt">${x.name}</h3><b>${p.k}</b><dl><div><dt>Category</dt><dd>${x.cat}</dd></div><div><dt>${p.g==='ITC'?'Client':'Project for'}</dt><dd>${CL[p.g]}</dd></div>${x.date?`<div><dt>Project date</dt><dd>${x.date}</dd></div>`:''}</dl>${sec('Target',many(x.aim))}${sec('Project',many(x.work))}${sec('Outcome',many(x.out))}${sec('Technologies used',`<ul class="tg">${li(x.full)}</ul>`)}<div class="copyrow">${p.url?`<a class="btn" href="${p.url}" target="_blank" rel="noopener">View on GitHub</a>`:''}<button class="btn alt" data-pd="${i-1}">Previous</button><button class="btn alt" data-pd="${i+1}">Next</button></div></div>`;
dlg.setAttribute('aria-labelledby','pdt');if(!dlg.open)dlg.showModal();dlg.scrollTop=0;self.onProject&&onProject(i)}
dlg.addEventListener('click',e=>{const b=e.target.closest('[data-pd]');if(b){const d=b.textContent;openP(+b.dataset.pd);[...dlg.querySelectorAll('[data-pd]')].find(q=>q.textContent===d).focus({preventScroll:true})}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b)openP(+b.dataset.p);
 const s=e.target.closest('[data-hire]');if(s){const f=$('#f-type');if(f)f.value=s.dataset.hire;$('#contact').scrollIntoView();}
 const c=e.target.closest('[data-copy]');if(c){const o=c.textContent;navigator.clipboard.writeText(c.dataset.copy).then(()=>c.textContent='Copied',()=>c.textContent='Select and copy it').finally(()=>setTimeout(()=>c.textContent=o,1600))}});
/* contact details + enquiry form */
const links=()=>`<a href="mailto:${D.email}">${D.email}</a><a href="tel:${D.phone.replace(' ','')}">${D.phone}</a><a href="${D.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a href="${D.github}" target="_blank" rel="noopener">GitHub</a><a href="${D.iitm}" target="_blank" rel="noopener">IIT Madras profile</a>`;
function form(s){const e=put(s,`<form class="f"><label>Your name<input id="f-name" autocomplete="name" required></label><label>I need<select id="f-type"><option>Full-time hire</option>${D.services.map(x=>`<option>${x.t}</option>`).join('')}<option>Something else</option></select></label><label class="full">Your message<textarea id="f-msg" required></textarea></label><div class="copyrow full"><button class="btn">Write the email</button><button type="button" class="btn alt" data-copy="${D.email}">Copy my address</button></div><p class="note full" role="status"></p></form>`);
 const F=$('form',e),ids=['f-name','f-type','f-msg'];
 try{const d=JSON.parse(localStorage.portfolioDraft||'{}');ids.forEach(i=>{if(d[i])$('#'+i).value=d[i]})}catch(_){}
 F.addEventListener('input',()=>{try{localStorage.portfolioDraft=JSON.stringify(Object.fromEntries(ids.map(i=>[i,$('#'+i).value])))}catch(_){}});
 F.addEventListener('submit',ev=>{ev.preventDefault();const v=ids.map(i=>$('#'+i).value);const a=document.createElement('a');a.href=`mailto:${D.email}?subject=${encodeURIComponent(v[1]+' enquiry from '+v[0])}&body=${encodeURIComponent(v[2]+'\n\n'+v[0])}`;a.target='_blank';a.click();$('.note',e).textContent='Your email app should open with this message. If it does not, copy the address and paste your message there.'})}
