'use strict';

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* TRANSLATIONS */

const L = {
en:{
search:'Search',bag:'Bag',login:'Log in',help:'Help',all:'View all',
jeans:'Jeans',sweaters:'Sweaters',shoes:'Shoes',perfume:'Perfume',
belts:'Belts',classic:'Classic',puffers:'Puffer jackets',coats:'Coats',
addbag:'Add to bag',newc:'New collection',sale:'Sale',
hero:'KOSHKA\nSALE\nONLINE AND\nIN STORES',
empty:'Your bag is empty',total:'Total',checkout:'Place order',
none:'Nothing found',signin:'Log in',register:'Register',
account:'My account',fn:'First name',ln:'Last name',email:'Email',
pwd:'Password',pw:'Password (min. 8 characters)',
card:'Bank card (optional)',num:'Card number',exp:'MM/YY',
cvc:'CVC',cardnote:'The CVC is never saved. Only the last 4 digits of the card are kept.',
create:'Create account',logout:'Log out',support:'Support',
msg:'How can we help?',send:'Send',
thanks:'Message sent. We will reply by email.',
ordered:'Order placed',welcome:'Welcome to KOSHKA',
exists:'This email is already registered',
bad:'Wrong email or password',badcard:'Check the card details',
pay:'Card',added:'Added to bag'
},
ru:{
search:'Поиск',bag:'Корзина',login:'Войти',help:'Помощь',
all:'Всё',jeans:'Джинсы',sweaters:'Свитеры',shoes:'Обувь',
perfume:'Парфюм',belts:'Ремни',classic:'Классика',
puffers:'Пуховики',coats:'Пальто и манто',
addbag:'Добавить в корзину',newc:'Новая коллекция',
sale:'Распродажа',
hero:'KOSHKA\nРАСПРОДАЖА\nОНЛАЙН И\nВ МАГАЗИНАХ',
empty:'Корзина пуста',total:'Итого',
checkout:'Оформить заказ',none:'Ничего не найдено',
signin:'Войти',register:'Регистрация',account:'Мой аккаунт',
fn:'Имя',ln:'Фамилия',email:'Email',pwd:'Пароль',
pw:'Пароль (мин. 8 символов)',
card:'Банковская карта (по желанию)',num:'Номер карты',
exp:'ММ/ГГ',cvc:'CVC',
cardnote:'CVC не сохраняется. Из карты хранятся только последние 4 цифры.',
create:'Создать аккаунт',logout:'Выйти',
support:'Поддержка',msg:'Чем мы можем помочь?',
send:'Отправить',
thanks:'Сообщение отправлено. Мы ответим на email.',
ordered:'Заказ принят',welcome:'Добро пожаловать в KOSHKA',
exists:'Этот email уже зарегистрирован',
bad:'Неверный email или пароль',
badcard:'Проверьте данные карты',pay:'Карта',
added:'Добавлено в корзину'
},
ka:{
search:'ძიება',bag:'კალათა',login:'შესვლა',
help:'დახმარება',all:'ყველა',jeans:'ჯინსები',
sweaters:'სვიტრები',shoes:'ფეხსაცმელი',
perfume:'სუნამო',belts:'ქამრები',classic:'კლასიკა',
puffers:'ბუმბულის ქურთუკები',
coats:'პალტოები და ქურქები',
addbag:'კალათაში დამატება',newc:'ახალი კოლექცია',
sale:'ფასდაკლება',
hero:'KOSHKA\nფასდაკლება\nონლაინ და\nმაღაზიებში',
empty:'კალათა ცარიელია',total:'ჯამი',
checkout:'შეკვეთის გაფორმება',
none:'არაფერი მოიძებნა',
signin:'შესვლა',register:'რეგისტრაცია',
account:'ჩემი ანგარიში',fn:'სახელი',ln:'გვარი',
email:'ელფოსტა',pwd:'პაროლი',
pw:'პაროლი (მინ. 8 სიმბოლო)',
card:'საბანკო ბარათი (არასავალდებულო)',
num:'ბარათის ნომერი',exp:'თვე/წელი',cvc:'CVC',
cardnote:'CVC არ ინახება. ბარათიდან ინახება მხოლოდ ბოლო 4 ციფრი.',
create:'ანგარიშის შექმნა',logout:'გასვლა',
support:'მხარდაჭერა',
msg:'რით შეგვიძლია დაგეხმაროთ?',
send:'გაგზავნა',
thanks:'შეტყობინება გაგზავნილია.',
ordered:'შეკვეთა მიღებულია',
welcome:'კეთილი იყოს თქვენი მობრძანება',
exists:'ეს ელფოსტა უკვე რეგისტრირებულია',
bad:'ელფოსტა ან პაროლი არასწორია',
badcard:'ბარათის მონაცემები არასწორია',
pay:'ბარათი',added:'დაემატა კალათაში'
}
};

