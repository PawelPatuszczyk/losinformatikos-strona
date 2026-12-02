/* Los Informatikos — main.js: nawigacja, cennik, kopiowanie, formularz */
(()=>{'use strict';
/* ===== KONFIGURACJA FORMULARZA (Formspree) =====
   Wklej tu adres swojego formularza z formspree.io (patrz README). To publiczny identyfikator, nie sekret. */
const FORM_ENDPOINT='https://formspree.io/f/TWOJ_ID_FORMULARZA';

const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
document.documentElement.classList.add('js');

/* --- Header, menu mobilne, przycisk "na górę" --- */
const hdr=$('#hdr'),nav=$('#nav'),burger=$('#burger'),toTop=$('#toTop');
addEventListener('scroll',()=>{hdr.classList.toggle('sc',scrollY>20);toTop.classList.toggle('show',scrollY>600)},{passive:true});
const menu=o=>{nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Zamknij menu':'Otwórz menu')};
burger.onclick=()=>menu(!nav.classList.contains('open'));
$$('a',nav).forEach(a=>a.addEventListener('click',()=>menu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
toTop.onclick=()=>scrollTo({top:0,behavior:'smooth'});

/* --- Aktywna sekcja w nawigacji --- */
const links=$$('a[href^="#"]',nav);
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;
 links.forEach(a=>{const on=a.getAttribute('href')==='#'+e.target.id;a.classList.toggle('act',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section[id]').forEach(s=>spy.observe(s));

/* --- Animacje wejścia --- */
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>rv.observe(el));

/* --- Cennik (dane + filtrowanie bez przeładowania) --- */
const CAT={www:'Strony internetowe',it:'Serwis i wsparcie IT',abo:'Abonament — opieka techniczna',pc:'Dobór komputera',soc:'Social media i grafika'};
const TABS=[['all','Wszystkie'],['www','Strony WWW'],['it','Serwis i wsparcie IT'],['abo','Abonament'],['pc','Dobór PC'],['soc','Social media']];
const D={
www:[['Strona wizytówka (1–3 podstrony)','800–1 200 zł','Responsywny układ, formularz kontaktowy, podstawowe SEO'],
['Standard (do 6 podstron)','1 500–2 500 zł','Rozbudowana struktura oferty, galeria/realizacje, optymalizacja szybkości'],
['Maxi (powyżej 6 podstron)','od 3 000 zł','Indywidualna wycena dopasowana do funkcji i struktury serwisu'],
['Naprawa / przebudowa strony','od 120 zł','Indywidualna wycena po analizie obecnego kodu lub CMS'],
['Drobne prace na stronie','90 zł/h','Aktualizacje treści, poprawki wyglądu, drobne zmiany techniczne'],
['Konfiguracja domeny i hostingu','od 150 zł','Opłata jednorazowa (podpięcie domeny, DNS, SSL, poczta)']],
it:[['Zdalna diagnoza (do 30 min)','50 zł','Kwota w pełni odliczana od kosztu naprawy przy dalszej realizacji'],
['Zdalna pomoc ze sprzętem','od 80 zł','Konfiguracja urządzeń, sterowników i oprogramowania na odległość'],
['Wsparcie IT','50 zł / pierwsze 30 min, potem 90 zł/h','Bieżąca pomoc techniczna zdalnie lub na miejscu'],
['Optymalizacja komputera','100–150 zł','Czyszczenie systemu, autostartu, sterowników i poprawa wydajności'],
['Instalacja systemu i konfiguracja','od 150 zł','Czysta instalacja OS, sterowniki, podstawowe pakiety narzędzi'],
['Usunięcie wirusów','od 100 zł','Skanowanie, usunięcie złośliwego oprogramowania i zabezpieczenie']],
abo:[['BASIC','250 zł / mies. netto',['Zdalne wsparcie techniczne w podstawowym zakresie.','Regularne aktualizacje systemu i kluczowego oprogramowania.','Konfiguracja i weryfikacja kopii zapasowych.','Okresowa kontrola stanu i wydajności stanowiska.']],
['STANDARD','500 zł / mies. netto',['Wszystko z pakietu Basic.','Bieżąca opieka nad stroną internetową (aktualizacje, drobne poprawki treści).','Monitoring dostępności strony oraz stanu certyfikatu SSL.','Szybszy czas reakcji na zgłoszenia zdalne i telefoniczne.']],
['PLUS','900 zł / mies. netto',['Wszystko z pakietu Standard.','Rozszerzona opieka sprzętowa i priorytetowe wsparcie (w tym dojazd w rejonie Jelenia Góra +30 km).','Priorytetowy czas reakcji przy nagłych awariach.','Regularny audyt bezpieczeństwa i doradztwo przy rozbudowie sprzętu lub sieci.']]],
pc:[['Dobór części pod wymagania i budżet','100–200 zł','Gotowa lista zakupowa dopasowana do gier, pracy lub nauki'],
['Dobór + zgodność i porównanie ofert','150–250 zł','Weryfikacja kompatybilności podzespołów i zestawienie cen ze sklepów'],
['Pomoc po dostawie: instalacja i konfiguracja','+ od 150 zł','Instalacja systemu, sterowników, aktualizacja BIOS i testy stabilności']],
soc:[['Stworzenie profili (założenie i konfiguracja)','300–700 zł','Utworzenie i pełna konfiguracja kanałów firmowych'],
['Pakiet graficzny (avatar, okładki, szablony)','od 300 zł','Spójna identyfikacja wizualna gotowa do publikacji'],
['Prowadzenie do 4 postów / mies.','500–700 zł / mies.','Przygotowanie grafik, treści oraz publikacja'],
['Prowadzenie 8–10 postów / mies.','900–1 300 zł / mies.','Regularna komunikacja i stała obecność marki'],
['Indywidualny pakiet','od 1 300 zł','Indywidualna wycena przy większej skali działań']]};
const ask=(c,n,cls='')=>`<a class="ask ${cls}" href="#kontakt" data-cat="${CAT[c]}" data-svc="${n}">Zapytaj o usługę</a>`;
const row=c=>([n,p,s])=>`<article class="pi"><h4>${n}</h4><span class="price">${p}</span><p>${s}</p>${ask(c,n)}</article>`;
const plan=c=>([n,p,f],i)=>`<article class="plan${i==1?' hot':''}">${i==1?'<span class="tag">NAJCZĘŚCIEJ WYBIERANY</span>':''}<h4>${n}</h4><span class="price">${p}</span><ul>${f.map(x=>`<li>${x}</li>`).join('')}</ul>${ask(c,'Pakiet '+n,'btn')}</article>`;
const tabs=$('#tabs'),box=$('#price');
function show(f){
 $$('button',tabs).forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));
 box.innerHTML=Object.keys(CAT).filter(c=>f==='all'||f===c).map(c=>`<div class="grp"><h3>${CAT[c]}</h3>${c==='abo'?`<div class="plans">${D[c].map(plan(c)).join('')}</div>`:D[c].map(row(c)).join('')}</div>`).join('');
}
tabs.innerHTML=TABS.map(([k,l])=>`<button type="button" data-f="${k}" aria-pressed="false">${l}</button>`).join('');
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(b.dataset.f)});
show('all');

/* --- "Zapytaj o usługę" → ustawia kategorię w formularzu --- */
const sel=$('#fcat'),msg=$('#fmsg');
msg.addEventListener('input',()=>delete msg.dataset.auto);
document.addEventListener('click',e=>{const a=e.target.closest('.ask');if(!a)return;
 sel.value=a.dataset.cat;
 if(!msg.value||msg.dataset.auto){msg.value='Interesuje mnie: '+a.dataset.svc;msg.dataset.auto=1}});

/* --- Kopiowanie danych kontaktowych --- */
$$('[data-copy]').forEach(b=>b.onclick=async()=>{const t=b.dataset.copy;
 try{await navigator.clipboard.writeText(t)}catch{const i=document.createElement('textarea');i.value=t;document.body.append(i);i.select();document.execCommand('copy');i.remove()}
 b.classList.add('ok');b.textContent='Skopiowano!';$('#live').textContent='Skopiowano: '+t;
 setTimeout(()=>{b.classList.remove('ok');b.textContent='Kopiuj'},1800)});

/* --- Formularz: walidacja + wysyłka (Formspree) --- */
const f=$('#cf'),st=$('#st'),btn=$('#sub');
const EM=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,PH=/^\+?[\d\s()-]{9,18}$/;
const bad=(el,m)=>{el.setAttribute('aria-invalid',!!m);$('#e-'+el.id).textContent=m||'';return !!m};
const note=(c,t)=>{st.className=c;st.textContent=t};
f.addEventListener('submit',async e=>{e.preventDefault();
 if(f._gotcha.value)return; /* honeypot: bot */
 const n=$('#fn'),c=$('#fc'),k=$('#fk'),v=c.value.trim();
 const errs=[bad(n,n.value.trim().length<2?'Podaj imię i nazwisko lub nazwę firmy.':''),
  bad(c,!v?'Podaj e-mail lub numer telefonu.':(EM.test(v)||PH.test(v)&&v.replace(/\D/g,'').length>=9)?'':'Wpisz poprawny adres e-mail lub numer telefonu (min. 9 cyfr).'),
  bad(k,k.checked?'':'Zaznacz zgodę na kontakt, aby wysłać wiadomość.')];
 if(errs.some(Boolean)){note('er','Popraw zaznaczone pola.');(f.querySelector('[aria-invalid=true]')||f).focus();return}
 btn.disabled=true;btn.textContent='Wysyłanie…';note('','');
 try{
  if(FORM_ENDPOINT.includes('TWOJ_ID'))throw new Error('cfg');
  const r=await fetch(FORM_ENDPOINT,{method:'POST',headers:{Accept:'application/json'},body:new FormData(f)});
  if(!r.ok)throw new Error('http');
  f.reset();note('ok','Dziękujemy! Wiadomość została wysłana — odezwiemy się wkrótce.');
 }catch(x){note('er',x.message==='cfg'?'Formularz nie jest jeszcze skonfigurowany (patrz README). Napisz na kontakt@losinformatikos.pl lub zadzwoń.':'Nie udało się wysłać wiadomości. Spróbuj ponownie lub zadzwoń: +48 601 409 007.')}
 finally{btn.disabled=false;btn.textContent='Wyślij wiadomość'}
});
})();
