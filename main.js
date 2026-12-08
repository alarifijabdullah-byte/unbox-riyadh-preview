document.documentElement.classList.add('js');
const $=s=>document.querySelector(s),rm=matchMedia('(prefers-reduced-motion: reduce)');
let lang=new URLSearchParams(location.search).get('lang')==='en'?'en':'ar',selected=0;
function twoLines(key){$('#'+key).replaceChildren(...DATA[lang][key].map(text=>{let x=document.createElement('span');x.textContent=text;return x}))}
function select(i,focus=false){
 selected=i;const a=DATA[lang].spaces[i],img=$('#spaceImage');
 document.querySelectorAll('.space-button').forEach((b,j)=>{b.classList.toggle('active',i===j);b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1;if(i===j&&focus)b.focus()});
 $('.space-description').textContent=a[1];$('.features').textContent=a[2];$('#spaceCaption').textContent=a[0];$('.photo-count').textContent=String(i+1).padStart(2,'0')+' / 04';
 $('#spacePanel').setAttribute('aria-labelledby','tab-'+i);img.src='assets/'+a[3]+'.webp';img.alt=a[0]+' — '+DATA[lang].imageNote;
 if(!rm.matches)img.animate([{opacity:.35,transform:'scale(1.035)'},{opacity:1,transform:'scale(1)'}],{duration:600,easing:'cubic-bezier(.2,.7,.2,1)'});
}
function closeMenu(){$('nav').classList.remove('open');$('.menu').setAttribute('aria-expanded','false')}
function render(){
 const d=DATA[lang];document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.title='UNBOX | '+(lang==='ar'?'الرياض':'Riyadh');
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=d[e.dataset.t]);
 $('#lang').textContent=d.lang;$('#lang').setAttribute('aria-label',lang==='ar'?'Switch to English':'التبديل للعربية');
 $('nav').innerHTML=d.nav.map((s,i)=>'<a href="#'+['spaces','inside','visit'][i]+'">'+s+'</a>').join('');
 ['headline','spaceTitle','detailTitle','visitTitle'].forEach(twoLines);
 $('#spaceButtons').innerHTML=d.spaces.map((a,i)=>'<button class="space-button" id="tab-'+i+'" type="button" role="tab" aria-controls="spacePanel"><span class="number">0'+(i+1)+'</span><b>'+a[0]+'</b><span class="arrow" aria-hidden="true">↖</span></button>').join('');
 document.querySelectorAll('.space-button').forEach((b,i)=>{b.onclick=()=>select(i);b.onkeydown=e=>{let j;if(['ArrowDown','ArrowRight'].includes(e.key))j=(selected+1)%4;if(['ArrowUp','ArrowLeft'].includes(e.key))j=(selected+3)%4;if(e.key==='Home')j=0;if(e.key==='End')j=3;if(j!==undefined){e.preventDefault();select(j,true)}}});
 $('.amenities').innerHTML=d.amenities.map((s,i)=>'<div class="amenity"><span>0'+(i+1)+'</span>'+s+'</div>').join('');
 $('#questions').innerHTML=d.faqs.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('');
 $('.phone').href=DATA.contact.tel;$('.phone').textContent=DATA.contact.phone;$('.call').href=DATA.contact.tel;$('.maps').href=DATA.contact.maps;select(selected);closeMenu()
}
$('#lang').onclick=()=>{lang=lang==='ar'?'en':'ar';let u=new URL(location);u.searchParams.set('lang',lang);try{history.replaceState({},'',u)}catch{}render()};
$('.menu').onclick=()=>{$('.menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))};
$('nav').onclick=closeMenu;document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');observer.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(e=>observer.observe(e));let pending=false;
function scrollPaint(){let max=document.documentElement.scrollHeight-innerHeight;$('.progress').style.width=(max>0?scrollY/max*100:0)+'%';if(!rm.matches){let y=Math.min(innerHeight,Math.max(-innerHeight,$('.hero-shot').getBoundingClientRect().top));$('.hero-shot>img').style.transform='translateY('+y*.05+'px)'}pending=false}
addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(scrollPaint)}},{passive:true});render();scrollPaint()
