/* Growth v5: additive fields only; legacy weekly records retain their scores. */
const V5 = [
 ['바르게 앉아요','의자에 앉아요|발을 편하게 놓아요','sit'],
 ['설명을 들어요','하던 일을 멈춰요|설명을 들어요','listen'],
 ['손을 들고 말해요','손을 들어요|차례를 기다려요','raise'],
 ['공부에 집중해요','준비물을 꺼내요|내 학습지를 봐요','study'],
 ['설명대로 따라 해요','시범을 봐요|한 단계씩 따라 해요','listen'],
 ['스스로 시작해요','필요한 도구를 꺼내요|첫 문제를 시작해요','start'],
 ['어려워도 도전해요','한 번 더 해 봐요|필요하면 도움을 요청해요','study'],
 ['도움을 요청해요','손을 들어요|도와주세요라고 말해요','help'],
 ['예쁜 말을 사용해요','잠깐 생각해요|친절하게 말해요','talk'],
 ['친구의 말을 들어요','친구가 말해요|말이 끝날 때까지 기다려요','listen'],
 ['내 차례를 기다려요','누구 차례인지 확인해요|내 차례까지 기다려요','wait'],
 ['친구에게 양보해요','친구에게 물건을 건네요|다음 차례를 기다려요','give'],
 ['함께 놀이해요','같이 놀자고 물어요|번갈아 놀이해요','play'],
 ['먼저 물어봐요','사용해도 되는지 물어요|대답을 기다려요','help'],
 ['친구의 기분을 살펴요','표정을 살펴요|괜찮은지 물어요','care'],
 ['미안하다고 말해요','어떤 일이 있었는지 생각해요|미안해라고 말해요','talk'],
 ['잠깐 멈춰요','손과 발을 멈춰요|잠시 생각해요','stop'],
 ['깊게 숨을 쉬어요','배에 손을 얹어요|천천히 숨을 내쉬어요','breath'],
 ['천천히 숫자를 세어요','손가락을 펴요|하나씩 다섯까지 세어요','count'],
 ['내 기분을 말해요','내 마음을 알아봐요|말로 표현해요','feel'],
 ['잠깐 쉬어요','쉬고 싶다고 말해요|편안한 곳에서 쉬어요','rest'],
 ['작은 목소리로 말해요','목소리를 낮춰요|친구에게 말해요','quiet'],
 ['손을 안전하게 사용해요','손을 내 몸 가까이 두어요|필요하면 말로 부탁해요','hands'],
 ['다시 시작해요','마음을 가라앉혀요|활동을 다시 시작해요','start'],
 ['준비물을 챙겨요','필요한 준비물을 확인해요|가방에서 꺼내요','bag'],
 ['물건을 정리해요','사용한 물건을 모아요|정리해요','tidy'],
 ['제자리에 넣어요','보관할 곳을 확인해요|물건을 넣어요','tidy'],
 ['복도에서 걸어요','천천히 걸어요|친구가 지나갈 공간을 남겨요','walk'],
 ['차례대로 줄을 서요','친구 뒤에 서요|차례를 기다려요','wait'],
 ['손을 깨끗이 씻어요','비누로 손을 문질러요|물로 헹궈요','wash'],
 ['손가락을 깨끗하게 관리해요','손을 안전하게 두어요|필요하면 손을 씻어요','hands'],
 ['쓰레기를 버려요','쓰레기를 주워요|쓰레기통에 넣어요','bin'],
 ['먼저 생각해요','잠깐 멈춰요|어떤 행동을 할지 생각해요','think'],
 ['내가 원하는 것을 말해요','원하는 것을 생각해요|말로 부탁해요','talk'],
 ['싫어요라고 말해요','싫은 마음을 알아봐요|싫어요라고 말해요','stop'],
 ['친구가 싫다고 하면 멈춰요','친구의 말을 들어요|한 걸음 물러나요','space'],
 ['다른 방법을 찾아요','잠깐 멈춰요|다른 방법으로 해 봐요','play'],
 ['선생님에게 알려요','선생님에게 다가가요|상황을 말해요','help'],
 ['스스로 확인해요','약속 그림을 봐요|오늘의 모습을 선택해요','check'],
 ['오늘의 약속을 정해요','그림을 살펴봐요|실천할 약속을 골라요','check']
];
function v5Art(kind){
 const p=(x,y,c='#78a9d7',pose='')=>`<g stroke="#354d60" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M${x-12} ${y+72}v32m24-32v32" stroke-width="10"/><rect x="${x-25}" y="${y+24}" width="50" height="55" rx="16" fill="${c}"/><circle cx="${x}" cy="${y}" r="25" fill="#ffd8b8"/><path d="M${x-24} ${y-4}q-4 -30 25 -28q27 1 24 27q-19 -2 -25 -15q-10 14 -24 16" fill="#493f38"/><circle cx="${x-8}" cy="${y+2}" r="2" fill="#354d60"/><circle cx="${x+8}" cy="${y+2}" r="2" fill="#354d60"/><path d="M${x-7} ${y+12}q7 5 14 0" fill="none"/><path d="M${x-23} ${y+34}l-15 26M${x+23} ${y+34}${pose==='raise'?'l15 -42':'l15 26'}" stroke="#ffd8b8" stroke-width="12"/></g>`;
 const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${c}" stroke="#354d60" stroke-width="3"/>`;
 const speech=(x,y,c='#fff')=>`<path d="M${x} ${y}h64q12 0 12 12v24q0 12-12 12h-28l-14 12 2-12h-24q-12 0-12-12v-24q0-12 12-12z" fill="${c}" stroke="#354d60" stroke-width="3"/><path d="M${x+8} ${y+24}h38" stroke="#526f82" stroke-width="5" stroke-linecap="round"/>`;
 const desk=()=>rect(62,153,196,42,'#d9ba91')+rect(112,137,96,33,'#fff')+'<path d="M160 140v26m-35-19h23m24 0h23" stroke="#7996b3" stroke-width="3"/>';
 let a='';
 switch(kind){
 case 'sit':a=rect(133,87,55,93,'#e6ab68')+p(160,68)+rect(130,153,60,12,'#e6ab68');break;
 case 'study':case 'start':a=p(160,65,'#78a9d7')+desk()+(kind==='start'?'<path d="M211 143l28-32" stroke="#e9a14f" stroke-width="8" stroke-linecap="round"/>':'');break;
 case 'listen':a=p(80,100)+p(240,77,'#8bbc9c')+speech(118,25);break;
 case 'raise':case 'help':a=p(100,82,'#78a9d7','raise')+(kind==='help'?p(250,82,'#8bbc9c')+speech(140,30):desk());break;
 case 'talk':case 'care':case 'feel':case 'quiet':a=p(75,100)+p(245,100,'#8bbc9c')+speech(124,18,kind==='care'?'#ffe0e3':'white');if(kind==='feel')a+='<path d="M159 39c-11-14-25 8 0 22 25-14 11-36 0-22" fill="#e9899b"/>';break;
 case 'wait':a=p(60,105)+p(157,105,'#8bbc9c')+p(254,105,'#e9b575')+'<circle cx="160" cy="32" r="25" fill="white" stroke="#354d60" stroke-width="3"/><path d="M160 13v19l12 9" stroke="#354d60" stroke-width="4" fill="none"/>';break;
 case 'give':case 'play':a=p(72,83)+p(244,83,'#8bbc9c')+rect(129,125,61,42,'#eeb876')+(kind==='play'?rect(152,100,32,27,'#9ac9da'):'<path d="M100 145h35m85 0h-30" stroke="#354d60" stroke-width="4"/>');break;
 case 'stop':case 'space':a=p(85,96)+p(247,96,'#8bbc9c')+'<path d="M145 109v-35q0-8 7-8t7 8v15-35q7-12 14 0v33-25q7-12 14 0v28-15q7-10 14 1v38q0 35-29 35t-32-28l-12-18q-4-12 5-14z" fill="#ffd8b8" stroke="#354d60" stroke-width="3"/>';break;
 case 'breath':a=p(160,83)+ '<path d="M110 140q30 22 45 4m55-4q-30 22-45 4" fill="none" stroke="#ffd8b8" stroke-width="13" stroke-linecap="round"/><path d="M204 87q32-18 61-2m-60 14q35-10 63 4" fill="none" stroke="#8bbbd5" stroke-width="4" stroke-linecap="round"/>';break;
 case 'count':case 'hands':a=p(95,95)+ '<path d="M174 167v-56q0-15 10-15v32-65q12-15 20 0v50-63q12-14 20 0v63-48q12-12 20 0v54-27q12-10 20 0v48q0 39-44 39z" fill="#ffd8b8" stroke="#354d60" stroke-width="3"/>';break;
 case 'rest':a=rect(70,120,180,67,'#b7d8cb')+p(160,78,'#8bbc9c');break;
 case 'bag':case 'tidy':a=p(75,87)+rect(170,94,100,97,'#a1c5e7')+rect(186,137,68,38,'#e8f3fc')+rect(140,47,50,57,'#fff');break;
 case 'walk':a=p(112,80)+p(242,80,'#8bbc9c')+'<path d="M22 196h276M25 182h270" stroke="#9fb4c3" stroke-width="4"/>';break;
 case 'wash':return v4AutoPicture('손 씻기');
 case 'bin':a=p(80,85)+rect(182,119,75,85,'#94c4ae')+rect(175,111,89,13,'#6a9e86')+'<path d="M139 88l34 37" stroke="#354d60" stroke-width="3"/><rect x="130" y="70" width="23" height="27" rx="4" fill="#fff" stroke="#354d60" stroke-width="3"/>';break;
 case 'think':a=p(160,100)+speech(118,14);break;
 case 'check':a=p(75,85)+rect(158,28,125,163,'#fff')+'<path d="M175 70l9 9 15-19m-24 49 9 9 15-19m-24 49 9 9 15-19" stroke="#519b73" stroke-width="5" fill="none"/><path d="M210 72h48m-48 39h48m-48 39h48" stroke="#9eb2c2" stroke-width="4"/>';break;
 default:return v4AutoPicture('공부');
 }
 return `<svg class="v5-art" viewBox="0 0 320 220" role="img" aria-label="행동 그림"><rect width="320" height="220" rx="20" fill="#f0f7fa"/>${a}</svg>`;
}
function v5CardArt(id){return v5Art(V5[id]?.[2]||'study')}
function v5Goal(id){const x=V5[id];return {cardId:id,text:x[0],steps:x[1].split('|'),image:'',stepImages:[]}}
function v5Find(t){return V5.findIndex(x=>x[0]===t)}
const v5OldPic=v4AutoPicture;
function v5Picture(t){let id=v5Find(t);return id>=0?v5CardArt(id):v5OldPic(t)}
function v5GoalPicture(g,s){return v4Img(g?.image)|| (Number.isInteger(g?.cardId)?v5CardArt(g.cardId):v5Picture(g?.text||s?.promise||''))}
const v5Record=record;
record=function(i,w=week){const sid=db.students[i].id,created=!db.weeks[w]?.[sid],r=v5Record(i,w);if(created){const prior=Object.keys(db.weeks).filter(k=>k<w&&db.weeks[k]?.[sid]).sort().reverse().find(k=>db.weeks[k][sid].goals?.length||db.weeks[k][sid].confirmedNextGoals?.length);if(prior){const p=db.weeks[prior][sid];r.goals=JSON.parse(JSON.stringify(p.confirmedNextGoals?.length?p.confirmedNextGoals:p.goals));r.promise=r.goals.map(g=>g.text).join(' / ');r.how=r.goals.flatMap(g=>g.steps||[]).join('\n');}}return r;};
function v5Check(r,w,j){const a=r.dailyChecks?.[v4Date(w,j)];return !!a&&Object.keys(a.responses||{}).length>0;}
function v5Score(i,j,v){const r=record(i);r.teacher4??=[null,null,null,null,null];r.scoreV5??=[false,false,false,false,false];r.scoreV5[j]=true;r.teacher4[j]=v===''?null:Number(v);v5Recalc(r,week,j);save();render();}
function v5Recalc(r,w,j){if(!r.scoreV5?.[j])return;let t=r.teacher4[j];r.scores[j]=t==null?null:t+(v5Check(r,w,j)?1:0);}
function v5Bonus(i,j,v){const r=record(i);r.plus[j]=Math.max(0,Math.min(99,Number(v)||0));save();render();}
function v5Text(i,k,v){record(i)[k]=v;save();}
function v5Note(i,j,v){const r=record(i);r.publicNotes??=['','','','',''];r.publicNotes[j]=v;save();}
let v5Picker=null,v5Category=0,v5Query='',v5Detailed=false;
const v5Categories=['수업·학습','친구 관계','감정 조절','학교생활','문제 해결'];
function v5OpenPicker(i,field){v5Picker={i,field};v5Category=0;v5Query='';render();}
function v5Pick(id){const {i,field}=v5Picker,r=record(i),s=db.students[i];if(field==='goals'||field==='nextGoals'){let a=field==='goals'?(r.goals||[]):(r.nextGoals||[]).filter(g=>g.text.trim());if(a.some(g=>g.cardId===id))a=a.filter(g=>g.cardId!==id);else if(a.length>=2){toast('최대 두 가지를 선택해 주세요. 먼저 기존 목표를 삭제할 수 있어요.');return;}else a.push(v5Goal(id));r[field]=a;if(field==='goals'&&a.length){r.promise=a.map(g=>g.text).join(' / ');r.how=a.flatMap(g=>g.steps).join('\n');}if(field==='nextGoals'){r.selectedNextGoals=[];r.next=a.map(g=>g.text).join('\n');}}else{const key=field+'Cards';r[key]??=[];const at=r[key].indexOf(id);if(at>=0)r[key].splice(at,1);else r[key].push(id);}save();render();}
function v5Remove(i,field,j){const r=record(i);r[field].splice(j,1);if(field==='goals'&&r.goals.length){r.promise=r.goals.map(x=>x.text).join(' / ');r.how=r.goals.flatMap(x=>x.steps||[]).join('\n');}if(field==='nextGoals'){r.selectedNextGoals=[];r.next=r.nextGoals.map(x=>x.text).join('\n');}save();render();}
function v5PickerHtml(){if(!v5Picker)return '';const {i,field}=v5Picker,r=record(i),active=field==='goals'||field==='nextGoals'?(r[field]||[]).map(g=>g.cardId):r[field+'Cards']||[];return `<div class="v5-overlay"><section class="panel v5-library"><div class="row between"><h2>행동 그림 카드 · 40종</h2><button class="primary" onclick="v5Picker=null;render()">선택 완료</button></div><div class="row">${v5Categories.map((c,j)=>`<button class="${v5Category===j?'active':''}" onclick="v5Category=${j};v5Query='';render()">${c}</button>`).join('')}</div><input placeholder="행동 검색 후 Enter" value="${esc(v5Query)}" onchange="v5Query=this.value;render()"><div class="v5-cardgrid">${V5.map((x,j)=> (v5Query?x[0].includes(v5Query):Math.floor(j/8)===v5Category)?`<button class="v5-pick ${active.includes(j)?'chosen':''}" onclick="v5Pick(${j})">${v5CardArt(j)}<strong>${esc(x[0])}</strong>${active.includes(j)?'선택됨':''}</button>`:'').join('')}</div></section></div>`;}
function v5Chips(r,i,field){const list=field==='goals'||field==='nextGoals'?(r[field]||[]).filter(g=>g.text.trim()):(r[field+'Cards']||[]).map(v5Goal);return `<div class="v5-minicards">${list.map((g,j)=>`<div>${v5GoalPicture(g)}<b>${esc(g.text)}</b><button onclick="v5Remove(${i},'${field==='goals'||field==='nextGoals'?field:field+'Cards'}',${j})">삭제</button></div>`).join('')}</div>`;}
const v5OldEdit=edit;
edit=function(){const i=selected,s=db.students[i],r=record(i);if(v5Detailed)return `<section class="panel"><button onclick="v5Detailed=false;render()">← 간편 입력으로</button></section>`+v5OldEdit();return `<section class="panel"><div class="row between"><h2>${esc(s.name)} · 빠른 기록</h2><button onclick="v5Detailed=true;render()">기존 상세 편집</button></div><div class="row">${db.students.map((a,j)=>`<button class="${j===i?'active':''}" onclick="switchStudent(${j})">${esc(a.name)}</button>`).join('')}</div><div class="v5-section"><h3>이번 주 약속</h3><p>${esc(r.promise)}</p>${v5Chips(r,i,'goals')}<button onclick="v5OpenPicker(${i},'goals')">그림으로 목표 선택</button></div><div class="v5-section"><h3>잘한 행동</h3>${v5Chips(r,i,'positive')}<button class="green" onclick="v5OpenPicker(${i},'positive')">칭찬 그림 선택</button><textarea placeholder="필요할 때만 한 줄 메모" onchange="v5Text(${i},'positive',this.value)">${esc(r.positive)}</textarea></div><div class="v5-section"><h3>조금 더 연습할 행동</h3>${v5Chips(r,i,'practice')}<button onclick="v5OpenPicker(${i},'practice')">연습 그림 선택</button><textarea placeholder="공유할 수 있는 긍정적인 표현" onchange="v5Text(${i},'practice',this.value)">${esc(r.practice)}</textarea></div><div class="v5-section"><h3>다음 주 목표 (선택 사항)</h3><p class="hint">선택하지 않으면 기존 목표를 이어갑니다.</p>${v5Chips(r,i,'nextGoals')}<button onclick="v5OpenPicker(${i},'nextGoals')">다음 목표 그림 선택</button></div><div class="v5-section"><h3>특별한 사회성 이야기 (선택)</h3><label>그림 추가<input type="file" multiple accept="image/png,image/jpeg,image/webp" onchange="attachStories(this.files)"></label>${storyImages(r).filter(validImage).map((img,j)=>`<div class="row">${v4Img(img,'v5-storythumb')}<button onclick="deleteStory(${j})">삭제</button></div>`).join('')}</div><div class="v5-section"><h3>교사만 보는 메모</h3><textarea onchange="v5Text(${i},'privateMemo',this.value)">${esc(r.privateMemo||'')}</textarea></div><button onclick="tab('home')">전체 점수 입력으로</button></section>${v5PickerHtml()}`;};
function v5Row(i){const r=record(i),s=db.students[i];return `<tr><th><button onclick="selected=${i};v5Detailed=false;tab('edit')">${esc(s.name)}</button></th>${DAYS.map((d,j)=>`<td><select aria-label="${esc(s.name)} ${d} 교사점수" onchange="v5Score(${i},${j},this.value)"><option value="">${r.scoreV5?.[j]?'미입력':r.scores[j]!=null?'기존 '+r.scores[j]+'점':'미입력'}</option>${[0,1,2,3,4].map(n=>`<option value="${n}" ${r.scoreV5?.[j]&&r.teacher4?.[j]===n?'selected':''}>${n}</option>`).join('')}</select><small>자기점검 ${v5Check(r,week,j)?'+1':'–'}</small><label class="v5-bonus">칭찬 +<input type="number" min="0" max="99" value="${r.plus[j]||0}" onchange="v5Bonus(${i},${j},this.value)"></label></td>`).join('')}<td><strong class="v5-total-sm">${weekTotal(r)}</strong><button onclick="selected=${i};tab('edit')">기록</button></td></tr>`;}
home=function(){return `<section class="panel"><div class="row between"><h2>해오름반 · 이번 주 빠른 점수 입력</h2><button class="primary" onclick="startPresent()">TV 성장 돌아보기</button></div><p class="hint">교사 0~4점 + 자기점검 참여 1점 = 하루 5점. 기존 점수는 수정하지 않으면 그대로 유지됩니다. 금요일 이후 입력하지 않은 날은 미기록입니다.</p><div class="v5-tablewrap"><table class="v5-table"><thead><tr><th>학생</th>${DAYS.map(d=>'<th>'+d+'</th>').join('')}<th>총점</th></tr></thead><tbody>${db.students.map((_,i)=>v5Row(i)).join('')}</tbody></table></div><div class="row"><button class="green" onclick="tab('dailyMenu')">공용 태블릿 자기점검</button><button onclick="cloudPush(true)">지금 클라우드 저장</button><button onclick="tab('settings')">저장·백업 설정</button></div></section><section class="panel"><h2>금요일 함께 돌아볼 학생</h2><div class="row">${db.students.map((s,i)=>`<label class="choice"><input type="checkbox" style="width:auto" ${db.attendance[i]?'checked':''} onchange="toggleAttend(${i},this.checked)"> ${esc(s.name)}</label>`).join('')}</div></section>`;};
const v5OldDailySave=v4DailySave;
v4DailySave=function(){const w=monday(v4DailyDate),j=Array.from({length:5},(_,k)=>v4Date(w,k)).indexOf(v4DailyDate);if(j<0){toast('월~금에 자기점검을 해요.');return;}v5OldDailySave();if(v4DailyDone){v5Recalc(record(v4DailyStudent,w),w,j);save();render();}};
v4Daily=function(){const i=v4DailyStudent,s=db.students[i],r=record(i,monday(v4DailyDate)),gs=v4Goals(r,s).slice(0,2);return `<section class="panel v4-present"><div class="v4-top"><button onclick="tab('dailyMenu')">← 이름 선택</button><b>${esc(s.name)} · 오늘의 자기점검</b></div>${v4DailyDone?'<div class="v4-body"><h1>오늘 나의 모습을 돌아보았어요!</h1><div class="v4-total">+1점</div><p>솔직하게 생각해 본 노력을 칭찬해요.</p><button class="primary v4-save" onclick="tab(\'dailyMenu\')">완료 · 다음 친구</button></div>':`<h1>오늘 약속을 실천했나요?</h1>${gs.map((g,j)=>`<div class="v4-dailygoal">${v5GoalPicture(g,s)}<div class="v4-big">${esc(g.text)}</div>${v4Answers(v4DailyResponse[j],`v4DailySelect(${j},{k})`)}</div>`).join('')}<button class="primary v4-save" onclick="v4DailySave()">오늘의 자기평가 완료</button>`}</section>`;};
v4DailyMenu=function(){return `<section class="panel v4-present"><h1>내 이름을 선택해요</h1><p class="hint">교사 감독 아래 공용 태블릿에서 한 명씩 사용합니다. 오늘 점검은 한 번만 점수에 반영됩니다.</p><div class="grid3">${db.students.map((s,i)=>`<button class="v4-student" onclick="v4OpenDaily(${i})"><strong>${esc(s.name)}</strong><small>${db.weeks[monday(v4Today())]?.[s.id]?.dailyChecks?.[v4Today()]?'✓ 오늘 완료':'점검하기'}</small></button>`).join('')}</div><button onclick="tab('home')">교사 화면으로</button></section>`;};
v4QuestionList=(r,s)=>v4Goals(r,s).slice(0,2).map(g=>g.text);
v4Choices=function(r){const a=(r.nextGoals||[]).filter(g=>g.text.trim());if(a.length)return a;const i=presentPeople[presentIdx]??selected;return v4Goals(r,db.students[i]).slice(0,2);};
const v5OldRecall=v4Recall;
function v5DayPoint(r,j){return r.scores[j]==null?'—':r.scores[j]+(r.plus[j]?' +'+r.plus[j]:'')}
function v5Feedback(r,key){const ids=r[key+'Cards']||[],txt=lines(r[key]);return `<div class="v5-feedbackcards">${ids.map(id=>`<div>${v5CardArt(id)}<strong>${esc(V5[id][0])}</strong></div>`).join('')}${txt.map(t=>`<div>${v5Picture(t)}<strong>${esc(t)}</strong></div>`).join('')}</div>`;}
const v5OldPresent=present;
present=function(){if(!presentPeople.length)presentPeople=db.students.map((_,i)=>i).filter(i=>db.attendance[i]);if(!presentPeople.length)return '<section class="panel">발표할 학생을 선택해 주세요.</section>';const {i,s,r}=v4Current(),goals=v4Goals(r,s),prev=db.weeks[lastWeek()]?.[s.id],choices=v4Choices(r),sel=v4Selected(r,s);let html='';
 if(reviewStage===0)html=`<h1>이번 주 나의 약속은?</h1><p class="v4-speaking">먼저 생각하고 말해 봐요!</p>${v4Reveal?`<div class="v5-feedbackcards">${goals.map(g=>`<div>${v5GoalPicture(g,s)}<strong>${esc(g.text)}</strong></div>`).join('')}</div>`:'<button class="primary v4-save" onclick="v4Recall(\'hint\')">약속 그림 확인</button>'}`;
 if(reviewStage===1)html=`<h1>나는 약속을 잘 지켰나요?</h1>${v5GoalPicture(goals[v4Question],s)}<div class="v4-big">${esc(goals[v4Question]?.text||r.promise)}</div>${v4Answers(r.v4SelfAnswers?.[v4Question],'v4Self')}`;
 if(reviewStage===2)html=`<h1>이번 주 나의 노력 점수</h1><div class="v4-total">${weekTotal(r)}</div><div class="v4-daygrid">${DAYS.map((d,j)=>`<div><b>${d}</b><strong>${v5DayPoint(r,j)}</strong><small>${v5Check(r,week,j)?'자기점검 ✓':''}</small></div>`).join('')}</div><p class="v4-caption">지난주 ${weekTotal(prev)} · 기본 25점 + 특별 칭찬</p><div class="positive"><h2>이번 주 잘한 행동</h2>${v5Feedback(r,'positive')||''}</div>`;
 if(reviewStage===3)html=`<h1>잘한 점과 다음에 연습할 점</h1><div class="v4-daygrid">${DAYS.map((d,j)=>`<button class="${v4Day===j?'active':''}" onclick="v4Day=${j};render()">${d}<strong>${v5DayPoint(r,j)}</strong></button>`).join('')}</div><p class="v4-big">${esc(r.publicNotes?.[v4Day]||'이날의 노력을 함께 이야기해요.')}</p><div class="positive"><h2>잘한 행동</h2>${v5Feedback(r,'positive')}</div><div class="practice"><h2>조금 더 연습해요</h2>${v5Feedback(r,'practice')}</div><p class="hint">친구의 노력에 박수! 다음 행동을 함께 생각해요.</p>`;
 if(reviewStage===4)html=`<h1>다음 주에도 도전할 약속을 골라요</h1><div class="v4-goals">${choices.map((g,j)=>`<button class="v4-goal ${(r.selectedNextGoals||[]).includes(j)?'chosen':''}" onclick="v4GoalToggle(${j})">${v5GoalPicture(g,s)}<strong>${esc(g.text)}</strong></button>`).join('')}</div>`;
 if(reviewStage===5){const g=sel[v4Step]||choices[0],imgs=storyImages(r).filter(validImage);html=`<h1>이렇게 실천해요!</h1><div class="v4-big">${esc(g?.text||r.promise)}</div><div class="v4-steps">${(g?.steps||[]).map((t,j)=>`<div>${v4Img(g.stepImages?.[j])||v5Picture(t)}<strong>${j+1}. ${esc(t)}</strong></div>`).join('')}</div>${imgs.length?`<div class="v4-story"><h2>특별한 사회성 이야기</h2>${v4Img(imgs[v4ImagePage%imgs.length])}<button onclick="v4ImagePage++;render()">다음 그림 (${v4ImagePage%imgs.length+1}/${imgs.length})</button></div>`:''}`;}
 if(reviewStage===6)html=`<h1>나는 할 수 있어요!</h1><div class="v5-feedbackcards">${(sel.length?sel:choices).map(g=>`<div>${v5GoalPicture(g,s)}<strong>${esc(g.text)}</strong></div>`).join('')}</div><div class="v4-big">다음 주에 이렇게 실천할 거예요!</div>`;
 return `<section class="panel v4-present"><div class="v4-top"><button onclick="tab('home')">종료</button><b>${esc(s.name)} · ${presentIdx+1}/${presentPeople.length}</b><button onclick="tryFullscreen()">전체 화면</button></div><div class="v4-progress"><b>${reviewStage+1}/7 ${v4Stages[reviewStage]}</b></div><div class="v4-body">${html}</div><div class="v4-nav"><button onclick="v4Nav(-1)">◀ 이전</button><button onclick="v5Pause()">잠깐 쉬기 / 다음 친구</button><button class="primary" onclick="v4Nav(1)">${reviewStage===6?'다짐 완료 · 다음 친구':'다음'} ▶</button></div></section>`;
};
function v5Pause(){if(!confirm('잠시 쉬고 다음 친구로 넘어갈까요? 현재 기록은 남아 있어요.'))return;presentIdx++;reviewStage=0;v4Reset();if(presentIdx>=presentPeople.length){presentPeople=[];presentIdx=0;tab('finish');}else render();}
const v5Nav=v4Nav;
v4Nav=function(d){if(d>0&&reviewStage===4){const {r}=v4Current();if(!v4Selected(r).length){r.selectedNextGoals=v4Choices(r).slice(0,2).map((_,j)=>j);}}v5Nav(d);};
const v5BaseSettings=settings;
settings=function(){return v5BaseSettings().replace(/<section class="panel"><h2>학생 전용 태블릿 연결[\s\S]*?<\/section>$/,'')+`<section class="panel"><h2>공용 태블릿 이용 안내</h2><p>교사 계정에서 자기점검 화면을 열어 한 학생씩 이용합니다. 교사 감독용 모드이며, 학생에게 교사 계정 비밀번호를 알려 주지 마세요.</p><button class="primary" onclick="tab('dailyMenu')">공용 태블릿 자기점검</button></section>`;};
const v5OldRender=render;
render=function(){v5OldRender();if(mode==='edit'&&!v5Detailed){const r=record(selected);const a=document.querySelector('#app .panel');if(a){a.insertAdjacentHTML('beforeend',`<div class="v5-section"><h3>요일별 공유할 메모 (선택)</h3>${DAYS.map((d,j)=>`<label>${d}<input value="${esc(r.publicNotes?.[j]||'')}" onchange="v5Note(${selected},${j},this.value)" placeholder="공개 가능한 짧은 표현"></label>`).join('')}</div>`);}}if(mode==='daily'||mode==='dailyMenu')document.body.classList.add('v5-daily');else document.body.classList.remove('v5-daily');};
document.head.insertAdjacentHTML('beforeend',`<style>
.v5-tablewrap{overflow:auto}.v5-table{border-collapse:collapse;width:100%;min-width:760px}.v5-table th,.v5-table td{border-bottom:1px solid #dfe8ef;padding:9px;text-align:center}.v5-table td small{display:block;font-size:12px;color:#35664c;margin:4px}.v5-table select{font-size:20px;font-weight:800;padding:7px;min-width:66px}.v5-bonus{display:flex;align-items:center;justify-content:center;font-size:12px;gap:3px}.v5-bonus input{width:49px;padding:5px}.v5-total-sm{display:block;font-size:23px;color:#2459a1}.v5-section{margin:14px 0;padding:14px;border:1px solid #dce7ee;border-radius:14px}.v5-section h3{margin:0 0 10px}.v5-section textarea{margin-top:8px}.v5-section label{display:block;margin:5px 0}.v5-overlay{position:fixed;inset:0;background:#22394b88;z-index:999;display:flex;justify-content:center;align-items:center;padding:16px}.v5-library{width:min(960px,100%);max-height:90vh;overflow:auto}.v5-cardgrid,.v5-feedbackcards{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:12px;margin:12px 0}.v5-cardgrid{grid-template-columns:repeat(4,minmax(0,1fr))}.v5-pick{background:#fff;border:2px solid #dce7ee;padding:8px;display:grid;gap:6px}.v5-pick.chosen,.v4-goal.chosen{border-color:#38875c;background:#e6f4e9}.v5-art{display:block;width:100%;max-width:370px;height:auto;margin:auto;border-radius:12px}.v5-minicards{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.v5-minicards>div{width:140px;border:1px solid #dbe8ee;border-radius:12px;padding:6px;text-align:center}.v5-minicards button{padding:4px;font-size:12px}.v5-storythumb{width:120px;max-height:100px;object-fit:contain}.v5-feedbackcards>div{background:#fff;border:1px solid #cddfe8;border-radius:16px;padding:10px;display:grid;align-content:start;gap:8px;font-size:clamp(20px,2.4vw,33px);text-align:center}.v4-body .v5-art{max-height:27vh}.v4-body .positive h2,.v4-body .practice h2{font-size:clamp(22px,2.8vw,38px);margin:4px}.v4-body .v5-feedbackcards{margin:8px 0}.v5-daily .header,.v5-daily .tabs,.v5-daily .weekbar{display:none!important}.v5-daily .v4-student{font-size:30px;min-height:105px}.v5-daily .v4-student small{font-size:16px}.v4-answer{min-height:78px}.v5-daily .v4-dailygoal .v5-art{max-width:250px}.v5-daily .v4-dailygoal{margin-bottom:12px}@media(max-width:650px){.v5-cardgrid{grid-template-columns:repeat(2,minmax(0,1fr))}}
</style>`);

