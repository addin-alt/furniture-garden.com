
"use strict";
const $ = (s,el=document)=>el.querySelector(s), $$ = (s,el=document)=>[...el.querySelectorAll(s)];
const S=STORE,P=PRODUCTS, img='assets/images/', $main=$('#main'), dialog=$('#modal');
const byId=id=>P.find(p=>p.id===id), ids=list=>list.map(byId).filter(Boolean);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])), enc=encodeURIComponent;
function read(k,alt){try{return JSON.parse(localStorage.getItem('fg1-'+k))??alt}catch{return alt}}
function write(k,v){try{localStorage.setItem('fg1-'+k,JSON.stringify(v))}catch{toast(t('Private browsing may limit saving.','এই ব্রাউজারে সেভ করা নাও যেতে পারে।'))}}
let bn=read('bn',false), saved=read('saved',[]).filter(byId), recent=read('recent',[]).filter(byId);
let cart=read('cart',{}), reviews=read('reviews',{}), nameTag=read('profile',''), historyList=read('drafts',[]);
for(const id of Object.keys(cart)) if(!byId(id)||byId(id).status==='sold'||!Number.isInteger(cart[id])||cart[id]<1)delete cart[id];
const t=(a,b)=>bn?b:a, title=p=>t(p.name,p.bn), addr=()=>t(S.address,S.addressBn), hours=()=>t(S.hours,S.hoursBn);
const no=n=>n.toLocaleString(bn?'bn-BD':'en-IN'), money=n=>'৳'+no(n);
const discount=p=>p.offer>0&&p.offer<p.price&&(!S.offerEnds||Date.now()<Date.parse(S.offerEnds));
const price=p=>discount(p)?p.offer:p.price;
const total=()=>Object.entries(cart).reduce((n,[id,q])=>n+price(byId(id))*q,0), count=()=>Object.values(cart).reduce((a,b)=>a+b,0);
const phone='tel:+88'+S.phone.replace(/\D/g,''), wa=(s='')=>'https://wa.me/'+S.whatsapp+(s?'?text='+enc(s):'');
const map='https://www.google.com/maps/search/?api=1&query='+enc(S.mapQuery);
const external='target="_blank" rel="noopener noreferrer"';
let slide=0,tab='best',qty=1,toastTime,previousFocus;
const paths={
 pin:'M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 phone:'M5 3h3l2 5-2.5 2.5a16 16 0 0 0 6 6L16 14l5 2v3a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z',
 search:'M17.8 10.3a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM15.8 15.8 21.5 21.5',
 user:'M16 7.5a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4.5 21v-1a7.5 6 0 0 1 15 0v1',
 heart:'M20.6 5.4a5.3 5.3 0 0 0-7.6 0l-1 1-1-1a5.4 5.4 0 0 0-7.6 7.7L12 21l8.6-7.9a5.4 5.4 0 0 0 0-7.7Z',
 bag:'M4 7h16l1 14H3L4 7ZM8.5 9V6a3.5 3.5 0 0 1 7 0v3',
 down:'m6 9 6 6 6-6',right:'M4 12h16m-6-6 6 6-6 6',left:'M20 12H4m6-6-6 6 6 6',
 cross:'M5 5l14 14M19 5 5 19',plus:'M12 5v14M5 12h14',minus:'M5 12h14',
 tag:'M3 3h9l9 9-9 9-9-9ZM9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z',
 book:'M12 6c-3-2-7-2-10-2v15c3 0 7 0 10 2 3-2 7-2 10-2V4c-3 0-7 0-10 2Zm0 0v15',
 menu:'M3 6h18M3 12h18M3 18h18',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 chat:'M4 17a9.5 9.5 0 1 1 3 3l-5 1 2-4ZM8 8q1 6 8 8',
 mail:'M2 5h20v14H2zM2 6l10 7L22 6',go:'M5 19 19 5M6 5h13v13',check:'m4 12 5 5L20 6',
 zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6M7 10h6m-3-3v6',
 truck:'M2 17V5h13v12H8m7-9h4l3 5v4h-2M8 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm12 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
 trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
 download:'M12 3v12l-5-5m5 5 5-5M4 16v5h16v-5', box:'m3 7 9-5 9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5m-9 5v10M7.5 4.5l9 5',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2q-9 10 0 20 9-10 0-20Z'
};
const icon=(id,n=21)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[id]}"/></svg>`;
const ib=(action,symbol,label,cls='',n=22)=>`<button type="button" class="ib ${cls}" data-do="${action}" aria-label="${esc(label)}" title="${esc(label)}">${icon(symbol,n)}</button>`;
const rooms=['living','bedroom','dining','office','storage'];
const cats=['sofas','beds','dining-sets','chairs','wardrobes','desks','tables','cabinets','shelves','vanities'];
const labels={ideas:['Room Ideas','ঘর সাজানোর ভাবনা'],living:['Living Room','বসার ঘর'],bedroom:['Bedroom','শোবার ঘর'],dining:['Dining','খাবার ঘর'],office:['Office','অফিস'],storage:['Storage','স্টোরেজ'],sofas:['Sofas','সোফা'],beds:['Beds','খাট'], 'dining-sets':['Dining Sets','ডাইনিং সেট'],chairs:['Chairs','চেয়ার'],wardrobes:['Wardrobes','আলমারি'],desks:['Desks','ডেস্ক'],tables:['Tables','টেবিল'],cabinets:['Cabinets','ক্যাবিনেট'],shelves:['Bookshelves','বইয়ের তাক'],vanities:['Dressing Tables','ড্রেসিং টেবিল'],all:['All Furniture','সব আসবাব'],best:['Best Sellers','বেস্ট সেলার'],arrivals:['New Arrivals','নতুন পণ্য'],popular:['Most Viewed','জনপ্রিয় পণ্য'],offers:['Offers','অফার'],saved:['Wishlist','পছন্দের তালিকা'],recent:['Recently Viewed','সম্প্রতি দেখা'],contact:['Visit Showroom','শোরুম'],catalogue:['E-Catalogue','ই-ক্যাটালগ'],service:['Delivery & Service','ডেলিভারি ও সেবা'],about:['About Us','আমাদের সম্পর্কে'],home:['Home','হোম'],profile:['My Account','আমার প্রোফাইল'],cart:['Shopping Cart','শপিং কার্ট'],search:['Search','খুঁজুন']};
const L=k=>labels[k]?t(...labels[k]):k;
const link=(k,cls='')=>`<a class="${cls}" href="#${k}">${L(k)}</a>`;
const brand=()=>`<a class="brand" href="#home"><img src="${img}logo.webp" alt="" width="56" height="56"><span>Furniture <i>Garden</i></span></a>`;
const pic=(p,load='lazy')=>`<img src="${img}${p.image}" loading="${load}" width="416" height="416" alt="${esc(title(p))}">`;
const prices=p=>`<span class="price">${money(price(p))} ${discount(p)?`<del>${money(p.price)}</del>`:''}</span>`;
const add=(p,cls='btn')=>`<button class="${cls}" ${p.status==='sold'?'disabled':''} data-do="add:${p.id}">${icon('bag',18)} ${p.status==='sold'?t('Sold out','স্টকে নেই'):t('Add to cart','কার্টে রাখুন')}</button>`;
const like=p=>ib('like:'+p.id,'heart',saved.includes(p.id)?t('Remove from wishlist','পছন্দ থেকে সরান'):t('Add to wishlist','পছন্দে রাখুন'),'like '+(saved.includes(p.id)?'on':''),20);
function toast(msg){const a=$('#toast');a.textContent=msg;a.classList.add('show');clearTimeout(toastTime);toastTime=setTimeout(()=>a.classList.remove('show'),2400)}
function selection(k){
 if(k==='storage')return P.filter(p=>['wardrobes','cabinets','shelves'].includes(p.category));
 if(rooms.includes(k))return P.filter(p=>p.room===k);
 if(cats.includes(k))return P.filter(p=>p.category===k);
 if(['best','arrivals','popular'].includes(k))return ids(S[k]);
 if(k==='offers')return P.filter(discount);
 if(k==='saved')return ids(saved);
 if(k==='recent')return ids(recent);
 return P.slice();
}
function search(q){return P.filter(p=>{let str=[p.name,p.bn,p.id,p.category,p.room,p.material,...labels[p.category],...labels[p.room]].join(' ').toLowerCase().replaceAll('-',' ');return q.toLowerCase().trim().replaceAll('-',' ').split(/\s+/).every(s=>str.includes(s))})}
const opening=()=>`<a href="#contact">${icon('pin',16)} ${t('Banasree, Dhaka','বনশ্রী, ঢাকা')}</a>`;
function header(){
 document.documentElement.lang=bn?'bn':'en';
 $('#header').innerHTML=`<div class="top"><div class="wrap flex">${opening()}<div class="flex"><a href="${phone}">${icon('phone',15)} ${S.phone}</a><a class="whats" href="${wa()}" ${external}>${icon('chat',16)} WhatsApp</a><button data-do="language">${icon('globe',15)}${t('বাংলা','English')}</button></div></div></div>
 <div class="bar wrap flex">${ib('menu','menu',t('Menu','মেনু'),'mobile')}${brand()}
 <form id="search" role="search"><input type="search" autocomplete="off" maxlength="90" placeholder="${t('Search furniture or code…','নাম বা কোড লিখুন…')}" aria-label="${L('search')}"><button aria-label="${L('search')}">${icon('search',21)}</button><div id="suggest" hidden></div></form>
 <div class="actions flex">${ib('profile','user',L('profile'),'profileBtn',24)}<a class="ib" href="#saved" title="${L('saved')}" aria-label="${L('saved')}">${icon('heart',24)}<b id="savedCount"></b></a><button class="ib" data-do="cart" aria-label="${L('cart')}">${icon('bag',24)}<b id="bagCount"></b></button></div></div>
 <nav><div class="wrap flex"><button data-do="menu" class="all">${icon('menu',19)} ${L('all')}</button>
 ${rooms.map(k=>`<div class="navitem"><button aria-expanded="false" data-do="drop:${k}">${L(k)} ${icon('down',14)}</button><div class="drop">${link(k)}${[...new Set(selection(k).map(p=>p.category))].map(c=>`<a href="#${k}?type=${c}">${L(c)}</a>`).join('')}</div></div>`).join('')}
 ${link('arrivals')}<a class="offerlink" href="#offers">${icon('tag',17)}${L('offers')}</a><a class="catlink" href="#catalogue">${icon('book',17)}${L('catalogue')}</a></div></nav>`;
 counts();
 $('#footer').innerHTML=`<div class="wrap foot"><div>${brand()}<p>${esc(addr())}</p><a class="under" ${external} href="${map}">${t('Open Google Maps','গুগল ম্যাপে দেখুন')} ${icon('go',16)}</a></div>
 <section><b>${t('Shop','কেনাকাটা')}</b>${['all','arrivals','offers','ideas','catalogue'].map(k=>link(k)).join('')}</section>
 <section><b>${t('Furniture Garden','ফার্নিচার গার্ডেন')}</b>${['about','contact','service','saved'].map(k=>link(k)).join('')}</section>
 <section><b>${t('Get in touch','যোগাযোগ')}</b><a href="${phone}">${S.phone}</a><a href="${wa()}" ${external}>WhatsApp</a><a href="mailto:${S.email}">${S.email}</a><a href="${S.facebook}" ${external}>Facebook ${icon('go',14)}</a></section></div>
 <div class="wrap end flex"><span>© ${new Date().getFullYear()} Furniture Garden</span><span>${notice()}</span></div>`;
}
function notice(){return S.demo?t('Demo catalogue. Images are AI-generated. Prices and availability are illustrative.','ডেমো ক্যাটালগ। ছবি এআই দিয়ে তৈরি। মূল্য ও স্টকের তথ্য নমুনা।'):''}
function counts(){$('#savedCount').textContent=saved.length?no(saved.length):'';$('#bagCount').textContent=no(count())}
const productLink=p=>'#item/'+p.id;
function mini(p){return `<a href="${productLink(p)}" class="mini">${pic(p)}<span>${esc(title(p))}${prices(p)}</span>${icon('right',16)}</a>`}
function card(p){return `<article class="card"><div class="photo"><a href="${productLink(p)}">${pic(p)}</a>${like(p)}
 ${discount(p)?`<span class="sale">−${no(Math.round((1-p.offer/p.price)*100))}%</span>`:''}
 ${ib('quick:'+p.id,'zoom',t('Quick view','এক নজরে'),'quick',19)}</div><div class="caption"><a href="${productLink(p)}">${esc(title(p))}${prices(p)}</a>${p.status!=='sold'?ib('add:'+p.id,'bag',t('Add to cart','কার্টে রাখুন'),'miniadd',20):t('Sold out','স্টকে নেই')}</div></article>`}
