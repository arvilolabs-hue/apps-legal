const h=document.documentElement;h.classList.add('js');const q=new URLSearchParams(location.search).get('lang');
function p(l){h.lang=l;document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===l))}
p(q==='es'||q==='en'?q:(navigator.language||'en').startsWith('es')?'es':'en');document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>p(b.dataset.v))