// Keep the existing account-scoped manifest and immutable chunks. Never replace
// unsynced local data with remote data silently; only auto-pull known clean data.
function v5Owner(){try{return localStorage.getItem('haeoreum_v5_owner')||''}catch(e){return ''}}
function v5SetOwner(uid){try{localStorage.setItem('haeoreum_v5_owner',uid)}catch(e){}}
function v5Revision(uid){try{return localStorage.getItem('haeoreum_v5_revision_'+uid)}catch(e){return null}}
function v5SetRevision(uid,rev){try{localStorage.setItem('haeoreum_v5_revision_'+uid,rev||'')}catch(e){}}
function v5Pending(uid,on){try{if(on)localStorage.setItem('haeoreum_v5_pending_'+uid,'yes');else localStorage.removeItem('haeoreum_v5_pending_'+uid)}catch(e){}}
function v5IsPending(uid){try{return localStorage.getItem('haeoreum_v5_pending_'+uid)==='yes'}catch(e){return true}}
function v5Normalized(obj){const x=JSON.parse(JSON.stringify(obj));delete x.savedAt;return JSON.stringify(x)}
async function v5ReadRemote(m){const data=m.data();if(!Array.isArray(data.chunks)||data.chunks.length>10000)throw Error('기록 형식 오류');let p=[];for(let i=0;i<data.chunks.length;i+=20){const rows=await Promise.all(data.chunks.slice(i,i+20).map(id=>chunkRef(id).get({source:'server'})));p.push(...rows.map(x=>{if(!x.exists)throw Error('기록 일부가 없습니다.');return x.data().text}));}const obj=JSON.parse(p.join(''));if(!validateCloud(obj))throw Error('기록 확인 실패');return obj;}
const v5OriginalPush=cloudPush,v5OriginalPull=cloudPull;
cloudPush=async function(manual=false){
 if(cloudUser&&v5Owner()&&v5Owner()!==cloudUser.uid){cloudMessage('⚠ 다른 계정의 기기 기록입니다. 먼저 백업한 뒤 원래 계정으로 로그인하세요.');return;}
 if(cloudUser&&!cloudReady&&cloudRevision!==null&&v5Revision(cloudUser.uid)===cloudRevision&&v5IsPending(cloudUser.uid))cloudReady=true;
 await v5OriginalPush(manual);
 if(cloudReady&&cloudUser){v5SetOwner(cloudUser.uid);v5SetRevision(cloudUser.uid,cloudRevision);if(!cloudDirty)v5Pending(cloudUser.uid,false);}
};
cloudPull=async function(automatic=false){
 if(cloudUser&&v5Owner()&&v5Owner()!==cloudUser.uid){cloudMessage('⚠ 다른 계정의 기기 기록입니다. 원래 계정으로 로그인하세요.');return;}
 if(!automatic&&cloudUser&&v5IsPending(cloudUser.uid)){alert('이 기기에 아직 저장되지 않은 변경이 있습니다. 먼저 전체 백업을 내려받아 보관하세요. 필요한 경우 백업 후 다시 로그인하여 기록을 확인하세요.');return;}
 await v5OriginalPull(automatic);
 if(cloudReady&&cloudUser){v5SetOwner(cloudUser.uid);v5SetRevision(cloudUser.uid,cloudRevision);v5Pending(cloudUser.uid,false);}
};
cloudInit=function(){
 if(cloudInitPromise)return cloudInitPromise;
 cloudInitPromise=loadSDK().then(()=>{const app=firebase.initializeApp(firebaseConfig,'haeoreum');cloudAuth=app.auth();cloudStore=app.firestore();
 cloudAuth.onAuthStateChanged(async user=>{
 clearTimeout(cloudTimer);cloudUser=user;cloudReady=false;cloudRevision=null;cloudDirty=false;
 if(!user){cloudMessage('로그인 전 · 이 기기에만 저장');return;}
 if(v5Owner()&&v5Owner()!==user.uid){cloudMessage('⚠ 다른 교사 계정의 기기 기록입니다. 원래 계정으로 로그인하세요.');return;}
 cloudMessage('로그인됨 · 클라우드 기록 확인 중');
 try{
 const m=await manifest().get({source:'server'});if(cloudUser?.uid!==user.uid)return;
 cloudRevision=m.exists?m.data().rev:null;const uid=user.uid,marker=localStorage.getItem('haeoreum_synced_'+uid),pending=v5IsPending(uid);
 if(!m.exists){v5SetOwner(uid);cloudReady=true;cloudDirty=true;v5Pending(uid,true);await cloudPush();return;}
 const remote=await v5ReadRemote(m);if(cloudUser?.uid!==uid)return;
 if(v5Normalized(remote)===v5Normalized(db)||(!pending&&(v5Revision(uid)!==null||v5Pristine()||marker===await hashText(JSON.stringify(db))))){
 await cloudPull(true);return;}
 if(v5Revision(uid)===cloudRevision&&pending){cloudReady=true;cloudDirty=true;await cloudPush();return;}
 // A new device or older build may have meaningful records but no revision.
 // Leave both untouched and show an explicit recovery path.
 cloudMessage('⚠ 기기와 클라우드에 서로 다른 기록이 있습니다. 설정에서 백업 후 안전하게 복구하세요.');
 }catch(e){cloudMessage('⚠ 클라우드 연결 실패 · 기기 기록 유지: '+e.message);}
 });
 }).catch(e=>{cloudInitPromise=null;cloudMessage('연결 실패: '+e.message);throw e;});return cloudInitPromise;
};
const v5SaveLocal=localSave;
function v5Pristine(){return isPristine()&&Object.values(db.weeks).every(w=>Object.values(w).every(r=>!Object.keys(r.dailyChecks||{}).length&&!r.goals?.length&&!r.nextGoals?.some(g=>g.text)&&!r.positiveCards?.length&&!r.practiceCards?.length&&!r.privateMemo&&!r.publicNotes?.some(Boolean)));}
save=function(){const ok=v5SaveLocal(),owner=v5Owner();if(!cloudUser&&owner)v5Pending(owner,true);if(cloudUser&&(!owner||owner===cloudUser.uid)){v5SetOwner(cloudUser.uid);v5Pending(cloudUser.uid,true);cloudDirty=true;if(cloudReady){cloudMessage('☁ 변경 사항 저장 중…');clearTimeout(cloudTimer);cloudTimer=setTimeout(()=>cloudPush(),350);}else cloudMessage('⚠ 기기에 저장됨 · 클라우드 연결 확인 필요');}return ok;};
// Safe recovery: upload neither side until the teacher has downloaded local
// backup and explicitly chosen which conflicting records to keep.
async function v5Recover(){
 if(!cloudUser||cloudBusy||v5Owner()&&v5Owner()!==cloudUser.uid){alert('먼저 동일한 교사 계정으로 로그인하세요.');return;}
 if(!confirm('이 기기의 전체 기록을 먼저 JSON 파일로 백업합니다. 계속하시겠어요?'))return;
 exportJSON();
 try{const m=await manifest().get({source:'server'});if(!m.exists){cloudRevision=null;cloudReady=true;await cloudPush();return;}
 const remote=await v5ReadRemote(m);const merged=JSON.parse(JSON.stringify(remote));let conflicts=0,added=0;
 for(const [w,students] of Object.entries(db.weeks||{})){merged.weeks[w]??={};for(const [sid,r] of Object.entries(students)){if(!merged.weeks[w][sid]){merged.weeks[w][sid]=r;added++;}else if(JSON.stringify(merged.weeks[w][sid])!==JSON.stringify(r)){conflicts++;}}}
 if(!confirm('클라우드에 있는 기록을 우선 보존하고, 이 PC에만 있는 주차·학생 기록 '+added+'개를 함께 저장할까요? 서로 다른 기록 '+conflicts+'개는 다운로드한 백업에 보존됩니다. 이름과 설정은 클라우드 기준을 유지합니다.'))return;
 db=merged;cloudRevision=m.data().rev;cloudReady=true;v5SetOwner(cloudUser.uid);v5SetRevision(cloudUser.uid,cloudRevision);save();await cloudPush();render();
 }catch(e){alert('복구 실패: '+e.message);}
}
cloudPanel=function(){return `<section class="panel"><h2>학교·집 기록 자동 동기화</h2><p id="cloud-status" role="status">${esc(cloudStatus)}</p><p class="hint">같은 Google 계정으로 로그인하면 기록을 자동으로 불러오고 저장합니다. 다른 계정의 기록은 덮어쓰지 않습니다. PC를 끄기 전에는 '클라우드 저장 완료'를 확인해 주세요.</p><div class="row"><button class="primary" onclick="cloudLogin()">Google 로그인</button><button class="green" onclick="cloudPush(true)">지금 저장</button><button onclick="cloudPull()">클라우드 기록 가져오기</button><button onclick="v5Recover()">기록 충돌 안전 복구</button><button onclick="cloudLogout()">로그아웃</button></div></section>`;};
window.addEventListener('online',()=>{if(cloudReady&&cloudDirty)cloudPush();});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&cloudReady&&cloudDirty&&!cloudBusy)cloudPush();});

