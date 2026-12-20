const moods=[
['Радость','Хорошее настроение и энергия','#fbe9bf','#ffc940','Сегодня мне радостно','Радость можно замечать и бережно сохранять.',['Поделись хорошей новостью','Запиши приятный момент','Устрой себе маленький праздник']],
['Грусть','Тебе сейчас немного грустно?','#cbdcf8','#79a9f6','Сегодня мне грустно','Грусть — естественная эмоция. Ты не обязан(а) всегда быть счастливым(ой).',['Сделай паузу и выпей тёплый напиток','Включи любимую музыку','Поговори с человеком, которому доверяешь','Запиши, что сейчас чувствуешь']],
['Тревога','Ты переживаешь и волнуешься?','#ddcbf7','#b7a0ed','Сегодня я тревожусь','Тревога может возникать перед неопределённостью. Дай себе время.',['Назови пять вещей вокруг','Расслабь плечи','Раздели большую задачу на маленькие шаги']],
['Злость','Ты чувствуешь раздражение?','#f7cbd4','#f27488','Сегодня я злюсь','Злость может подсказывать, что твои границы нарушены.',['Возьми паузу','Отойди в спокойное место','Назови причину своего раздражения']],
['Усталость','Тебе нужно отдохнуть?','#cfe8d9','#9dcfda','Сегодня я устал(а)','Усталость — повод дать себе отдых.',['Отложи необязательные дела','Попей воды','Найди время для сна']],
['Одиночество','Ты чувствуешь себя одиноко?','#f8dcc6','#f5ab79','Сегодня мне одиноко','Потребность в близости естественна. Ты заслуживаешь поддержки.',['Напиши знакомому человеку','Побудь в месте, где тебе комфортно','Подумай, с кем можно поговорить']],
['Спокойствие','Ты в гармонии с собой','#c8e9e5','#8ed8d6','Сегодня мне спокойно','Спокойные моменты можно замечать и ценить.',['Обрати внимание на дыхание','Побудь немного в тишине','Запомни, что помогло тебе успокоиться']],
['Другое настроение','Расскажи нам, что ты чувствуешь','#d1d2f6','#a8a0ed','Мои чувства разные','Иногда трудно подобрать одно слово для своего состояния. Это нормально.',['Попробуй назвать несколько чувств','Запиши свои мысли','Обсуди переживания с близким человеком']]
];
function face(i){
const sun=i===0,c=moods[i][3],sad=[1,2,5].includes(i),ang=i===3,sleep=[4,6].includes(i);
return `<svg viewBox="0 0 220 130" aria-hidden="true"><defs><linearGradient id="g${i}" x2=".8" y2="1"><stop stop-color="#fff" stop-opacity=".85"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><ellipse cx="110" cy="116" rx="72" ry="7" fill="#6a60a5" opacity=".14"/>${sun?'<g stroke="#efb727" stroke-width="8" stroke-linecap="round"><path d="M110 8v9 M44 26l8 9 M176 26l-8 9 M27 70h12 M193 70h-12 M48 110l8-8 M172 110l-8-8"/></g><circle cx="110" cy="68" r="51" fill="url(#g0)"/>':'<path d="M53 109 C25 108 24 78 46 68 C43 46 62 35 80 38 C91 9 132 10 146 37 C168 33 183 49 181 68 C205 81 198 110 172 111 Z" fill="url(#g'+i+')"/>'}
<g stroke="#302a62" stroke-width="3.5" stroke-linecap="round" fill="none">${sleep?'<path d="M78 70q8 11 17 0 M126 70q8 11 17 0"/>':sun?'<path d="M78 69q7-11 15 0 M126 69q8-11 15 0"/>':'<path d="M79 54l12 5 M130 59l12-5"/><path d="M86 69v5 M135 69v5" stroke-width="6"/>'}
<path d="${[0,6].includes(i)?'M99 83q11 13 22 0':i===7||i===4?'M105 87q5-7 11 0q-5 12-11 0':'M101 90q9-10 18 0'}"/></g><g fill="#e99cb9" opacity=".45"><ellipse cx="73" cy="84" rx="8" ry="4"/><ellipse cx="149" cy="84" rx="8" ry="4"/></g>
<g fill="${c}" stroke="${c}" stroke-linecap="round">${i===1?'<path d="M65 117q-9 12 0 12q9 0 0-12 M153 117q-8 11 0 11q8 0 0-11"/>':i===4?'<text x="179" y="38" font-size="21">zZ</text>':i===3?'<path d="M28 34l-7 17h8l-3 13 13-21h-9l5-12z"/>':i===0?'<path d="M195 21l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>':''}</g></svg>`;
}
const cards=document.querySelector('#cards'),dialog=document.querySelector('#detail');let current=0,counts=Array(8).fill(0);
try{const saved=JSON.parse(localStorage.getItem('mood-counts'));if(Array.isArray(saved)&&saved.length===8)counts=saved.map(n=>Number.isSafeInteger(n)&&n>=0?n:0)}catch{}
function save(){try{localStorage.setItem('mood-counts',JSON.stringify(counts))}catch{} renderStats()}
function renderStats(){let max=Math.max(1,...counts);document.querySelector('#chart').innerHTML=moods.map((m,i)=>`<div class="barrow"><span>${m[0]}</span><div class="track"><div class="fill" style="width:${counts[i]/max*100}%;background:${m[3]}"></div></div><b>${counts[i]}</b></div>`).join('')}
cards.innerHTML=moods.map((m,i)=>`<button class="card" style="--bg:${m[2]}" data-i="${i}"><div class="face">${face(i)}</div><h3>${m[0]}</h3><p>${m[1]}</p><span class="arrow">→</span></button>`).join('');
function openMood(i){current=i;counts[i]++;save();const m=moods[i];document.querySelector('#detailbody').innerHTML=`<div class="detailgrid"><div class="bigface" style="--bg:${m[2]}"><small>♡ Твоё настроение</small><h2>${m[4]}</h2>${face(i)}</div><div><h2>${m[4]}</h2><p>${m[5]}</p><div class="tips"><h3>✧ Попробуй сегодня</h3><ul>${m[6].map(t=>'<li>'+t+'</li>').join('')}</ul></div>${i===7 ? `<label for="mood-note">Расскажите о своём настроении</label><textarea id="mood-note" rows="5" placeholder="Напишите здесь…"></textarea><p><small>Текст никуда не отправляется и исчезнет при закрытии карточки.</small></p>` : ""}<p><small>Если переживания долго мешают жить, обратись к специалисту.</small></p></div></div>`;if(!dialog.open)dialog.showModal()}
cards.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)openMood(Number(b.dataset.i))});
document.querySelector('#back').onclick=document.querySelector('#close').onclick=()=>dialog.close();
renderStats();

dialog.addEventListener('close',()=>{const note=document.querySelector('#mood-note');if(note)note.value=''});
