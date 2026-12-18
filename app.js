let labels;
const web={
ru:['Копировать ссылку','Установить','Нет предыдущей страницы.','Закройте вкладку или окно приложения вручную.','Ссылка скопирована.','В меню браузера выберите «Установить приложение» или «На главный экран». На iPhone: Safari → Поделиться → На экран «Домой».','Уже открыто как приложение.','Офлайн-режим недоступен.'],
en:['Copy link','Install','No previous page.','Close this tab or app window manually.','Link copied.','Select Install app or Add to Home Screen in the browser menu. On iPhone: Safari → Share → Add to Home Screen.','Already running as an app.','Offline mode unavailable.'],
kz:['Сілтемені көшіру','Орнату','Алдыңғы бет жоқ.','Қойындыны немесе қолданба терезесін қолмен жабыңыз.','Сілтеме көшірілді.','Браузер мәзірінен «Қолданбаны орнату» немесе «Басты экранға қосу» тармағын таңдаңыз. iPhone: Safari → Бөлісу → Басты экранға қосу.','Қолданба ретінде ашылған.','Офлайн режим қолжетімсіз.']};

const $=id=>document.getElementById(id), openingTimestamp=Date.parse('2027-01-01T00:00:00+05:00');
const dict={ru:['СОЗИДАТЕЛЬНОЕ ОБЩЕСТВО','Создаём будущее вместе.',['Дни','Часы','Минуты','Секунды'],['Участников','Резерв RID','Распределено RID','О проекте'],'НАЗАД','Без подключения к серверу · Исходные данные',['В приложении нет зарегистрированных участников.','Резерв указан для проекта. Это не баланс пользователя.','Распределение RID не выполняется.','Автономная версия. Отсчёт идёт по часам устройства. Регистрация и переводы недоступны.']],
en:['CREATIVE SOCIETY','Creating the future together.',['Days','Hours','Minutes','Seconds'],['Participants','RID reserve','RID distributed','About'],'BACK','Offline · Initial figures',['There are no registered participants in this app.','The project reserve is not a personal balance.','No RID is being distributed.','Offline edition. The countdown uses the device clock. Registration and transfers are unavailable.']],
kz:['ЖАСАМПАЗ ҚОҒАМ','Болашақты бірге жасаймыз.',['Күн','Сағат','Минут','Секунд'],['Қатысушылар','RID қоры','Таратылған RID','Жоба туралы'],'АРТҚА','Серверге қосылмаған · Бастапқы деректер',['Қолданбада тіркелген қатысушылар жоқ.','Жоба қоры жеке шоттағы қаражат емес.','RID таратылмайды.','Дербес нұсқа. Кері санақ құрылғы сағатымен жүреді. Тіркелу және аударым жасау мүмкін емес.']]};
const paths=['M3 21v-2a6 6 0 0 1 12 0v2 M9 3a4 4 0 1 0 .01 8A4 4 0 0 0 9 3 M16 5q6 3 0 6M17 14q5 1 4 7','M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5','M3 7h17l-5-5M21 17H4l5 5','M12 2a10 10 0 1 0 .01 20A10 10 0 0 0 12 2M12 11v6M12 7v1'];
const values=['0','108 000 000 000','0','WEB 1.0'];let t;
function updateCountdown(now=Date.now()){
const diff=Math.max(0,Math.ceil((openingTimestamp-now)/1000)*1000);
const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);

$('clock').innerHTML=[days,hours,mins,secs].map((n,i)=>`<div>${String(n).padStart(2,'0')}<small>${t[2][i]}</small></div>`).join('')}
function changeLang(lang){t=dict[lang];labels=web[lang];document.title='APRELIY ONE — '+t[0];$('copy').textContent=labels[0];$('install').textContent=labels[1];$('status').textContent='';document.documentElement.lang=lang==='kz'?'kk':lang;try{localStorage.language=lang}catch(e){}
document.querySelectorAll('nav button').forEach(el=>el.setAttribute('aria-pressed',el.textContent.toLowerCase()===lang));
$('nameText').textContent=t[0];$('slogan').textContent=t[1];$('offline').textContent=t[5];$('back').textContent=$('closeInfo').textContent=t[4];
$('tiles').innerHTML=t[3].map((label,i)=>`<button onclick="detailsFor(${i})"><span><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="${paths[i]}"/></svg><b id="v${i}">${values[i]}</b>${label}</span></button>`).join('');updateCountdown()}
function detailsFor(i){$('heading').textContent=t[3][i]+' · '+values[i];$('description').textContent=t[6][i];$('info').showModal()}
function goBack(){if($('info').open)$('info').close();else if(history.length>1)history.back();else $('status').textContent=labels[2]}
function exitWeb(){if(window.opener)window.close();$('status').textContent=labels[3]}
async function copyURL(){const url=new URL('./',location.href).href;try{await navigator.clipboard.writeText(url);$('status').textContent=labels[4]}catch{window.prompt(labels[0],url)}}
let offer;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();offer=e});
async function installWeb(){if(matchMedia('(display-mode: standalone)').matches||navigator.standalone){$('status').textContent=labels[6];return}if(offer){const event=offer;offer=null;try{await event.prompt();await event.userChoice;return}catch{}}$('status').textContent=labels[5]}
if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{$('status').textContent=labels[7]});
let initial='ru';try{if(['ru','en','kz'].includes(localStorage.language))initial=localStorage.language}catch(e){}changeLang(initial);setInterval(updateCountdown,1000);