const FLAG={en:'gb',ru:'ru',ka:'ge'};
const NAME={en:'English',ru:'Русский',ka:'ქართული'};
const IX={en:0,ru:1,ka:2};

/* CATEGORIES */

const C=[
'jeans','classic','puffers','coats',
'sweaters','shoes','perfume','belts'
];

/* PRODUCTS */

const P=[
[1,'jeans',129,99,['Straight jeans','Прямые джинсы','პირდაპირი ჯინსი']],
[2,'jeans',179,119,['Baggy jeans','Свободные джинсы','ფართო ჯინსი']],
[3,'jeans',219,149,['Flare jeans','Джинсы клёш','კლეში ჯინსი']],
[4,'sweaters',159,0,['Wool sweater','Шерстяной свитер','შალის სვიტერი']],
[5,'sweaters',129,89,['Knit sweater','Вязаный свитер','ნაქსოვი სვიტერი']],
[6,'shoes',259,199,['Leather loafers','Кожаные лоферы','ტყავის ლофერები']],
[7,'shoes',109,79,['Minimalist trainers','Минималистичные кроссовки','მინიმალისტური კედები']],
[8,'shoes',329,249,['Leather boots','Кожаные ботинки','ტყავის ჩექმები']],
[9,'perfume',119,0,['Eau de parfum 100 ml','Парфюмерная вода 100 мл','სუნამო 100 მლ']],
[10,'perfume',79,59,['Eau de toilette 50 ml','Туалетная вода 50 мл','ტუალეტის წყალი 50 მლ']],
[11,'belts',69,0,['Leather belt','Кожаный ремень','ტყავის ქამარი']],
[12,'belts',59,39,['Braided belt','Плетёный ремень','დაწნული ქამარი']],
[13,'jeans',119,89,['Skinny jeans','Узкие джинсы','ვიწრო ჯინსი']],
[14,'jeans',149,0,['Bootcut jeans','Джинсы bootcut','ბუტკათ ჯინსი']],
[15,'jeans',139,99,['Mom jeans','Джинсы mom','მომ ჯინსი']],
[16,'classic',299,199,['Wool blazer','Шерстяной пиджак','შალის პიჯაკი']],
[17,'classic',159,0,['Suit trousers','Классические брюки','კლასიკური შარვალი']],
[18,'classic',89,59,['Poplin shirt','Рубашка из поплина','პოპლინის პერანგი']],
[19,'puffers',249,179,['Puffer jacket','Пуховик','ბუმბულის ქურთუკი']],
[20,'puffers',329,0,['Long puffer coat','Длинный пуховик','გრძელი ბუმბულის ქურთუკი']],
[21,'puffers',129,89,['Puffer vest','Пуховый жилет','ბუმბულის ჟილეტი']],
[22,'coats',399,279,['Wool coat','Шерстяное пальто','შალის პალტო']],
[23,'coats',349,0,['Faux fur coat','Манто из эко-меха','ხელოვნური ბეწვის ქურქი']],
[24,'coats',279,199,['Trench coat','Тренчкот','ტრენჩკოტი']],
[25,'sweaters',149,109,['Turtleneck sweater','Свитер с высоким воротом','მაღალყელიანი სვიტერი']],
[26,'shoes',229,0,['Chelsea boots','Ботинки челси','ჩელსის ჩექმები']]
];

/* PRODUCT PHOTOS */