// V6: configurable weekly self-check days. Existing scores and checks are
// retained exactly; the new 5 / (4+1) scoring applies only to newly edited days.
const v6Default=[1,3];
function v6Days(){return Array.isArray(db.selfCheckDays)?db.selfCheckDays:v6Default;}
function v6Plan(w){return db.selfCheckWeeks?.[w]||{days:v6Days(),skipped:[]};}
function v6LockPlan(w){db.selfCheckWeeks??={};return db.selfCheckWeeks[w]??={days:[...v6Days()],skipped:[]};}
function v6Active(w,j){const p=v6Plan(w);return p.days.includes(j)&&!p.skipped.includes(j);}
function v6HasCheck(w,j){return Object.values(db.weeks[w]||{}).some(r=>v5Check(r,w,j));}
function v6SetDays(j,on){const a=new Set(v6Days());on?a.add(j):a.delete(j);db.selfCheckDays=[...a].sort();save();render();}
function v6PlanToggle(j,on){
 const p=v6LockPlan(week);
 if(v6HasCheck(week,j)||Object.values(db.weeks[week]||{}).some(r=>r.scores?.[j]!=null)){toast('이미 기록이 있는 요일은 변경할 수 없어요. 다음 주 기본 요일을 설정하거나 아직 평가하지 않은 날을 선택하세요.');return;}
 const a=new Set(p.days);on?a.add(j):a.delete(j);p.days=[...a].sort();save();render();
}
function v6Skip(j){
 if(v6HasCheck(week,j)){toast('이미 자기평가한 학생이 있어 이 날은 유지합니다.');return;}
 if(!confirm(DAYS[j]+'요일 자기평가를 건너뛰고 교사 평가를 5점 만점으로 바꿀까요? 이미 입력한 점수는 그대로 남습니다.'))return;
 const p=v6LockPlan(week);if(!p.skipped.includes(j))p.skipped.push(j);
 for(const r of Object.values(db.weeks[week]||{})){if(r.scoreV5?.[j]){r.teacher4[j]=r.scores[j];r.scoreV6??=[];r.scoreV6[j]=true;}}
 save();render();
}
function v6Unskip(j){if(Object.values(db.weeks[week]||{}).some(r=>r.scores?.[j]!=null)){toast('점수 기록이 있어 건너뛰기 취소를 할 수 없어요.');return;}const p=v6LockPlan(week);p.skipped=p.skipped.filter(x=>x!==j);save();render();}
v5Recalc=function(r,w,j){if(!r.scoreV5?.[j])return;const t=r.teacher4[j];const bonus=r.scoreV6?.[j]?(v6Active(w,j)&&v5Check(r,w,j)?1:0):(v5Check(r,w,j)?1:0);r.scores[j]=t==null?null:Number(t)+bonus;};
v5Score=function(i,j,v){const r=record(i),n=v===''?null:Number(v),max=v6Active(week,j)?4:5;if(n!==null&&(!Number.isInteger(n)||n<0||n>max))return;v6LockPlan(week);r.teacher4??=[null,null,null,null,null];r.scoreV5??=[false,false,false,false,false];r.scoreV6??=[];r.scoreV5[j]=true;r.scoreV6[j]=true;r.teacher4[j]=n;v5Recalc(r,week,j);save();render();};
const v6LegacyScore=score;
score=function(n){v5Score(selected,dayIdx,n===null?'':Math.min(n,v6Active(week,dayIdx)?4:5));};
v5Row=function(i){const r=record(i),s=db.students[i];return `<tr><th><button class="v6-name" onclick="selected=${i};v5Detailed=false;tab('edit')">${esc(s.name)}</button></th>${DAYS.map((d,j)=>{const active=v6Active(week,j),max=active?4:5,modern=r.scoreV6?.[j];return `<td class="${active?'v6-checkday':''}"><select aria-label="${esc(s.name)} ${d} 교사점수" onchange="v5Score(${i},${j},this.value)"><option value="">${modern?'미입력':r.scores[j]!=null?'기존 '+r.scores[j]+'점':'미입력'}</option>${Array.from({length:max+1},(_,n)=>`<option value="${n}" ${modern&&r.teacher4?.[j]===n?'selected':''}>${n}</option>`).join('')}</select><small>${active?(v5Check(r,week,j)?'자기평가 +1':'자기평가 예정'):'교사 5점 만점'}</small><label class="v5-bonus">칭찬 +<input type="number" min="0" max="99" value="${r.plus[j]||0}" onchange="v5Bonus(${i},${j},this.value)"></label></td>`;}).join('')}<td><strong class="v5-total-sm">${weekTotal(r)}</strong><button onclick="selected=${i};tab('edit')">기록</button></td></tr>`;};
function v6WeekPlan(){const p=v6Plan(week);return `<div class="v6-weekstrip"><div><b>이번 주 자기평가</b><small>초록색 요일에만 자기평가 1점이 반영돼요.</small></div><div class="v6-plan-days">${DAYS.map((d,j)=>`<div class="${v6Active(week,j)?'on':''}"><strong>${d}</strong><span>${p.skipped.includes(j)?'건너뜀':v6Active(week,j)?'자기평가':'약속 실천'}</span>${v6Active(week,j)?`<button onclick="v6Skip(${j})">건너뛰기</button>`:p.skipped.includes(j)?`<button onclick="v6Unskip(${j})">취소</button>`:''}</div>`).join('')}</div></div>`;}
const v6Home=home;
home=function(){return `<section class="v6-welcome"><div><small>HAEOREUM · GROW TOGETHER</small><h1>오늘도, 한 걸음 더.</h1><p>나의 약속을 지키고 서로의 성장을 응원해요.</p></div><div class="v6-sun" aria-hidden="true">☀</div></section>`+v6WeekPlan()+v6Home().replace('해오름반 · 이번 주 빠른 점수 입력','이번 주 약속 점수').replace('교사 0~4점 + 자기점검 참여 1점 = 하루 5점. 기존 점수는 수정하지 않으면 그대로 유지됩니다. 금요일 이후 입력하지 않은 날은 미기록입니다.','자기평가 날은 교사 4점 + 참여 1점, 나머지는 교사 5점. 기존 기록은 수정하지 않으면 그대로 유지됩니다.');};
const v6Settings=settings;
settings=function(){return `<section class="panel"><h2>자기평가 요일 설정</h2><p class="hint">기본 요일은 앞으로 새로 시작하는 주에 적용합니다. 이번 주 요일은 아래에서 별도로 설정할 수 있습니다.</p><h3>앞으로의 기본 요일</h3><div class="row">${DAYS.map((d,j)=>`<label class="choice"><input type="checkbox" style="width:auto" ${v6Days().includes(j)?'checked':''} onchange="v6SetDays(${j},this.checked)"> ${d}요일</label>`).join('')}</div><h3>선택한 주의 요일 · ${esc(week)}</h3><div class="row">${DAYS.map((d,j)=>`<label class="choice"><input type="checkbox" style="width:auto" ${v6Plan(week).days.includes(j)?'checked':''} onchange="v6PlanToggle(${j},this.checked)"> ${d}요일</label>`).join('')}</div>${v6WeekPlan()}</section>`+v6Settings();};
const v6DailyMenu=v4DailyMenu,v6DailyOpen=v4OpenDaily,v6DailySave=v4DailySave;
function v6TodayIndex(){const d=v4Today(),w=monday(d);return DAYS.findIndex((_,j)=>v4Date(w,j)===d);}
v4DailyMenu=function(){const d=v4Today(),w=monday(d),j=v6TodayIndex();if(j<0||!v6Active(w,j))return `<section class="panel v4-present v6-rest"><div class="v6-sun">☀</div><h1>오늘은 약속을 실천하는 날!</h1><p>자기평가는 ${v6Plan(w).days.filter(k=>!v6Plan(w).skipped.includes(k)).map(k=>DAYS[k]+'요일').join(' · ')||'이번 주에는 쉬어요'}${v6Plan(w).days.some(k=>!v6Plan(w).skipped.includes(k))?'에 해요.':''}</p><button onclick="tab('home')">교사 화면으로</button></section>`;return v6DailyMenu().replace('내 이름을 선택해요','오늘의 나를 돌아봐요').replace('교사 감독 아래 공용 태블릿에서 한 명씩 사용합니다. 오늘 점검은 한 번만 점수에 반영됩니다.','내 이름을 눌러 주세요. 어떤 답을 골라도 솔직하게 돌아보면 1점!');};
v4OpenDaily=function(i){const d=v4Today(),w=monday(d),j=v6TodayIndex();if(j<0||!v6Active(w,j)){tab('dailyMenu');return;}v6DailyOpen(i);};
v4DailySave=function(){const w=monday(v4DailyDate),j=DAYS.findIndex((_,k)=>v4Date(w,k)===v4DailyDate);if(j<0||!v6Active(w,j)){toast('오늘은 자기평가를 쉬어요.');return;}v6LockPlan(w);v6DailySave();};
const v6Pristine=v5Pristine;
v5Pristine=function(){return v6Pristine()&&!db.selfCheckDays&&!db.selfCheckWeeks;};
document.head.insertAdjacentHTML('beforeend',`<style>
:root{--ink:#35483f;--muted:#6e8175;--line:#e7e9df;--blue:#4d8069;--mint:#559578;--yellow:#f3cd7e;--bg:#faf9f3}body{background:radial-gradient(ellipse at top left,#fff4d8 0,transparent 32%),#faf9f3;color:var(--ink)}.shell{max-width:1320px;padding:24px}.brand{letter-spacing:-1px;color:#365b4c}.brand span{color:#bc8245}.header{padding:8px 0}.tabs{gap:7px;padding:8px;background:#fffdf7;border:1px solid #ece8db;border-radius:22px}.tabs button{border:0;border-radius:14px;color:#5a7062;background:transparent}.tabs button.active,button.active,button.primary{background:#467d63;color:white}.panel{border-radius:24px;border-color:#e8e8dc;box-shadow:0 5px 22px #5e6f5610;background:#fffefa}.panel h2{letter-spacing:-.6px}.v6-welcome{display:flex;justify-content:space-between;align-items:center;padding:26px 35px;margin-bottom:14px;background:linear-gradient(115deg,#e4f1e5,#fff1cf);border:1px solid #e4eada;border-radius:26px;overflow:hidden}.v6-welcome small{font-weight:850;letter-spacing:2px;color:#61836c}.v6-welcome h1{font-size:clamp(30px,4vw,48px);margin:8px 0 0;letter-spacing:-2px;color:#345e49}.v6-welcome p{font-size:17px;margin:8px 0 0;color:#687d67}.v6-sun{flex-shrink:0;border-radius:50%;background:#ffe2a1;color:#b77c2b;width:94px;height:94px;display:grid;place-items:center;font-size:63px;box-shadow:0 0 0 12px #ffedc9}.v6-weekstrip{padding:18px;background:#fffefa;border:1px solid #e6e7dc;border-radius:20px;margin:0 0 14px}.v6-weekstrip small{display:block;margin:5px 0;color:#738075}.v6-plan-days{display:grid;grid-template-columns:repeat(5,1fr);gap:7px;margin-top:10px}.v6-plan-days>div{background:#f3f3ec;border:1px solid #e9eade;border-radius:14px;padding:10px;text-align:center;display:grid;gap:6px;align-content:start}.v6-plan-days>div.on{background:#e2f1e5;border-color:#b4d6ba;color:#386747}.v6-plan-days strong{font-size:22px}.v6-plan-days span{font-size:12px}.v6-plan-days button{font-size:11px;padding:5px;background:#fffefa;color:#526d5c}.v5-table{border-collapse:separate;border-spacing:3px}.v5-table td,.v5-table th{border:0;background:#f9f8f2;border-radius:13px}.v5-table thead th{background:#e9eee5;color:#496353;padding:12px 8px}.v5-table td.v6-checkday{background:#eaf5e9}.v5-table select{background:#fffefa;border-color:#dfe5d8;color:#365b4c}.v5-table td small{color:#56755f}.v5-total-sm{color:#426852}.v6-name{background:#f1ead9;color:#635638}.v5-section{border-color:#e7e5d8;background:#fffefa}.v5-pick{background:#fffefa;border-color:#e7e7dc}.v4-present{background:#fffefa}.v4-present h1{color:#365b4c;letter-spacing:-1px}.v4-total{color:#467d63!important}.v4-answer{background:#f6f4ec;border-color:#e3e6da;color:#405c4b}.v4-answer.chosen{background:#e1f2df;border-color:#5e9a6e;color:#315b3d}.v4-student{background:#fff8e6;border:2px solid #e4d9b8;color:#5d6048}.v4-student:hover{background:#e6f2e1}.v6-rest{text-align:center;padding:60px 20px}.v6-rest .v6-sun{margin:20px auto 38px}.v6-rest p{font-size:22px}.v4-daygrid>div,.v4-daygrid>button{background:#f6f5eb;border-color:#e8e7db;color:#476453}.v4-daygrid>button.active{background:#dceede;color:#325e45}.v5-feedbackcards>div{border-color:#e1e7da;background:#fffefa}.v5-bonus input{border-color:#dedfd3}.v5-daily .v4-dailygoal{background:#f9f8ef;border-radius:22px;padding:14px}.v4-nav{border-top-color:#e4e7dc}.v6-weekstrip .on button{border:1px solid #d6e6d4}.hint{color:#697c6d}.positive{background:#edf7e9;border-color:#c6e2bf}.practice{background:#fff5dd;border-color:#ecd9a4}@media(max-width:700px){.shell{padding:12px}.v6-welcome{padding:20px}.v6-sun{width:58px;height:58px;font-size:38px;box-shadow:0 0 0 7px #ffedc9}.v6-plan-days>div{padding:6px 2px}.v6-plan-days span{font-size:10px}.v6-plan-days button{font-size:10px;padding:4px 2px}}
</style>`);

