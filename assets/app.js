const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const m=$('#menu'),nav=$('nav');m.onclick=()=>m.setAttribute('aria-expanded',nav.classList.toggle('open'));
if('IntersectionObserver'in window){document.documentElement.classList.add('js');const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&(e.target.classList.add('in'),o.unobserve(e.target))),{threshold:0});$$('.rv').forEach(e=>o.observe(e))}
$$('.save').forEach(b=>b.onclick=()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true'));
if($('#count')){const p=new URLSearchParams(location.search),q=(p.get('q')||'').trim().toLowerCase(),l=p.get('loc')||'';$('[name=q]').value=q;$('[name=loc]').value=l;let n=0;$$('.job').forEach(j=>{const ok=j.textContent.toLowerCase().includes(q)&&(!l||j.dataset.loc===l);j.hidden=!ok;n+=ok});$('#count').textContent=n+' roles shown';$('#none').hidden=n>0}
$$('.waform').forEach(f=>f.onsubmit=e=>{e.preventDefault();const t=[f.dataset.kind,...[...new FormData(f)].map(([k,v])=>k+': '+v)].join('\n');location.href='https://wa.me/919987943738?text='+encodeURIComponent(t)});
const d=$('#apply'),f=d.querySelector('form'),cv=f.attachment;
$$('.apply').forEach(b=>b.onclick=()=>{const r=b.dataset.role;f.Position.value=r;f._subject.value='Job application: '+r;$('#role').textContent=r;d.showModal()});
d.querySelector('.x').onclick=()=>d.close();
cv.onchange=()=>{const x=cv.files[0];cv.setCustomValidity(x&&(x.size>5*1048576||!/\.(pdf|docx?)$/i.test(x.name))?'Choose a PDF or Word file up to 5 MB.':'');cv.reportValidity()};