const PHOTO={
1:'https://images.unsplash.com/photo-1542272604-787c3835535d?w=700&auto=format&fit=crop&q=85',
2:'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=700&auto=format&fit=crop&q=85',
3:'https://images.unsplash.com/photo-1542272604-787c3835535d?w=700&auto=format&fit=crop&q=85',
4:'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=700&auto=format&fit=crop&q=85',
5:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=700&auto=format&fit=crop&q=85',
6:'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=700&auto=format&fit=crop&q=85',
7:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&auto=format&fit=crop&q=85',
8:'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=700&auto=format&fit=crop&q=85',
9:'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=700&auto=format&fit=crop&q=85',
10:'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=700&auto=format&fit=crop&q=85',
11:'https://images.unsplash.com/photo-1624222247344-550fb8e5c4d1?w=700&auto=format&fit=crop&q=85',
12:'https://images.unsplash.com/photo-1624222247344-550fb8e5c4d1?w=700&auto=format&fit=crop&q=85',
13:'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=700&auto=format&fit=crop&q=85',
14:'https://images.unsplash.com/photo-1542272604-787c3835535d?w=700&auto=format&fit=crop&q=85',
15:'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=700&auto=format&fit=crop&q=85',
16:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700&auto=format&fit=crop&q=85',
17:'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=700&auto=format&fit=crop&q=85',
18:'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=700&auto=format&fit=crop&q=85',
19:'https://images.unsplash.com/photo-1544923246-77307dd654cb?w=700&auto=format&fit=crop&q=85',
20:'https://images.unsplash.com/photo-1544923246-77307dd654cb?w=700&auto=format&fit=crop&q=85',
21:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700&auto=format&fit=crop&q=85',
22:'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=700&auto=format&fit=crop&q=85',
23:'https://images.unsplash.com/photo-1548624149-f7b4cd6d3e9e?w=700&auto=format&fit=crop&q=85',
24:'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=700&auto=format&fit=crop&q=85',
25:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=700&auto=format&fit=crop&q=85',
26:'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=700&auto=format&fit=crop&q=85'
};

/* STATE */

const ls=(k,d)=>{
 try{return JSON.parse(localStorage[k])}
 catch{return d}
};

let lang=localStorage.kl||'en';
let f='all';
let bag=ls('kb',[]);

const t=k=>L[lang][k]||L.en[k]||k;
const saveBag=()=>localStorage.kb=JSON.stringify(bag);
const users=()=>ls('ku',{});
const me=()=>users()[localStorage.ks];

const SZ={
 jeans:[34,36,38,40,42,44],
 classic:[44,46,48,50,52,54],
 shoes:[40,41,42,43,44,45],
 belts:[85,90,95,100,105],
 perfume:null
};

const sizes=c=>c in SZ?SZ[c]:['S','M','L','XL','XXL'];
const price=p=>p[3]||p[2];
const gel=n=>n+' GEL';
const find=id=>P.find(p=>p[0]==id);

let tt;

const toast=m=>{
 const e=$('#toast');
 e.textContent=m;
 e.classList.add('on');
 clearTimeout(tt);
 tt=setTimeout(()=>e.classList.remove('on'),2400);
};

const closeMenu=()=>{
 $('#menu').classList.remove('open');
 $('.top').classList.remove('m');
};

/* NAVIGATION */

function nav(){
 $('#cats').innerHTML=['all',...C].map((c,n)=>
 `<button data-f="${c}" class="${f==c?'on':''}">|0${n+1}| ${t(c)}</button>`
 ).join('');

 $('#menuNav').innerHTML=
 `<button data-f="all">${t('newc')}</button>
 <button class="red" data-f="sale">${t('sale')}</button>`+
 C.map(c=>`<button class="sub" data-f="${c}">${t(c)}</button>`).join('');
}

/* PRODUCT RENDER */

function render(){
 const q=$('#search').value.trim().toLowerCase();
 const i=IX[lang];

 const r=P.filter(p=>
 (f==='all'||(f==='sale'?p[3]:p[1]===f))&&
 p[4][i].toLowerCase().includes(q)
 );

 $('#grid').innerHTML=r.map(p=>`
 <article class="card" data-id="${p[0]}">

 <div class="im" data-label="${t(p[1])}">
 <img
 src="${PHOTO[p[0]]}"
 alt="${p[4][i]}"
 loading="lazy"
 onerror="this.style.display='none'"
 >
 </div>

 <div class="row">
 <span>${p[4][i]}</span>
 <button class="add" aria-label="+">+</button>
 </div>

 <div class="pr">
 ${p[3]
 ?`<s>${gel(p[2])}</s><br>
 <mark>-${Math.round(100-p[3]/p[2]*100)}% ${gel(p[3])}</mark>`
 :gel(p[2])}
 </div>

 <div class="sz">
 ${sizes(p[1])
 ?`<span class="ab">${t('addbag')}</span>`+
 sizes(p[1]).map(s=>`<button data-s="${s}">${s}</button>`).join('')
 :`<button class="ab" data-s="-">${t('addbag')}</button>`}
 </div>

 </article>
 `).join('')||`<p>${t('none')}</p>`;
}