/* V7: Friday-only self-rating (2026-11-26). */
// Historical records are never recalculated. New teacher entries are scored 0..5,
// and a completed Friday reflection earns one additional participation point.
const v7OldTotal=total;
function v7Reflected(r){const gs=(Array.isArray(r.goals)&&r.goals.length?r.goals:[{text:r.promise||'이번 주 약속'}]).filter(g=>g.text);return !!(r.fridaySelfScores&&gs.every((_,j)=>Number.isInteger(r.fridaySelfScores[j])&&r.fridaySelfScores[j]>=1&&r.fridaySelfScores[j]<=5));}
total=function(r){return v7OldTotal(r)+(r.fridayBonusEnabled&&v7Reflected(r)?1:0);};
function v7TeacherScore(i,j,v){
 const r=record(i);const n=v===''?null:Number(v);
 if(n!==null&&(!Number.isInteger(n)||n<0||n>5))return;
 r.scoreV5??=[false,false,false,false,false];
 r.scoreV6??=[false,false,false,false,false];
 r.scoreV5[j]=false;r.scoreV6[j]=false;
 r.scores[j]=n;
 // Keep historical check-ins untouched; new scores do not recompute from them.
 r.fridayTeacherEdited??=[false,false,false,false,false];
 r.fridayTeacherEdited[j]=true;
 save();render();
}
v5Score=v7TeacherScore;
score=function(n){v7TeacherScore(selected,dayIdx,n);};
v5Row=function(i){
 const r=record(i),s=db.students[i];
 return '<tr><th><button class="v6-name" onclick="selected='+i+';v5Detailed=false;tab(\'edit\')">'+esc(s.name)+'</button></th>'+
 DAYS.map((d,j)=>'<td><select aria-label="'+esc(s.name)+' '+d+' 교사점수" onchange="v7TeacherScore('+i+','+j+',this.value)">'+
 '<option value="">'+(r.scores[j]===null?'미입력':(!r.fridayTeacherEdited?.[j]?'기존 '+r.scores[j]+'점':'미입력'))+'</option>'+
 [0,1,2,3,4,5].map(n=>'<option value="'+n+'" '+(r.fridayTeacherEdited?.[j]&&r.scores[j]===n?'selected':'')+'>'+n+'</option>').join('')+
 '</select><small>교사 평가 · 5점 만점</small><label class="v5-bonus">칭찬 +<input type="number" min="0" max="99" value="'+(r.plus[j]||0)+'" onchange="v5Bonus('+i+','+j+',this.value)"></label></td>').join('')+
 '<td><strong class="v5-total-sm">'+weekTotal(r)+'</strong><small>'+(v7Reflected(r)?'금요일 돌아보기 +1':'금요일 자기평가 대기')+'</small><button onclick="selected='+i+';tab(\'edit\')">기록</button></td></tr>';
};
function v7Self(i,j,n){
 const r=record(i);r.fridaySelfScores??={};r.fridaySelfScores[j]=n;
 // Reflection is worth one point no matter which honest score is selected.
 r.fridayBonusEnabled=true;save();render();
}
function v7Goals(r,s){return v4Goals(r,s).slice(0,2).filter(g=>g.text?.trim()).length?v4Goals(r,s).slice(0,2).filter(g=>g.text?.trim()):[{text:r.promise||s.promise||'이번 주 약속'}];}
function v7Rating(r,s){
 const goals=v7Goals(r,s);
 return '<h1>이번 주 나의 약속, 몇 점일까요?</h1><p class="v4-caption">그림을 보고 이번 주 나의 행동을 생각해 봐요. 정답은 없어요.</p>'+
 goals.map((g,j)=>'<div class="v7-goalrate">'+v5GoalPicture(g,s)+'<div class="v7-goaltext">'+esc(g.text)+'</div><div class="v7-rating">'+[1,2,3,4,5].map(n=>'<button aria-label="'+n+'점" class="'+(r.fridaySelfScores?.[j]===n?'chosen':'')+'" onclick="v7Self('+presentPeople[presentIdx]+','+j+','+n+')"><strong>'+n+'</strong><small>점</small></button>').join('')+'</div></div>').join('')+
 '<p class="v7-motivate">'+(v7Reflected(r)?'🌱 솔직하게 돌아본 나의 노력 +1점!':'어떤 점수를 골라도, 스스로 돌아보면 +1점!')+'</p>';
}
function v7TeacherAverage(r){const nums=r.scores.filter(x=>x!==null).map(Number);return nums.length?(nums.reduce((a,b)=>a+b,0)/nums.length).toFixed(1):'—';}
function v7Compare(r,s){
 const g=v7Goals(r,s);
 return '<div class="v7-compare"><div><span>내가 생각한 점수</span><strong>'+ (v7Reflected(r)?g.map((x,j)=>esc(x.text)+' · '+r.fridaySelfScores[j]+'점').join('<br>'):'아직 평가하지 않았어요')+'</strong></div><div><span>선생님 평가 · 하루 평균</span><strong>'+v7TeacherAverage(r)+' / 5점</strong></div></div>'+
 '<p class="v4-caption">두 점수가 달라도 괜찮아요. 서로의 생각을 들어 봐요.</p>'+
 '<h1>이번 주 나의 노력 점수</h1><div class="v4-total">'+weekTotal(r)+'</div>'+
 '<div class="v4-daygrid">'+DAYS.map((d,j)=>'<div><b>'+d+'</b><strong>'+v5DayPoint(r,j)+'</strong></div>').join('')+'</div>'+
 '<p class="v4-caption">기본 교사 평가 25점 + 금요일 자기평가 참여 1점 + 특별 칭찬 점수 · 지난주 '+weekTotal(db.weeks[lastWeek()]?.[s.id])+'</p>'+
 '<div class="positive"><h2>🌟 이번 주 잘한 행동</h2>'+v5Feedback(r,'positive')+'</div>';
}
const v7OldPresent=present;
present=function(){
 const html=v7OldPresent();
 if(reviewStage!==1&&reviewStage!==2)return html;
 if(!presentPeople.length)return html;
 const {r,s}=v4Current();
 const begin=html.indexOf('<div class="v4-body">'),end=html.indexOf('<div class="v4-nav">',begin);
 if(begin<0||end<0)return html;
 return html.slice(0,begin)+'<div class="v4-body">'+(reviewStage===1?v7Rating(r,s):v7Compare(r,s))+'</div>'+html.slice(end);
};
const v7OldHome=home;
home=function(){
 let html=v7OldHome();
 // Replace the old twice-weekly calendar with the Friday reflection notice.
 const p=html.indexOf('<div class="v6-weekstrip">');
 if(p>=0){const start=html.indexOf('<section class="panel">',p);if(start>=0)html=html.slice(0,p)+'<div class="v7-weeknote"><b>☀️ 금요일에 한 번, 나의 약속 돌아보기</b><span>월~금은 교사가 5점 만점으로 기록하고, 금요일에는 학생이 목표별로 스스로 1~5점을 매겨요. 솔직한 자기평가를 마치면 +1점!</span></div>'+html.slice(start);}
 return html.replace('자기평가 날은 교사 4점 + 참여 1점, 나머지는 교사 5점. 기존 기록은 수정하지 않으면 그대로 유지됩니다.','매일 교사 5점 만점 · 금요일 학생 자기평가 참여 +1점 · 특별 칭찬은 별도. 기존 점수는 수정하지 않으면 그대로 유지됩니다.').replace('<button class="green" onclick="tab(\'dailyMenu\')">공용 태블릿 자기점검</button>','<button class="green" onclick="startPresent()">금요일 함께 돌아보기</button>');
};
const v7OldSettings=settings;
settings=function(){
 const raw=v7OldSettings(),cut=raw.indexOf('<section class="panel"><h2>자기평가 요일 설정');
 const next=cut===0?raw.indexOf('</section>',cut)+10:-1;
 return cut===0&&next>0?'<section class="panel"><h2>금요일 자기평가 운영</h2><p>월~금 교사 평가 5점 만점, 금요일 목표별 자기평가 1~5점, 참여 보너스 +1점입니다. 지난주 기록과 기존 요일별 자기점검은 보존되며 점수는 자동 변경되지 않습니다.</p></section>'+raw.slice(next):raw;
};
const v7OldTab=tab;
tab=function(t){if(t==='daily'||t==='dailyMenu'){toast('자기평가는 금요일 발표에서 한 번 진행해요.');t='home';}return v7OldTab(t);};
document.querySelector('[data-tab="dailyMenu"]')?.remove();
document.head.insertAdjacentHTML('beforeend',`<style>
.v7-weeknote{background:#eaf5e7;border:1px solid #c5e4c5;padding:16px 22px;margin-bottom:14px;border-radius:18px;display:grid;gap:5px;color:#355f46}.v7-weeknote span{font-size:14px;line-height:1.6}
.v7-goalrate{background:#fffdf8;border:2px solid #e3e9de;border-radius:22px;padding:16px;display:grid;grid-template-columns:minmax(110px,28%) 1fr;gap:10px 22px;align-items:center;margin:12px auto;max-width:1030px}
.v7-goalrate .v5-art,.v7-goalrate .v4-picture{max-height:19vh;grid-row:span 2}.v7-goaltext{font-size:clamp(22px,3vw,37px);font-weight:900;text-align:left}
.v7-rating{display:flex;gap:10px}.v7-rating button{flex:1;min-height:100px;background:#f4f5ed;border:3px solid #dfe5d8;border-radius:18px;display:grid;place-items:center;color:#476451}
.v7-rating button strong{font-size:clamp(30px,4.5vw,65px);line-height:1}.v7-rating button small{font-size:17px}.v7-rating button.chosen{background:#d7f0d9;border-color:#378356}
.v7-motivate{text-align:center;font-size:clamp(16px,2.2vw,25px);font-weight:800;color:#527358}
.v7-compare{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:10px auto}.v7-compare>div{background:#ecf4e9;border-radius:18px;padding:16px;display:grid;gap:10px;text-align:center}.v7-compare>div+div{background:#edf1f9}.v7-compare span{font-size:clamp(16px,2vw,25px);font-weight:800}.v7-compare strong{font-size:clamp(21px,3.4vw,45px);line-height:1.5}
@media(max-width:750px){.v7-goalrate{grid-template-columns:1fr;text-align:center}.v7-goaltext{text-align:center}.v7-rating button{min-height:70px}.v7-compare{grid-template-columns:1fr}}
</style>`);