const grid=ps=>`<div class="grid">${ps.map(card).join('')}</div>`;
const crumbs=text=>`<div class="crumbs">${link('home')} <span>/</span> ${text}</div>`;
const empty=(label)=>`<div class="empty"><h2>${label}</h2><a class="btn" href="#all">${L('all')} ${icon('right')}</a></div>`;
const slides=[
 {key:'bedroom',id:'FG-02',en:'A softer place<br>to <em>land.</em>',bn:'দিন শেষে<br>একটু প্রশান্তি।',cta:['Shop Bedroom','শোবার ঘর দেখুন']},
 {key:'dining',id:'FG-03',en:'Gather <em>around</em><br>the table.',bn:'এক টেবিলে<br>সবাই মিলে।',cta:['Shop Dining','ডাইনিং দেখুন']},
 {key:'living',id:'FG-01',en:'Make room<br>for <em>comfort.</em>',bn:'বসার ঘরে<br>একটু স্বস্তি।',cta:['Shop Living','সোফা দেখুন']}
];
// Keep the same room visible if the first image format cannot load.
document.addEventListener('error',event=>{
 const image=event.target;
 if(image?.classList?.contains('scene') && image.src.endsWith('.webp')){
  image.src=image.src.replace(/\.webp$/,'.jpg');
 }
},true);
function hero(){
 const s=slides[slide],p=byId(s.id);
 $('#hero').innerHTML=`<img class="scene" src="${img}${s.key}.webp" width="2061" height="763" alt="${L(s.key)}" fetchpriority="high">
 <div class="wrap herowrap"><div class="herocopy"><div class="eyebrow">${t('The '+L(s.key)+' Collection',L(s.key)+' কালেকশন')}</div>
 <h1>${t(s.en,s.bn)}</h1><a class="btn ivory" href="#${s.key}">${t(...s.cta)} ${icon('right',19)}</a></div>
 <div class="slider">${ib('prev','left',t('Previous slide','আগের ছবি'),'round',18)}${ib('next','right',t('Next slide','পরের ছবি'),'round',18)}<span>0${slide+1}</span><div>${slides.map((x,i)=>`<button aria-label="${L(x.key)}" data-do="slide:${i}" aria-pressed="${slide===i}"></button>`).join('')}</div><span>03</span></div>
 ${p?`<button data-do="quick:${p.id}" class="look">${icon('plus',18)}${t('Shop the look','পণ্য দেখুন')}</button>`:''}</div>`;
}
function showTab(){
 $('#featured').innerHTML=`<div class="tabline"><h2>${t('Our Collection','আমাদের সংগ্রহ')}</h2><div class="tabs">${['best','arrivals','popular'].map(k=>`<button data-do="tab:${k}" aria-pressed="${tab===k}">${L(k)}</button>`).join('')}</div></div>${grid(selection(tab))}<div class="center pair"><a class="btn outline" href="#all">${t('View all furniture','সব আসবাব দেখুন')}${icon('right',17)}</a><a href="#ideas" class="btn">${L('ideas')} ${icon('go',16)}</a></div>`;
}
function home(){
 $main.innerHTML=`<section id="hero" aria-label="${t('Collections','কালেকশন')}"></section>
 <div class="wrap"><section class="categories"><div class="line flex"><h2>${t('Shop by Category','বিভাগ অনুযায়ী দেখুন')}</h2><div class="flex browse">${link('all','seeall')}${ib('catprev','left',t('Previous categories','আগের বিভাগ'),'round',18)}${ib('catnext','right',t('More categories','আরও বিভাগ'),'round',18)}</div></div>
 <div class="rail">${cats.filter(k=>selection(k).length).map((k,i)=>`<a href="#${k}"><div>${pic(selection(k)[0],'eager')}</div><span>${L(k)}</span></a>`).join('')}</div></section>
 <section id="featured"></section>
 <section class="story"><div><span class="eyebrow">Furniture Garden</span><h2>${t('Visit us in Banasree','বনশ্রীর শোরুমে আসুন')}</h2><p>${esc(addr())}</p><a href="#contact" class="btn ivory">${t('Find our showroom','শোরুমের ঠিকানা')}${icon('go',17)}</a></div></section>
 ${recent.length?`<section class="related"><h2>${L('recent')}</h2>${grid(ids(recent.slice(0,4)))}</section>`:''}</div>`;
 hero();showTab();
 let startX=0, startY=0;
 $('#hero').ontouchstart=e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY};
 $('#hero').ontouchend=e=>{let d=e.changedTouches[0].clientX-startX;const dy=e.changedTouches[0].clientY-startY;if(Math.abs(d)>75 && Math.abs(d)>1.6*Math.abs(dy))changeSlide(slide+(d<0?1:-1))};
}
function changeSlide(i){slide=(i+slides.length)%slides.length;hero()}