/* CART */

function drawBag(){
 const i=IX[lang];
 const u=me();

 $('#count').textContent=bag.reduce((a,b)=>a+b.q,0);

 $('#lines').innerHTML=bag.map((b,k)=>{
 const p=find(b.id);

 return `
 <div class="line">
 <span>${p[4][i]}${b.s?', '+b.s:''}</span>
 <span>${gel(price(p)*b.q)}</span>
 <span class="qty">
 <button data-q="${k}:-1">−</button>
 ${b.q}
 <button data-q="${k}:1">+</button>
 </span>
 </div>
 `;
 }).join('')||`<p>${t('empty')}</p>`;

 $('#total').textContent=bag.length
 ?`${t('total')}: ${gel(bag.reduce((a,b)=>a+b.q*price(find(b.id)),0))}`
 :'';

 $('#pay').textContent=u&&u.card&&bag.length
 ?`${t('pay')} •••• ${u.card.last4}`
 :'';

 $('#checkout').hidden=!bag.length;
}

/* ACCOUNT */

function authUI(){
 const u=me();

 $('#loginBtn').textContent=u?u.fn:t('login');
 $('#acc').hidden=!u;
 $('#forms').hidden=!!u;

 if(u){
 $('#accInfo').textContent=
 `${u.fn} ${u.ln}, ${localStorage.ks}`+
 (u.card?`, ${t('pay')} •••• ${u.card.last4}`:'');
 }
}