/* V8 minimalist four-screen review */
// Preserve all older records and cloud data. New fields are strictly additive.
const v8OldTotal=total;
total=function(r){return v8OldTotal(r)+(r.v8WeeklySelfScore>=1&&r.v8WeeklySelfScore<=5&&!r.fridayBonusEnabled?1:0);};
function v8SetSelf(i,n){
 const r=record(i);
 if(!Number.isInteger(n)||n<1||n>5)return;
 r.v8WeeklySelfScore=n;
 // Legacy V7 per-goal scores stay in backups, but cannot award a second point.
 r.fridayBonusEnabled=false;
 save();render();
}
function v8Note(i,key,value){const r=record(i);r[key]=value;save();}
function v8ScoreInput(i,j,value){
 const r=record(i);
 const n=value===''?null:Number(value);
 if(n!==null&&(!Number.isInteger(n)||n<0||n>5))return;
 // Previously recorded scores are not altered until a teacher explicitly edits them.
 r.scores[j]=n;
 r.scoreV5??=[false,false,false,false,false];
 r.scoreV6??=[false,false,false,false,false];
 r.scoreV5[j]=false;r.scoreV6[j]=false;
 r.fridayTeacherEdited??=[false,false,false,false,false];r.fridayTeacherEdited[j]=true;
 save();render();
}
function v8NoteValue(r,key){return r[key]||'';}
function v8ScoreCell(i,j){
 const r=record(i),n=r.scores[j];
 return '<select aria-label="'+esc(db.students[i].name)+' '+DAYS[j]+' 점수" onchange="v8ScoreInput('+i+','+j+',this.value)">'+
 '<option value="" '+(n===null?'selected':'')+'>—</option>'+
 [0,1,2,3,4,5].map(x=>'<option value="'+x+'" '+(n===x?'selected':'')+'>'+x+'</option>').join('')+
 '</select>';
}
function v8UploadStory(i,files){
 const old=selected;selected=i;
 Promise.resolve(attachStories(files)).finally(()=>{selected=old;});
}
const v8PriorHome=home;
home=function(){
 return '<section class="v6-welcome"><div><small>HAEOREUM · WEEKLY GROWTH</small><h1>이번 주도 한 걸음 더 🌱</h1><p>점수와 짧은 메모만 남기면 금요일 발표가 준비돼요.</p></div><div class="v6-sun" aria-hidden="true">☀</div></section>'+
 '<section class="panel"><div class="row between"><h2>① 이번 주 점수 한눈에 입력</h2><button class="primary" onclick="startPresent()">🎉 금요일 돌아보기 시작</button></div>'+
 '<p class="hint">월~금 각 5점 만점 · 특별 칭찬 점수는 기존 기록 그대로 유지 · 빈칸은 미평가입니다.</p>'+
 '<div class="v5-tablewrap"><table class="v5-table v8-table"><thead><tr><th>학생</th>'+
 DAYS.map(d=>'<th>'+d+'</th>').join('')+'<th>총점</th></tr></thead><tbody>'+
 db.students.map((s,i)=>'<tr><th><button onclick="selected='+i+';tab(\'edit\')">'+esc(s.name)+'</button></th>'+
 DAYS.map((_,j)=>'<td>'+v8ScoreCell(i,j)+'</td>').join('')+
 '<td><strong class="v5-total-sm">'+weekTotal(record(i))+'</strong><button onclick="selected='+i+';tab(\'edit\')">메모</button></td></tr>').join('')+
 '</tbody></table></div>'+
 '<div class="row between"><p class="hint">학생 이름이나 메모 버튼을 누르면 칭찬과 다음 약속만 기록할 수 있어요.</p>'+
 '<button onclick="cloudPush(true)">☁️ 지금 클라우드 저장</button></div></section>'+
 '<section class="panel"><h2>② 금요일 함께 돌아볼 친구</h2><div class="row">'+
 db.students.map((s,i)=>'<label class="choice"><input type="checkbox" style="width:auto" '+(db.attendance[i]?'checked':'')+' onchange="toggleAttend('+i+',this.checked)"> '+esc(s.name)+'</label>').join('')+
 '</div><p class="hint">발표는 학생마다 4장: 약속판 → 점수와 자기평가 → 칭찬 → 다음 약속</p></section>';
};
edit=function(){
 const i=selected,s=db.students[i],r=record(i),photos=storyImages(r).filter(validImage);
 return '<section class="panel v8-edit"><div class="row between"><h2>✏️ '+esc(s.name)+' · 1분 기록</h2><button onclick="tab(\'home\')">← 전체 학생 점수</button></div>'+
 '<div class="row v8-students">'+db.students.map((x,j)=>'<button class="'+(i===j?'active':'')+'" onclick="switchStudent('+j+')">'+esc(x.name)+'</button>').join('')+'</div>'+
 '<div class="v8-promise"><img src="'+studentPoster(s)+'" alt="이번 주 약속판"><div><small>① 기존 이번 주 약속판</small><h2>'+esc(r.promise||s.promise||'이번 주 약속')+'</h2><p class="hint">기존 약속판과 그림은 그대로 유지해요. 필요하지 않으면 수정하지 않아도 됩니다.</p></div></div>'+
 '<div class="v8-formbox"><h3>② 이번 주 점수</h3><div class="v8-scoregrid">'+DAYS.map((d,j)=>'<label><span>'+d+'요일</span>'+v8ScoreCell(i,j)+'</label>').join('')+'</div><div class="v8-scoretotal">이번 주 합계 <strong>'+weekTotal(r)+'</strong></div></div>'+
 '<div class="v8-formbox"><label class="v8-label" for="v8-positive">③ 이번 주 잘한 행동 🌟</label>'+
 '<textarea id="v8-positive" rows="2" placeholder="예: 어려운 문제를 포기하지 않고 끝까지 풀었어요." oninput="v8Note('+i+',\'positive\',this.value)">'+esc(r.positive||'')+'</textarea></div>'+
 '<div class="v8-formbox"><label class="v8-label" for="v8-next">④ 다음 주에 지킬 약속 🌱</label>'+
 '<textarea id="v8-next" rows="2" placeholder="예: 친구가 이야기할 때 말을 끝까지 들어요." oninput="v8Note('+i+',\'next\',this.value)">'+esc(r.next||'')+'</textarea><p class="hint">비워 두면 기존 약속을 계속 이어가요. 금요일 발표를 마치면 다음 주 약속으로 적용돼요.</p></div>'+
 '<div class="v8-formbox"><label class="v8-label">📖 특별한 사회성 이야기 이미지 (선택)</label>'+
 '<input type="file" accept="image/png,image/jpeg,image/webp" multiple onchange="v8UploadStory('+i+',this.files)">'+
 (photos.length?'<div class="v8-storythumbs">'+photos.map((img,j)=>'<div><img src="'+img+'" alt="사회성 이야기 '+(j+1)+'"><button onclick="deleteStory('+j+')">삭제</button></div>').join('')+'</div>':'<p class="hint">특별히 필요할 때만 그림을 추가해 주세요. 첨부하지 않아도 발표할 수 있습니다.</p>')+'</div>'+
 '<div class="row between"><span class="hint">✍ 입력 내용은 자동 저장됩니다.</span><button class="primary" onclick="startPresent()">🎉 발표 화면 확인</button></div></section>';
};
let v8Stage=0,v8Story=0;
function v8CurrentGoals(r,s){return v4Goals(r,s).filter(g=>g.text).slice(0,2);}
function v8NextText(r,s){return (r.next||'').trim()||v8CurrentGoals(r,s).map(g=>g.text).join(' / ')||r.promise||s.promise||'이번 주 약속';}
function v8Picture(s,r){
 // An uploaded promise board is the source of truth for the current promise.
 return '<img class="v8-mainposter" src="'+studentPoster(s)+'" alt="'+esc(s.name)+'의 약속판">';
}
function v8StageView(i,s,r){
 if(v8Stage===0)return '<h1>① 이번 주 나의 약속</h1><p class="v8-intro">나는 어떤 약속을 지키기로 했을까요?</p>'+
 '<div class="v8-stage-one">'+v8Picture(s,r)+'<div class="v8-statement">'+esc(r.promise||s.promise||'이번 주 약속')+'</div></div>';
 if(v8Stage===1)return '<h1>② 이번 주 점수와 나의 생각</h1>'+
 '<div class="v8-points">'+DAYS.map((d,j)=>'<div><span>'+d+'요일</span><strong>'+(r.scores[j]===null?'—':r.scores[j])+'</strong><small>'+(r.plus[j]?'특별 칭찬 +'+r.plus[j]:'5점 만점')+'</small></div>').join('')+'</div>'+
 '<div class="v8-totals"><div><span>이번 주 총점</span><strong>'+weekTotal(r)+'</strong></div><div><span>이번 주 나는 몇 점?</span><div class="v8-selfbuttons">'+[1,2,3,4,5].map(n=>'<button class="'+(r.v8WeeklySelfScore===n?'chosen':'')+'" onclick="v8SetSelf('+i+','+n+')">'+n+'</button>').join('')+'</div></div></div>'+
 '<p class="v8-reflectcaption">'+(r.v8WeeklySelfScore?'나는 '+r.v8WeeklySelfScore+'점이라고 생각했어요. 스스로 돌아본 노력 +1점!':'이번 주 약속을 얼마나 지켰는지 생각하고 1~5점을 눌러요. 솔직히 답하면 +1점!')+'</p>';
 if(v8Stage===2)return '<h1>③ 선생님이 찾은 멋진 모습 🌟</h1>'+
 '<div class="v8-praise"><div class="v8-praiseicon">🌻</div><div>'+esc(r.positive||'이번 주 내가 노력한 모습을 함께 찾아봐요!').replace(/\n/g,'<br>')+'</div></div>'+
 '<p class="v8-encourage">친구의 노력을 함께 응원해요! 👏</p>';
 const imgs=storyImages(r).filter(validImage),message=v8NextText(r,s);
 return '<h1>④ 다음 주에 지킬 약속 🌱</h1>'+
 '<div class="v8-nextmain">'+v5Picture(message)+'<div class="v8-statement">'+esc(message).replace(/\n/g,'<br>')+'</div></div>'+
 (imgs.length?'<div class="v8-stories"><h2>📖 함께 보는 사회성 이야기</h2>'+
 '<img src="'+imgs[Math.min(v8Story,imgs.length-1)]+'" alt="사회성 이야기 '+(v8Story+1)+'" onclick="showFullCoachImage(this.src)">'+
 '<div class="row between"><button onclick="v8Story=Math.max(0,v8Story-1);render()">◀ 이전 그림</button><strong>'+(v8Story+1)+' / '+imgs.length+'</strong><button onclick="v8Story=Math.min('+(imgs.length-1)+',v8Story+1);render()">다음 그림 ▶</button></div></div>':'')+
 '<p class="v8-encourage">다음 주에도 한 걸음 더 성장해요!</p>';
}
function v8ApplyNext(i){
 const r=record(i),s=db.students[i],newText=v8NextText(r,s),nextWeek=v4Next(week);
 const existing=db.weeks[nextWeek]?.[s.id];
 const newly=!!(r.next||'').trim();
 if(existing && (existing.fridayTeacherEdited?.some(Boolean)||existing.scores.some(x=>x!==null)) && existing.promise!==newText){
  toast('다음 주에 이미 기록이 있어 약속은 자동 변경하지 않았어요.');return;
 }
 if(newly){
   const nr=record(i,nextWeek);
   const g={text:newText,steps:[],image:'',stepImages:[]};
   nr.goals=[g];nr.promise=newText;nr.how='';r.confirmedNextGoals=[g];
   r.chosenGoal=newText;
   save();
 }
}
function v8Move(delta){
 if(delta>0){
  if(v8Stage<3)v8Stage++;
  else{
   if(presentPeople.length){v8ApplyNext(presentPeople[presentIdx]);presentIdx++;}
   v8Stage=0;v8Story=0;
   if(presentIdx>=presentPeople.length){presentPeople=[];presentIdx=0;tab('finish');return;}
  }
 }else{if(v8Stage>0)v8Stage--;else if(presentIdx>0){presentIdx--;v8Stage=3;}}
 v8Story=0;render();window.scrollTo(0,0);
}
const v8BeforeStart=startPresent;
startPresent=function(){v8Stage=0;v8Story=0;v8BeforeStart();};
present=function(){
 if(!presentPeople.length)presentPeople=db.students.map((_,i)=>i).filter(i=>db.attendance[i]);
 if(!presentPeople.length)return '<section class="panel">발표할 친구를 선택해 주세요.</section>';
 presentIdx=Math.max(0,Math.min(presentIdx,presentPeople.length-1));
 const i=presentPeople[presentIdx],s=db.students[i],r=record(i);
 return '<section class="panel v4-present v8-present"><div class="v4-top">'+
 '<button onclick="tab(\'home\')">✕ 발표 종료</button>'+
 '<b>'+esc(s.name)+' · '+(presentIdx+1)+'/'+presentPeople.length+'명</b>'+
 '<button onclick="tryFullscreen()">⛶ 전체 화면</button></div>'+
 '<div class="v8-progress">'+[0,1,2,3].map(n=>'<span class="'+(n===v8Stage?'on':'')+'">'+(n+1)+'</span>').join('')+'</div>'+
 '<div class="v8-stage">'+v8StageView(i,s,r)+'</div>'+
 '<div class="v4-nav"><button onclick="v8Move(-1)">◀ 이전</button><button onclick="v8Skip()">잠시 쉬기 / 다음 친구</button><button class="primary" onclick="v8Move(1)">'+(v8Stage===3?'다음 친구':'다음 화면')+' ▶</button></div></section>';
};
function v8Skip(){
 if(!confirm('이번 친구의 발표를 여기서 마치고 다음 친구로 넘어갈까요?'))return;
 v8ApplyNext(presentPeople[presentIdx]);presentIdx++;v8Stage=0;v8Story=0;
 if(presentIdx>=presentPeople.length){presentPeople=[];presentIdx=0;tab('finish');}else render();
}
// Keep Settings cloud-login, manual backup, and previously stored detail fields.
document.querySelector('#tabs button[data-tab="coach"]')?.remove();
document.querySelector('#tabs button[data-tab="dailyMenu"]')?.remove();
document.querySelector('#tabs button[data-tab="badges"]')?.remove();
document.querySelector('#tabs button[data-tab="print"]')?.remove();
document.querySelector('#tabs button[data-tab="history"]')?.remove();
document.querySelector('#tabs button[data-tab="edit"]').textContent='✏️ 간편 메모';
document.querySelector('#tabs button[data-tab="present"]').textContent='🎉 금요일 발표';
document.head.insertAdjacentHTML('beforeend',`<style>
.v8-table select{font-size:24px;text-align:center;font-weight:900;max-width:95px}.v8-table .v5-total-sm{font-size:21px}.v8-table th button{min-width:85px}
.v8-students{margin:14px 0}.v8-promise{display:grid;grid-template-columns:140px 1fr;gap:20px;align-items:center;background:#f3f7ed;border-radius:18px;padding:16px;margin:18px 0}.v8-promise img{width:140px;max-height:185px;object-fit:contain}.v8-promise h2{font-size:24px;margin:7px 0}.v8-promise small{font-weight:800;color:#5f8b70}
.v8-formbox{background:#fffdfa;border:1px solid #e1e8dc;border-radius:18px;padding:20px;margin:16px 0}.v8-formbox h3{margin:0 0 12px}.v8-formbox textarea{font-size:19px;min-height:88px;margin-top:10px;line-height:1.6}.v8-label{font-size:22px;font-weight:900;color:#385d44}
.v8-scoregrid{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}.v8-scoregrid label{display:grid;text-align:center;gap:8px;background:#edf5ec;border-radius:12px;padding:12px}.v8-scoregrid label span{font-size:19px;font-weight:800}.v8-scoregrid select{font-size:30px;font-weight:900;text-align:center}.v8-scoretotal{text-align:right;margin:12px 0;font-size:18px}.v8-scoretotal strong{font-size:27px;color:#3b7955}.v8-storythumbs{display:flex;flex-wrap:wrap;gap:12px;margin-top:15px}.v8-storythumbs>div{display:grid;gap:5px}.v8-storythumbs img{max-height:130px;max-width:180px;object-fit:contain;border-radius:10px}
.v8-present{text-align:center;min-height:83vh}.v8-present h1{font-size:clamp(29px,4.2vw,60px);margin:14px 0;color:#355e47}.v8-progress{display:flex;justify-content:center;gap:16px;margin:15px}.v8-progress span{display:grid;place-items:center;border-radius:50%;width:33px;height:33px;background:#e9e8dd;color:#6b806f;font-weight:900}.v8-progress span.on{background:#4b8867;color:white}.v8-stage{min-height:56vh}
.v8-stage-one{display:grid;grid-template-columns:minmax(260px,46%) 1fr;align-items:center;gap:30px;background:#f7faf3;border-radius:20px;padding:20px}.v8-mainposter{max-height:51vh;max-width:100%;object-fit:contain}.v8-statement{font-size:clamp(26px,4vw,55px);font-weight:950;line-height:1.5;word-break:keep-all}.v8-intro{font-size:clamp(17px,2.2vw,27px);margin:5px 0 18px;color:#6d806d}
.v8-points{display:grid;grid-template-columns:repeat(5,1fr);gap:13px}.v8-points>div{border-radius:20px;background:#f1f5ed;padding:14px;display:grid;gap:4px}.v8-points span{font-size:clamp(17px,2vw,28px);font-weight:900}.v8-points strong{font-size:clamp(44px,6vw,88px);line-height:1.2}.v8-points small{font-size:14px;color:#59765b}.v8-totals{display:grid;grid-template-columns:1fr 1.6fr;gap:14px;margin-top:18px}.v8-totals>div{border-radius:20px;background:#fff1ce;padding:16px;display:grid;gap:8px;align-items:center}.v8-totals>div+div{background:#e8f5e8}.v8-totals span{font-size:clamp(18px,2.2vw,29px);font-weight:850}.v8-totals>div>strong{font-size:clamp(46px,7vw,100px)}.v8-selfbuttons{display:flex;gap:10px;justify-content:center}.v8-selfbuttons button{background:white;border:3px solid #d0dfcf;border-radius:16px;min-width:60px;font-size:clamp(28px,4vw,55px);padding:12px 5px}.v8-selfbuttons button.chosen{background:#bce5c0;border-color:#3c8b57}.v8-reflectcaption{font-size:clamp(16px,2.2vw,26px);font-weight:800;color:#507755}
.v8-praise{border-radius:26px;background:#e5f5e5;padding:36px 25px;min-height:44vh;display:flex;align-items:center;justify-content:center;gap:25px;font-size:clamp(29px,4.2vw,60px);font-weight:900;line-height:1.5;white-space:normal;word-break:keep-all}.v8-praiseicon{font-size:90px}.v8-encourage{font-size:clamp(19px,2.5vw,30px);font-weight:850;color:#588268}
.v8-nextmain{display:flex;justify-content:center;align-items:center;gap:28px;background:#f1f8ee;padding:23px;border-radius:23px}.v8-nextmain .v5-art,.v8-nextmain .v4-autoart{max-width:280px}.v8-stories{margin-top:20px}.v8-stories img{max-height:35vh;max-width:100%;object-fit:contain;cursor:zoom-in;border-radius:12px}.v8-stories h2{font-size:23px}.v8-stories .row{max-width:640px;margin:auto}
@media(max-width:800px){.v8-stage-one,.v8-totals{grid-template-columns:1fr}.v8-stage-one{gap:8px}.v8-mainposter{max-height:32vh}.v8-scoregrid{gap:4px}.v8-scoregrid label{padding:5px}.v8-scoregrid select{font-size:20px}.v8-points{gap:4px}.v8-points>div{padding:7px 2px}.v8-points small{font-size:10px}.v8-selfbuttons button{min-width:38px}.v8-praise{flex-direction:column;min-height:30vh;padding:20px}.v8-nextmain{flex-direction:column}.v8-students button{padding:7px}}
</style>`);