const route=()=>{let [key,query]=location.hash.slice(1).split('?');return [key||'home',new URLSearchParams(query)]};
function material(m){return t(m,({Teak:'সেগুন',Fabric:'কাপড়',Oak:'ওক',Walnut:'আখরোট',Glass:'কাচ',Mesh:'মেশ',Travertine:'ট্র্যাভারটিন'})[m]||m)}
function listing(k,args){
 const q=args.get('q')||'',source=k==='search'?search(q):selection(k);
 const heading=k==='search'?t('Results for ','অনুসন্ধান ')+`“${esc(q)}”`:L(k);
 const opts=(values,format,sel)=>values.map(v=>`<option value="${esc(v)}"${v===sel?' selected':''}>${format(v)}</option>`).join('');
 $main.innerHTML=`<div class="wrap page">${crumbs(heading)}<h1>${heading}</h1>
 ${k==='catalogue'?`<p>${notice()}</p><button data-do="print" class="btn">${icon('download',17)} ${t('Print / Save as PDF','প্রিন্ট / PDF সেভ করুন')}</button>`:''}
 ${k==='offers'&&S.offerEnds?'<p id="countdown"></p>':''}
 ${source.length?`<form id="filters">
 <select aria-label="${t('Category','বিভাগ')}" name="type"><option value="">${t('All categories','সব বিভাগ')}</option>${opts([...new Set(source.map(p=>p.category))],L,args.get('type'))}</select>
 <select aria-label="${t('Material','উপাদান')}" name="mat"><option value="">${t('All materials','সব উপকরণ')}</option>${opts([...new Set(source.map(p=>p.material))],material,args.get('mat'))}</select>
 <div class="range"><input name="min" aria-label="Minimum price" type="number" min="0" placeholder="${t('Min ৳','সর্বনিম্ন ৳')}"><span>–</span><input name="max" aria-label="Maximum price" type="number" min="0" placeholder="${t('Max ৳','সর্বোচ্চ ৳')}"></div>
 <button type="reset" class="under">${t('Reset','রিসেট')}</button>
 <select aria-label="${t('Sort','সাজান')}" name="sort"><option value="">${t('Featured','নির্বাচিত')}</option><option value="asc">${t('Price • Low to high','কম থেকে বেশি দাম')}</option><option value="desc">${t('Price • High to low','বেশি থেকে কম দাম')}</option><option value="az">${t('Name • A to Z','নাম অনুযায়ী')}</option></select></form>`:''}
 <div id="results" aria-live="polite"></div></div>`;
 let form=$('#filters'),page=1;
 function draw(){
 let a=source.slice();
 if(form){let f=new FormData(form);
 a=a.filter(p=>(!f.get('type')||p.category===f.get('type'))&&(!f.get('mat')||p.material===f.get('mat'))&&price(p)>=Number(f.get('min'))&&(!f.get('max')||price(p)<=Number(f.get('max'))));
 if(f.get('sort'))a.sort((x,y)=>f.get('sort')==='az'?title(x).localeCompare(title(y)):(f.get('sort')==='asc'?1:-1)*(price(x)-price(y)));
 }
 const per=k==='catalogue'?Math.max(1,P.length):12,pages=Math.ceil(a.length/per);
 $('#results').innerHTML=a.length?`<div class="small">${no(a.length)} ${t(a.length===1?'item':'items','টি পণ্য')}${S.demo&&k!=='catalogue'?t(' · Demo prices',' · নমুনা মূল্য'):''}</div>${grid(a.slice((page-1)*per,page*per))}${pages>1?`<div class="pager">${Array.from({length:pages},(_,i)=>`<button class="round ib" data-page="${i+1}" aria-pressed="${i+1===page}">${no(i+1)}</button>`).join('')}</div>`:''}`:empty(k==='saved'&&!source.length?t('Your wishlist is empty','পছন্দের তালিকা খালি'):t('No matching pieces','কোনো পণ্য পাওয়া যায়নি'));
 $$('[data-page]').forEach(b=>b.onclick=()=>{page=Number(b.dataset.page);draw();$('#results').scrollIntoView()});
 }
 if(form){form.oninput=()=>{page=1;draw()};form.onsubmit=e=>e.preventDefault();form.onreset=e=>{e.preventDefault();$$('input,select',form).forEach(f=>f.value='');page=1;draw()}}
 draw();
}
const stateLabel=p=>({available:t('In stock','স্টকে আছে'),custom:t('Made to order','অর্ডার অনুযায়ী তৈরি'),sold:t('Out of stock','স্টকে নেই')})[p.status];
const stepper=(q,id='detail')=>`<div class="step">${ib('less:'+id,'minus',t('Decrease','কমান'),'',15)}<output>${no(q)}</output>${ib('more:'+id,'plus',t('Increase','বাড়ান'),'',15)}</div>`;
function details(p){
 const related=P.filter(x=>x.id!==p.id&&(x.category===p.category||x.room===p.room)).sort((a,b)=>(b.category===p.category)-(a.category===p.category)).slice(0,4);
 const rv=reviews[p.id], scene=slides.find(s=>s.id===p.id);
 return `<div class="wrap page">${crumbs(`${link(p.category)} <span>/</span> ${esc(title(p))}`)}
 <section class="detail"><div><button class="bigphoto" data-do="zoom:${p.id}" aria-label="Zoom">${pic(p,'eager')}${icon('zoom')}</button>
 ${scene?`<div class="thumbs"><button data-do="picture:${p.image}">${pic(p)}</button><button data-do="picture:${scene.key}.webp"><img src="${img}${scene.key}.webp" alt="${L(scene.key)}"></button></div>`:''}
 <button data-do="plan:${p.id}" class="under plannerlink">${icon('grid',18)} ${t('Check the fit in your room','ঘরে কতটা জায়গা লাগবে দেখুন')}</button></div>
 <div class="info"><div class="eyebrow">${p.id} &nbsp; / &nbsp; ${L(p.room)}</div><h1>${esc(title(p))}</h1>${prices(p)}<div class="stock">${stateLabel(p)}</div>
 <p>${esc(t(p.description,p.descriptionBn))}</p>
 <dl><dt>${t('Material','উপকরণ')}</dt><dd>${material(p.material)}</dd><dt>${t('W × D × H','প্রস্থ × গভীরতা × উচ্চতা')}</dt><dd>${p.size} ${t('cm','সেমি')}</dd></dl>
 <div class="buy">${stepper(qty)}${add(p,'btn detailadd')}${like(p)}</div>
 <a class="outline btn wide" href="${wa(t('Hello, can you confirm the price and availability of ','দাম ও স্টকের তথ্য জানতে চাই ')+p.name+' ('+p.id+')?')}" ${external}>${icon('chat',19)} ${t('Ask on WhatsApp','WhatsApp-এ জিজ্ঞেস করুন')}</a><small>${notice()}</small>
 <details><summary>${t('Delivery, returns & warranty','ডেলিভারি, ফেরত ও ওয়ারেন্টি')}</summary><p>${serviceText()}</p>${link('service','under')}</details>
 <details><summary>${t('Reviews','রিভিউ')} ${rv?'(1)':'(0)'}</summary>
 <p>${t('Your review stays in this browser.','আপনার রিভিউ কেবল এই ব্রাউজারে থাকবে।')}</p>
 ${rv?`<p>${'★'.repeat(Math.max(1,Math.min(5,Number(rv.stars))))} ${esc(rv.text)}</p><button data-do="removeReview:${p.id}" class="under">${t('Delete review','রিভিউ মুছুন')}</button>`:`<form id="review"><select name="stars" aria-label="Rating">${[5,4,3,2,1].map(n=>`<option value="${n}">${'★'.repeat(n)}</option>`).join('')}</select><textarea required name="text" maxlength="480" placeholder="${t('Your review','রিভিউ লিখুন')}"></textarea><button class="btn">${t('Save review','রিভিউ রাখুন')}</button></form>`}</details></div></section>
 <div class="related"><h2>${t('You may also like','এগুলোও দেখতে পারেন')}</h2>${grid(related)}</div></div>`
}
const serviceText=()=>t('Call the showroom with your product code and area. Ask about delivery time, assembly charges, warranty coverage and return conditions before you confirm.','পণ্যের কোড ও এলাকার নাম দিয়ে শোরুমে ফোন করুন। অর্ডারের আগে ডেলিভারি সময়, সেটআপ খরচ, ওয়ারেন্টি ও ফেরতের শর্ত জেনে নিন।');
function contact(){
 return `<div class="wrap page">${crumbs(L('contact'))}<section class="contact"><div><div class="eyebrow">Furniture Garden</div><h1>${t('Banasree showroom','বনশ্রী শোরুম')}</h1><p>${esc(addr())}</p>
 <div class="contactlist"><span>${icon('clock')} ${hours()} ${t('(Facebook listing)','(ফেসবুক অনুযায়ী)')}</span><a href="${phone}">${icon('phone')}${S.phone}</a>
 <a ${external} href="${wa()}">${icon('chat')}WhatsApp +${S.whatsapp}</a><a href="mailto:${S.email}">${icon('mail')}${S.email}</a><a href="${S.facebook}" ${external}>${icon('go')} Facebook</a></div>
 <a ${external} href="${map}" class="btn">${t('Open Google Maps','গুগল ম্যাপে দেখুন')}${icon('go',18)}</a></div>
 <div><iframe title="Banasree, Dhaka" src="https://www.google.com/maps?q=${enc(S.mapQuery)}&amp;z=16&amp;output=embed" referrerpolicy="no-referrer-when-downgrade" loading="lazy" allowfullscreen></iframe><small>${t('Map based on the address. Please call to confirm the entrance before visiting.','ঠিকানা দিয়ে ম্যাপ দেখানো হয়েছে। আসার আগে ফোন করে অবস্থানটি নিশ্চিত করুন।')}</small></div></section></div>`
}
function pageText(k){
 const a=k==='about';
 return `<section class="wrap page">${crumbs(L(k))}<div class="textpage"><h1>${L(k)}</h1>
 ${a?`<img src="${img}dining.webp" alt="${L('dining')}"><p>${t('Furniture Garden is a furniture showroom in Banasree, Rampura, Dhaka. Explore simple silhouettes, warm wood and quiet colours for living rooms, bedrooms, dining spaces and home offices.','ফার্নিচার গার্ডেন ঢাকার রামপুরার বনশ্রীতে একটি আসবাবের শোরুম। বসার ঘর, শোবার ঘর, খাবার ঘর আর অফিসের জন্য দেখুন হালকা রং ও কাঠের সহজ নকশার আসবাব।')}</p>`:
 `<p>${serviceText()}</p><h3>${t('Before you order','অর্ডারের আগে')}</h3><p>${t('Check the item size against your door, staircase and lift. Ask for a final quotation including transport, fitting and any advance payment.','ঘরের দরজা, সিঁড়ি ও লিফটের মাপ মিলিয়ে নিন। পরিবহন, সেটআপ ও অগ্রিমসহ মোট খরচ জেনে নিন।')}</p><h3>${t('Service & returns','সেবা ও ফেরত')}</h3><p>${t('For service, contact the showroom with your purchase receipt, product code and a description of the issue. Confirm eligibility before arranging a return.','সেবার জন্য ক্রয়ের রসিদ, পণ্য কোড ও সমস্যার বিবরণ দিয়ে শোরুমে যোগাযোগ করুন। ফেরত দেওয়ার আগে প্রযোজ্য শর্ত নিশ্চিত করুন।')}</p>`}
 <p>${notice()}</p><a class="btn" href="#contact">${L('contact')}${icon('right')}</a></div></section>`;
}

