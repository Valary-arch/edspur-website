
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
const words=['LEARNING.','LEADERSHIP.','CAPABILITY.','PERFORMANCE.','IMPACT.'];
const rotator=document.querySelector('[data-rotator]');
if(rotator&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){let i=0;setInterval(()=>{i=(i+1)%words.length;rotator.classList.remove('swap');void rotator.offsetWidth;rotator.textContent=words[i];rotator.classList.add('swap');},2300);}
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.querySelectorAll('[data-contact-form]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const name=data.get('name'),email=data.get('email'),org=data.get('organisation')||'Not provided',interest=data.get('interest')||'General enquiry',message=data.get('message');const body=`Hello EdSpur,%0A%0AName: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0AOrganisation: ${encodeURIComponent(org)}%0AArea of interest: ${encodeURIComponent(interest)}%0A%0AMessage:%0A${encodeURIComponent(message)}`;window.open(`https://wa.me/254726068476?text=${body}`,'_blank','noopener');}));