/* V9 daily bonuses and short reasons: preserve existing score/bonus/notes. */
function v9SetBonus(i,j,val){
 const n=Number(val);
 if(!Number.isInteger(n)||n<0||n>10)return;
 const r=record(i);r.plus??=[0,0,0,0,0];r.plus[j]=n;
 save();render();
}
function v9SetReason(i,j,val){
 const r=record(i);r.publicNotes??=['','','','',''];
 r.publicNotes[j]=val.slice(0,180);
 save(); // deliberately avoid re-render while typing
}
function v9Reason(r,j){
 return String(r.publicNotes?.[j]||'').trim();
}
function v9BaseCell(i,j){
 const r=record(i),n=r.scores[j],note=v9Reason(r,j);
 return '<div class="v9-scorecell"><select aria-label="'+esc(db.students[i].name)+' '+DAYS[j]+' 기본 점수" onchange="v8ScoreInput('+i+','+j+',this.value)">'+
 '<option value="" '+(n===null?'selected':'')+'>—</option>'+
 [0,1,2,3,4,5].map(x=>'<option value="'+x+'" '+(n===x?'selected':'')+'>'+x+'</option>').join('')+'</select>'+
 '<label class="v9-bonuslabel"><span>가산점</span><select aria-label="'+esc(db.students[i].name)+' '+DAYS[j]+' 가산점" onchange="v9SetBonus('+i+','+j+',this.value)">'+
 Array.from({length:11},(_,n)=>'<option value="'+n+'" '+(Number(r.plus?.[j]||0)===n?'selected':'')+'>'+(n?'+'+n:'없음')+'</option>').join('')+
 '</select></label>'+
 (note?'<small class="v9-note" title="'+esc(note)+'">'+esc(note)+'</small>':'')+
 '</div>';
}
v8ScoreCell=v9BaseCell;
const v9OldEdit=edit;
edit=function(){
 const html=v9OldEdit(),i=selected,r=record(i);
 const needle='<div class="v8-scoretotal">';
 const notes='<div class="v9-notes"><h3>요일별 점수 메모 <small>선택 · 발표 화면에 표시돼요</small></h3>'+
 '<div class="v9-notesgrid">'+DAYS.map((d,j)=>
 '<label><b>'+d+'요일</b><input maxlength="180" aria-label="'+d+'요일 점수 사유" placeholder="예: 친구를 도와줘서 +1 / 설명 도중 장난" value="'+esc(v9Reason(r,j))+'" oninput="v9SetReason('+i+','+j+',this.value)"></label>'
 ).join('')+'</div></div>';
 return html.replace(needle,notes+needle)
 .replace('② 이번 주 점수','② 요일별 점수 · 가산점 · 간단한 사유');
};
const v9OldStageView=v8StageView;
v8StageView=function(i,s,r){
 const html=v9OldStageView(i,s,r);
 if(v8Stage!==1)return html;
 const begin=html.indexOf('<div class="v8-points">'),end=html.indexOf('<div class="v8-totals">',begin);
 if(begin<0||end<0)return html;
 const days='<div class="v8-points v9-presentpoints">'+DAYS.map((d,j)=>{
   const score=r.scores[j],plus=Number(r.plus?.[j]||0),reason=v9Reason(r,j);
   return '<div class="v9-daycard"><span>'+d+'요일</span><strong>'+(score===null?'—':score)+'</strong>'+
   (plus?'<b class="v9-plus">+'+plus+'점</b>':'<small class="v9-normal">기본 5점</small>')+
   '<div class="v9-dayreason">'+(reason?esc(reason).replace(/\n/g,'<br>'):'&nbsp;')+'</div></div>';
 }).join('')+'</div>';
 return html.slice(0,begin)+days+html.slice(end);
};
document.head.insertAdjacentHTML('beforeend',`<style>
.v9-scorecell{display:grid;gap:5px;justify-items:stretch;min-width:80px}
.v9-scorecell>select{width:100%;max-width:none}
.v9-bonuslabel{display:flex;align-items:center;justify-content:center;gap:4px;font-size:12px;color:#507756;font-weight:750}
.v9-bonuslabel select{width:75px;padding:5px 2px;font-size:14px;text-align:center;background:#edf7e8;border-color:#c7ddc3}
.v9-note{color:#536b59;font-size:12px;line-height:1.35;background:#f0f5e9;padding:6px;border-radius:7px;max-width:155px;white-space:normal;overflow-wrap:anywhere}
.v9-notes{margin-top:18px;border-top:1px solid #e4eadd;padding-top:15px}.v9-notes h3{font-size:20px;margin:0 0 11px}.v9-notes h3 small{font-size:13px;color:#708375}
.v9-notesgrid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
.v9-notesgrid label{display:grid;gap:7px;font-size:15px}.v9-notesgrid input{padding:10px;min-width:0;font-size:14px}
.v9-presentpoints .v9-daycard{padding:12px 7px;align-content:start;gap:5px}
.v9-daycard strong{font-size:clamp(38px,5vw,72px)}.v9-plus{font-size:clamp(17px,2.2vw,27px);color:#267845;background:#dff3df;border-radius:10px;padding:4px}
.v9-normal{font-size:13px;color:#7a897a}.v9-dayreason{font-size:clamp(13px,1.55vw,20px);font-weight:750;line-height:1.5;min-height:3em;border-top:1px solid #dfe5d9;padding-top:9px;word-break:keep-all;overflow-wrap:anywhere}
@media(max-width:900px){.v9-notesgrid{grid-template-columns:repeat(2,1fr)}.v9-presentpoints .v9-daycard{padding:9px 4px}.v9-dayreason{font-size:13px}}
</style>`);