function roomIdeas(){
 const sets=[
  ['bedroom',['FG-02','FG-16','FG-05'],['Pair woven cane with a low bedside table and a slim wardrobe.','বেতের খাটের পাশে নিচু টেবিল আর আলমারি সাজিয়ে দেখুন।']],
  ['dining',['FG-03','FG-23','FG-27'],['Keep serving pieces within reach of the round table.','গোল টেবিলের পাশে রাখুন পরিবেশনের পাত্র আর গ্লাস।']],
  ['living',['FG-01','FG-07','FG-04'],['Balance the deep olive sofa with cream upholstery and a low oval table.','জলপাই রঙের সোফার সঙ্গে রাখুন ক্রিম চেয়ার আর নিচু সেন্টার টেবিল।']]
 ];
 return `<div class="wrap page">${crumbs(L('ideas'))}<h1>${L('ideas')}</h1><small>${notice()}</small>${sets.map(([key,list,caption])=>{
 const group=ids(list);
 return `<section class="inspiration"><img src="${img}${key}.webp" alt="${L(key)}"><div><h2>${L(key)}</h2><p>${t(...caption)}</p>${group.map(mini).join('')}<a class="under" href="#${key}">${t('Browse collection','সব পণ্য দেখুন')} ${icon('right',17)}</a></div></section>`
 }).join('')}</div>`
}