function setLang(l){
 lang=l;
 localStorage.kl=l;
 document.documentElement.lang=l;

 $$('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
 $$('[data-p]').forEach(e=>e.placeholder=t(e.dataset.p));

 $('#flag').src=`https://flagcdn.com/w40/${FLAG[l]}.png`;

 nav();
 render();
 drawBag();
 authUI();
}

/* ADD TO CART */

function add(id,s){
 const b=bag.find(x=>x.id==id&&x.s==s);

 b?b.q++:bag.push({id,s,q:1});

 saveBag();
 drawBag();
 toast(t('added'));
}

/* EVENTS */

document.addEventListener('click',e=>{
 const g=s=>e.target.closest(s);

 if(g('[data-f]')){
 f=g('[data-f]').dataset.f;
 closeMenu();
 nav();
 render();
 $('#shop').scrollIntoView();
 }
 else if(g('[data-close]')){
 g('dialog').close();
 }
 else if(g('[data-lang]')){
 setLang(g('[data-lang]').dataset.lang);
 $('.tools').classList.remove('open');
 }
});

document.addEventListener('keydown',e=>{
 if(e.key==='Escape')closeMenu();
});

$('#burger').onclick=()=>{
 $('#menu').classList.toggle('open');
 $('.top').classList.toggle('m');
};

$('#flagBtn').onclick=()=>{
 $('.tools').classList.toggle('open');
};

$('#themeBtn').onclick=()=>{
 const d=document.documentElement;
 d.dataset.theme=d.dataset.theme==='dark'?'light':'dark';
 localStorage.kth=d.dataset.theme;
};

$('#search').oninput=()=>{
 render();
 $('#shop').scrollIntoView();
};

$('#bagBtn').onclick=()=>$('#bag').showModal();

$('#loginBtn').onclick=()=>{
 authUI();
 $('#auth').showModal();
};

$('#helpBtn').onclick=()=>{
 const u=me();

 if(u){
 $('#sup [name=name]').value=`${u.fn} ${u.ln}`;
 $('#sup [name=email]').value=localStorage.ks;
 }

 $('#sup').showModal();
};

/* PRODUCT INTERACTION */

$('#grid').onclick=e=>{
 const c=e.target.closest('.card');
 if(!c)return;

 const id=+c.dataset.id;
 const s=e.target.closest('[data-s]');

 if(s){
 add(id,s.dataset.s==='-'?undefined:s.dataset.s);
 c.classList.remove('open');
 }
 else if(!e.target.closest('.sz')){
 $$('.card.open').forEach(x=>{
 if(x!==c)x.classList.remove('open');
 });
 c.classList.toggle('open');
 }
};

/* CART QUANTITY */

$('#bag').addEventListener('click',e=>{
 const q=e.target.closest('[data-q]');
 if(!q)return;

 const[k,d]=q.dataset.q.split(':');

 bag[k].q+=+d;

 if(bag[k].q<1)bag.splice(k,1);

 saveBag();
 drawBag();
});

$('#checkout').onclick=()=>{
 $('#bag').close();

 if(!me())return $('#auth').showModal();

 bag=[];
 saveBag();
 drawBag();
 toast(t('ordered'));
};

/* REGISTRATION */

$$('.tabs button').forEach(b=>{
 b.onclick=()=>{
 $$('.tabs button').forEach(x=>
 x.classList.toggle('on',x===b)
 );

 $('#login').hidden=b.dataset.tab!=='l';
 $('#reg').hidden=b.dataset.tab!=='r';
 };
});

const hash=async s=>
 crypto.subtle
 ?[...new Uint8Array(await crypto.subtle.digest(
 'SHA-256',new TextEncoder().encode(s)
 ))].map(b=>b.toString(16).padStart(2,'0')).join('')
 :btoa(s);

const luhn=n=>
 /^\d{13,19}$/.test(n)&&
 [...n].reverse().reduce((s,d,i)=>{
 d=+d;
 if(i%2){
 d*=2;
 if(d>9)d-=9;
 }
 return s+d;
 },0)%10===0;

const data=e=>{
 e.preventDefault();
 return Object.fromEntries(new FormData(e.target));
};

const num=$('#reg [name=num]');
const exp=$('#reg [name=exp]');

num.oninput=()=>{
 num.value=num.value.replace(/\D/g,'')
 .slice(0,19)
 .replace(/(.{4})/g,'$1 ')
 .trim();
};

exp.oninput=()=>{
 const v=exp.value.replace(/\D/g,'').slice(0,4);
 exp.value=v.length>2
 ?v.slice(0,2)+'/'+v.slice(2)
 :v;
};

const signedIn=em=>{
 localStorage.ks=em;
 $('#auth').close();
 authUI();
 drawBag();
 toast(t('welcome'));
};

$('#reg').onsubmit=async e=>{
 const d=data(e);
 const em=d.email.trim().toLowerCase();
 const u=users();
 const er=$('#reg .err');
 const n=d.num.replace(/\s/g,'');

 if(u[em])return er.textContent=t('exists');

 let card=null;

 if(n||d.exp||d.cvc){
 if(
 !luhn(n)||
 !/^(0[1-9]|1[0-2])\/\d{2}$/.test(d.exp)||
 !/^\d{3,4}$/.test(d.cvc)
 )return er.textContent=t('badcard');

 card={last4:n.slice(-4),exp:d.exp};
 }

 u[em]={
 fn:d.fn.trim(),
 ln:d.ln.trim(),
 h:await hash(d.pw),
 card
 };

 localStorage.ku=JSON.stringify(u);
 er.textContent='';
 e.target.reset();
 signedIn(em);
};

/* LOGIN */

$('#login').onsubmit=async e=>{
 const d=data(e);
 const em=d.email.trim().toLowerCase();
 const u=users()[em];

 if(!u||u.h!==await hash(d.pw))
 return $('#login .err').textContent=t('bad');

 $('#login .err').textContent='';
 e.target.reset();
 signedIn(em);
};

/* LOGOUT */

$('#logout').onclick=()=>{
 delete localStorage.ks;
 $('#auth').close();
 authUI();
 drawBag();
};

/* SUPPORT */

$('#sup form').onsubmit=e=>{
 const d=data(e);
 const m=ls('kt',[]);

 m.push({...d,at:new Date().toISOString()});

 localStorage.kt=JSON.stringify(m);

 e.target.reset();
 $('#sup').close();
 toast(t('thanks'));
};

/* LANGUAGE SELECTOR */

$('#langList').innerHTML=Object.keys(NAME).map(l=>
 `<button data-lang="${l}">
 <img src="https://flagcdn.com/w40/${FLAG[l]}.png" alt="">
 ${NAME[l]}
 </button>`
).join('');

/* START */

setLang(lang);