/* V10 editable weekly promise */
function v10SavePromise(i){
 const input=document.getElementById('v10-promise'),value=input?.value.trim();
 if(!value){toast('약속 문구를 입력해 주세요.');return;}
 const r=record(i);
 r.promise=value;
 if(Array.isArray(r.goals)&&r.goals.length===1)r.goals[0].text=value;
 save();render();toast('이번 주 약속 문구를 저장했어요.');
}
const v10OldEdit=edit;
edit=function(){
 const html=v10OldEdit(),r=record(selected),needle='<p class="hint">기존 약속판과 그림은 그대로 유지해요. 필요하지 않으면 수정하지 않아도 됩니다.</p>';
 if(!html.includes(needle))return html;
 const control='<label class="v10-label" for="v10-promise">이번 주 약속 문구 수정</label>'+
 '<div class="v10-row"><input id="v10-promise" maxlength="120" value="'+esc(r.promise||db.students[selected].promise||'')+'" placeholder="예: 차례대로 줄을 서요"><button class="primary" onclick="v10SavePromise('+selected+')">저장</button></div>'+
 '<p class="hint">이번 주 문구만 수정합니다. 과거 기록은 유지되며, 이미지 파일에 포함된 글자는 변경되지 않습니다.</p>';
 return html.replace(needle,control);
};
document.head.insertAdjacentHTML('beforeend',`<style>.v10-label{display:block;margin:12px 0 6px;font-size:18px;font-weight:850;color:#385e46}.v10-row{display:flex;gap:9px}.v10-row input{min-width:0;font-size:20px;font-weight:750}.v10-row button{white-space:nowrap}@media(max-width:600px){.v10-row{flex-direction:column}}</style>`);