function render(reset=true){
 close();closeNav();const [k,args]=route();let p=k.startsWith('item/')?byId(k.slice(5)):null;
 let name=p?title(p):L(k);document.title=(k==='home'?'':name+' · ')+S.name+' — Banasree, Dhaka';
 $('#search input').value=k==='search'?args.get('q')||'':'';
 if(p){recent=[p.id,...recent.filter(x=>x!==p.id)].slice(0,16);write('recent',recent);qty=1;$main.innerHTML=details(p)}
 else if(k==='ideas')$main.innerHTML=roomIdeas();
 else if(k==='contact')$main.innerHTML=contact();
 else if(['about','service'].includes(k))$main.innerHTML=pageText(k);
 else if([...cats,...rooms,'all','search','saved','best','popular','arrivals','offers','recent','catalogue'].includes(k))listing(k,args);
 else { if(reset) slide=0; home(); }
 if(reset)window.scrollTo(0,0);
}
function show(heading,html,cls='drawer'){
 if(!dialog.open)previousFocus=document.activeElement;
 dialog.className=cls;
 dialog.innerHTML=`<div class="modhead flex"><h2 id="dialogtitle">${esc(heading)}</h2>${ib('close','cross',t('Close','বন্ধ করুন'))}</div><div class="modbody">${html}</div>`;
 if(!dialog.open)dialog.showModal();
 document.body.classList.add('locked');dialog.scrollTop=0;
}
function close(){if(dialog.open){dialog.close();document.body.classList.remove('locked');previousFocus?.focus?.({preventScroll:true})}}
dialog.oncancel=e=>{e.preventDefault();close()};
function menu(){
 show(L('all'),`<div class="drawerMenu">${link('all')}${rooms.map(k=>`<details><summary>${L(k)}</summary>${link(k)}${[...new Set(selection(k).map(x=>x.category))].map(c=>`<a href="#${k}?type=${c}">${L(c)}</a>`).join('')}</details>`).join('')}${['arrivals','offers','ideas','catalogue','service','contact'].map(k=>link(k)).join('')}<button data-do="profile">${L('profile')}</button></div>`,'drawer fromleft')
}
function showProfile(){
 show(L('profile'),`<h3>${nameTag?esc(nameTag):t('Guest profile','অতিথি প্রোফাইল')}</h3>
 <p>${t('This profile, saved items and enquiry drafts stay in this browser.','এই প্রোফাইল, পছন্দের পণ্য ও খসড়া শুধু এই ব্রাউজারে থাকবে।')}</p>
 <form id="profile"><label>${t('Display name','নাম')}<input name="user" maxlength="45" required value="${esc(nameTag)}"></label><button class="btn">${t('Save profile','প্রোফাইল রাখুন')}</button></form>
 <div class="drawerMenu">${link('saved')}${link('recent')}</div>
 <h3>${t('Enquiry drafts','খসড়া')}</h3>${historyList.length?historyList.map(d=>`<details><summary>${esc(d.date)}</summary><p style="white-space:pre-wrap">${esc(d.summary)}</p></details>`).join(''):`<p>${t('No drafts yet.','এখনও খসড়া নেই।')}</p>`}
 <button class="under" data-do="erase">${t('Clear local data','ব্রাউজার থেকে সব তথ্য মুছুন')}</button>`)
}
function showCart(){
 show(`${L('cart')} (${no(count())})`,count()?`<div class="baglist">${Object.entries(cart).map(([id,q])=>{
 const p=byId(id);return `<div class="bagrow"><a href="${productLink(p)}">${pic(p)}</a><div><a href="${productLink(p)}">${esc(title(p))}</a>${prices(p)}${stepper(q,id)}</div>${ib('remove:'+id,'trash',t('Remove','মুছুন'),'',17)}</div>`}).join('')}</div>
 <div class="sum flex"><b>${t('Subtotal','মোট')}</b><b>${money(total())}</b></div><p>${t('Confirm final prices and delivery charges with the showroom.','শোরুম থেকে চূড়ান্ত দাম ও ডেলিভারি খরচ জেনে নিন।')}</p>
 <button class="btn wide" data-do="checkout">${t('Review enquiry','তালিকা যাচাই করুন')} ${icon('right',18)}</button>
 <button class="under center" data-do="close">${t('Continue shopping','আরও পণ্য দেখুন')}</button>`:empty(t('Your cart is empty','কার্ট খালি')))
}
function basketText(){
 return [t('Hello Furniture Garden, please confirm availability and final prices for:','ফার্নিচার গার্ডেন, পণ্যগুলোর স্টক ও দাম জানতে চাই।'),...Object.entries(cart).map(([id,q])=>`${id} ${title(byId(id))} × ${q} — ${money(price(byId(id))*q)}`),t('Estimated subtotal ','আনুমানিক মোট ')+money(total()),notice()].filter(Boolean).join('\n')
}
function checkout(){
 if(!count())return showCart();
 show(t('Review enquiry','তালিকা যাচাই করুন'),`<p>${t('No order is placed here. You can send this list yourself in WhatsApp.','এখানে অর্ডার নিশ্চিত হবে না। WhatsApp খুললে তালিকাটি নিজে পাঠাতে পারবেন।')}</p>
 <div class="reviewbox">${esc(basketText())}</div>
 <label>${t('Delivery area (optional)','ডেলিভারি এলাকা (ঐচ্ছিক)')}<input id="area" maxlength="80"></label>
 <a class="btn wide" id="send" href="${wa(basketText())}" ${external}>${icon('chat')} ${t('Open WhatsApp','WhatsApp খুলুন')}</a>
 <button class="outline btn wide" data-do="draft">${t('Save list on device','এই ডিভাইসে তালিকা রাখুন')}</button><button class="under center" data-do="cart">${t('Edit cart','কার্ট পরিবর্তন করুন')}</button>`);
 $('#area').oninput=e=>$('#send').href=wa(basketText()+(e.target.value.trim()?'\n'+t('Area: ','এলাকা: ')+e.target.value.trim():''))
}


function planner(p){
 const [w,d]=p.size.split('×').map(Number);
 show(t('Room size check','ঘরের মাপ মিলিয়ে দেখুন'),`<p>${t('Top view in centimetres. Measure open floor space. Allow extra clearance for doors and walking.','ওপর থেকে দেখা আনুমানিক অবস্থান। ফাঁকা মেঝের মাপ দিন। দরজা ও চলাচলের জন্য বাড়তি জায়গা রাখুন।')}</p>
 <div class="flex dimensions"><label>${t('Width (cm)','প্রস্থ (সেমি)')}<input id="rw" type="number" min="1" max="3000" value="360"></label>
 <label>${t('Depth (cm)','গভীরতা (সেমি)')}<input id="rd" type="number" min="1" max="3000" value="300"></label></div>
 <div class="floor"><div id="room"><div id="item"></div></div></div>
 <div id="fit" aria-live="polite"></div><button class="btn outline" data-do="rotate">${t('Rotate 90°','৯০° ঘোরান')}</button>`,'panel');
 let flipped=false;
 function fit(){const W=+$('#rw').value,D=+$('#rd').value,x=flipped?d:w,y=flipped?w:d,ok=W>=x&&D>=y;
 const valid=[W,D].every(n=>n>=1&&n<=3000);$('.floor').hidden=!valid;
 if(!valid){$('#fit').textContent=t('Use 1–3000 cm.','১–৩০০০ সেমির মধ্যে মাপ দিন।');return}
 const scale=94/Math.max(W,D,x,y);
 $('#room').style.cssText=`width:${W*scale}%;height:${D*scale}%`;
 $('#item').style.cssText=`width:${x/W*100}%;height:${y/D*100}%;background:${ok?'#648876':'#bb604e'}`;
 $('#fit').textContent=`${title(p)} · ${x} × ${y} cm — `+(ok?t('Fits this footprint','এই জায়গায় ধরবে'):t('Needs more space','আরও জায়গা লাগবে'))}
 $('#rd').oninput=$('#rw').oninput=fit;$('[data-do=rotate]').onclick=()=>{flipped=!flipped;fit()};fit()
}
function closeNav(){
 $$('.navitem button').forEach(b=>b.setAttribute('aria-expanded',false));
 if($('#suggest'))$('#suggest').hidden=true
}
function suggest(){
 const q=$('#search input').value.trim(),list=q?search(q):ids(S.best),el=$('#suggest');
 el.innerHTML=`<small>${q?`${no(list.length)} ${t('results','ফলাফল')}`:L('best')}</small>${list.slice(0,4).map(mini).join('')}${q?`<a class="under" href="#search?q=${enc(q)}">${t('View results','ফলাফল দেখুন')}${icon('right',17)}</a>`:''}`;el.hidden=false
}
document.addEventListener('focusin',e=>{if(!e.target.closest('#search,.navitem'))closeNav();if(e.target.matches('#search input'))suggest()});
document.addEventListener('input',e=>{if(e.target.matches('#search input'))suggest()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()});
document.addEventListener('submit',e=>{
 e.preventDefault();let data=new FormData(e.target);
 if(e.target.id==='search'){
 let q=$('#search input').value.trim();$('#search input').blur();let target=q?'#search?q='+enc(q):'#all';if(location.hash===target)render();else location.hash=target;closeNav()
 }else if(e.target.id==='profile'){nameTag=data.get('user').trim().slice(0,45);write('profile',nameTag);showProfile()}
 else if(e.target.id==='review'){let id=route()[0].slice(5);let message=data.get('text').trim();if(!message)return;reviews[id]={stars:data.get('stars'),text:message};write('reviews',reviews);render(false);$$('.info details')[1].open=true}
});
document.addEventListener('click',e=>{
 const target=e.target.closest('[data-do]'),a=e.target.closest('a');
 if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}
 if(a?.getAttribute('href')?.startsWith('#')&&!a.classList.contains('skip')){
   close();closeNav();if(a.hash===location.hash){e.preventDefault();render()}return
 }
 if(!e.target.closest('#search,.navitem'))closeNav();
 if(a?.classList.contains("skip")){e.preventDefault();$main.focus();return}
 if(!target)return;
 const [act,id]=target.dataset.do.split(':'),p=byId(id);
 switch(act){
 case 'language':bn=!bn;write('bn',bn);header();render(false);break;
 case 'drop':{let open=target.getAttribute('aria-expanded')!=='true';closeNav();target.setAttribute('aria-expanded',open);break}
 case 'next':case 'prev':case 'slide':changeSlide(act==='slide'?+id:slide+(act==='next'?1:-1));break;
 case 'catprev':case 'catnext':{
 const r=$('.rail'),sign=act==='catnext'?1:-1,edge=sign===1?r.scrollLeft+r.clientWidth>=r.scrollWidth-2:r.scrollLeft<2;
 r.scrollTo({left:edge?(sign===1?0:r.scrollWidth):r.scrollLeft+sign*r.clientWidth*.8,behavior:'smooth'});break}
 case 'menu':menu();break;
 case 'tab':tab=id;showTab();break;
 case 'like':{
 let has=saved.includes(id);saved=has?saved.filter(i=>i!==id):[id,...saved];write('saved',saved);counts();
 $$('[data-do="like:'+id+'"]').forEach(b=>b.outerHTML=like(p));if(route()[0]==='saved'&&!dialog.open)render(false);
 toast(has?t('Removed from wishlist','তালিকা থেকে সরানো হয়েছে'):t('Added to wishlist','পছন্দে রাখা হয়েছে'));break}
 case 'quick':show(title(p),`<div class="quickbody">${pic(p)}${prices(p)}<p>${esc(t(p.description,p.descriptionBn))}</p><small>${p.id} · ${p.size} cm · ${stateLabel(p)}</small><div class="buy">${add(p)}${like(p)}</div><a class="under" href="${productLink(p)}">${t('View full details','বিস্তারিত দেখুন')} ${icon('right',17)}</a><small>${notice()}</small></div>`,'panel');break;
 case 'zoom':show(title(p),`<img class="zoom" src="${$('.bigphoto img').src}" alt="${esc(title(p))}">`,'panel zoompanel');break;
 case 'picture':$('.bigphoto img').src=img+id;break;
 case 'plan':planner(p);break;
 case 'add':if(p&&p.status!=='sold'){cart[id]=Math.min(99,(cart[id]||0)+(target.classList.contains('detailadd')?qty:1));write('cart',cart);counts();showCart()}break;
 case 'more':case 'less':case 'remove':{
 const delta=act==='more'?1:-1;
 if(id==='detail'){qty=Math.min(99,Math.max(1,qty+delta));$('.buy output').textContent=no(qty)}
 else{if(act==='remove'||(delta===-1&&cart[id]<=1))delete cart[id];else cart[id]=Math.min(99,cart[id]+delta);
 let scroll=dialog.scrollTop;write('cart',cart);counts();showCart();dialog.scrollTop=scroll}break}
 case 'cart':showCart();break;
 case 'checkout':checkout();break;
 case 'draft':historyList=[{date:new Date().toLocaleString(),summary:basketText()},...historyList].slice(0,10);write('drafts',historyList);showProfile();break;
 case 'profile':showProfile();break;
 case 'removeReview':delete reviews[id];write('reviews',reviews);render(false);break;
 case 'erase':if(confirm(t('Clear this profile, cart, wishlist, recent items, reviews and drafts?','প্রোফাইল, কার্ট, পছন্দ, দেখা পণ্য, রিভিউ ও খসড়া মুছে ফেলবেন?'))){for(const k of ['profile','saved','cart','reviews','drafts','recent']){try{localStorage.removeItem('fg1-'+k)}catch{}}location.reload()}break;
 case 'print':Promise.all($$('main img').map(i=>{i.loading='eager';return i.decode().catch(()=>{})})).then(()=>window.print());break;
 case 'close':close();break;
 }
});
window.addEventListener('hashchange',()=>render());
if(S.offerEnds){let timer=setInterval(()=>{const left=Date.parse(S.offerEnds)-Date.now();if(left<=0){clearInterval(timer);render(false)}else if($('#countdown'))$('#countdown').textContent=t('Offer ends in ','অফার শেষ হতে বাকি ')+[Math.floor(left/86400000)+'d',Math.floor(left/3600000%24)+'h',Math.floor(left/60000%60)+'m',Math.floor(left/1000%60)+'s'].join(' ')},1000)}
header();render();