/* V11 score breakdown: teacher scores, self-rating, participation bonus. */
function v11Points(r){
 const teacher=(r.scores||[]).reduce((sum,x)=>sum+(x===null?0:Number(x)||0),0);
 const bonus=(r.plus||[]).reduce((sum,x)=>sum+(Number(x)||0),0);
 const participation=Math.max(0,total(r)-teacher-bonus);
 const self=Number.isInteger(r.v8WeeklySelfScore)&&r.v8WeeklySelfScore>=1&&r.v8WeeklySelfScore<=5?r.v8WeeklySelfScore:
 (r.fridayBonusEnabled&&v7Reflected(r)?Math.round(Object.values(r.fridaySelfScores).reduce((a,b)=>a+Number(b),0)/Object.values(r.fridaySelfScores).length):null);
 return {teacher,bonus,participation,self,total:teacher+bonus+participation};
}
function v11Summary(r,large=false){
 const p=v11Points(r);
 return '<div class="v11-breakdown '+(large?'v11-large':'')+'">'+
 '<div><span>선생님 태도점수</span><strong>'+p.teacher+'점 <small>/ 25점</small></strong></div>'+
 '<div><span>특별 칭찬 가산점</span><strong>+'+p.bonus+'점</strong></div>'+
 '<div class="v11-self"><span>내가 생각한 자기평가</span><strong>'+(p.self===null?'아직 평가 전':p.self+'점 / 5점')+'</strong><small>선택한 점수 자체는 합산하지 않아요.</small></div>'+
 '<div><span>자기평가 참여</span><strong>'+(p.participation?'+'+p.participation+'점':'미참여 (+0점)')+'</strong></div>'+
 '<div class="v11-final"><span>이번 주 최종 합계</span><strong>'+p.total+'점</strong></div></div>';
}
const v11OldStageView=v8StageView;
v8StageView=function(i,s,r){
 const original=v11OldStageView(i,s,r);
 if(v8Stage!==1)return original;
 // The weekdays and reasons stay untouched; replace only the ambiguous total/self panel.
 const begin=original.indexOf('<div class="v8-totals">');
 const end=original.indexOf('<div class="v8-reflectcaption">',begin);
 if(begin<0||end<0)return original;
 const rating='<div class="v11-rate"><h2>나는 이번 주 약속을 몇 점만큼 지켰을까요?</h2>'+
 '<div class="v8-selfbuttons">'+[1,2,3,4,5].map(n=>'<button class="'+(r.v8WeeklySelfScore===n?'chosen':'')+'" onclick="v8SetSelf('+i+','+n+')">'+n+'</button>').join('')+'</div>'+
 '<p>내가 생각하는 점수는 자기이해를 위한 기록이에요. 평가에 참여하면 +1점을 받아요.</p></div>';
 return original.slice(0,begin)+rating+v11Summary(r,true)+original.slice(end);
};
const v11OldEdit=edit;
edit=function(){
 const html=v11OldEdit(),r=record(selected);
 return html.replace(/<div class="v8-scoretotal">[\s\S]*?<\/div>/,
   '<div class="v8-scoretotal v11-edit-summary">'+v11Summary(r)+'</div>');
};
const v11OldHome=home;
home=function(){
 const html=v11OldHome();
 return html.replace('월~금 각 5점 만점 · 특별 칭찬 점수는 기존 기록 그대로 유지 · 빈칸은 미평가입니다.',
 '월~금 태도점수 25점 만점 · 가산점 별도 · 자기평가 점수는 합산하지 않으며 참여 시 +1점입니다. 빈칸은 미평가입니다.');
};
document.head.insertAdjacentHTML('beforeend',`<style>
.v11-rate{background:#ecf6ea;border-radius:20px;padding:15px;margin:12px auto}.v11-rate h2{font-size:clamp(19px,2.6vw,32px);margin:4px 0 12px;color:#39634b}
.v11-rate p{font-size:clamp(13px,1.65vw,20px);color:#57755d;margin:10px 0 0}
.v11-breakdown{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:14px auto;max-width:980px;text-align:left}
.v11-breakdown>div{border:1px solid #dfe9dc;border-radius:16px;padding:13px 18px;background:#f4f8ef;display:flex;flex-direction:column;gap:5px}
.v11-breakdown span{font-weight:800;font-size:17px;color:#4b6854}.v11-breakdown strong{font-size:27px;color:#355844}
.v11-breakdown strong small{font-size:15px;color:#668071}.v11-breakdown .v11-self{background:#f3f1ff;border-color:#e4ddf4}
.v11-breakdown .v11-self small{font-size:12px;color:#70647f}.v11-breakdown .v11-final{grid-column:1/-1;display:flex;flex-direction:row;justify-content:space-between;align-items:center;background:#e3f3e5}
.v11-breakdown .v11-final strong{font-size:33px;color:#27704b}.v11-large span{font-size:clamp(18px,1.8vw,25px)}
.v11-large strong{font-size:clamp(25px,3vw,43px)}.v11-large .v11-final strong{font-size:clamp(35px,5vw,65px)}
.v11-edit-summary{margin-top:12px}.v11-edit-summary .v11-breakdown{max-width:none}.v11-edit-summary .v11-breakdown strong{font-size:23px}
@media(max-width:750px){.v11-breakdown{grid-template-columns:1fr}.v11-breakdown>div{padding:10px}.v11-large strong{font-size:29px}}
</style>`);
