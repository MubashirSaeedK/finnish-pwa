'use strict';
const $ = selector => document.querySelector(selector);
const main = $('#main');
const header = $('#top');
const dialog = $('#modal');
const icons = {
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.1m-.1 6h.1m-.1 6h.1"/>',
  home: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  bookmark: '<path d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4.5L5 21z"/>',
  settings: '<path d="m9.5 2-.6 2.4L7 5.5 4.5 5 2 9.1 4 11v2l-2 1.9L4.5 19l2.5-.5 1.9 1.1.6 2.4h5l.6-2.4 1.9-1.1 2.5.5 2.5-4.1-2-1.9v-2l2-1.9L19.5 5l-2.5.5-1.9-1.1-.6-2.4Z"/><circle cx="12" cy="12" r="3.3"/>',
  time: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  shuffle: '<path d="M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2q2 0 4-3m6-6q2-3 4-3h2m-3-3 3 3-3 3"/>',
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  back: '<path d="M20 12H4m7-7-7 7 7 7"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  book: '<path d="M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1Zm0 0v14"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  chat: '<path d="M4 16a9 9 0 1 1 4 4l-5 1z"/><path d="M8 10h8m-8 4h5"/>'
};
const icon = key => `<svg class="icon ${key}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key]}</svg>`;
const logo = `<svg viewBox="0 0 42 42" width="40" height="40" aria-hidden="true">
  <path fill="#08695e" d="M2 20C2 9 9 2 21 2c11 0 19 7 19 18s-8 18-19 18c-3 0-5-.4-7-1L4 40l2-9a18 18 0 0 1-4-11"/>
  <path d="M11 18v4m5-8v12m10-11v10m5-7v4" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  <path d="M21 11v18" stroke="#ffce63" stroke-width="3" stroke-linecap="round"/></svg>`;
const byId = id => TASKS.find(t => t.id === id);
const total = TASKS.length;
const key = 'tala-yki:1';
let canSave = true;
function load() {
  try {return JSON.parse(localStorage.getItem(key)) || {};}
  catch {return {};}
}
const state = {saved: [], recent: [], line: {}, single: false, compact: false, large: false, silent: false, ...load()};
function save() {
  try {localStorage.setItem(key, JSON.stringify(state));}
  catch {
    if (canSave) toast('Den här webbläsaren kan inte spara din läsposition.');
    canSave = false;
  }
}
let toastTimer;
function toast(text) {
  const el = $('#notice');
  el.textContent = text;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.textContent = '', 2300);
}
const label = t => `Berätta ${t.id.slice(1)}`;
const suggested = () => byId(state.featured) || TASKS[0];
const saved = t => state.saved.includes(t.id);
const art = archipelago();
const pages = [['amnen','Ämnen','home'],['sparade','Sparade','bookmark'],['senaste','Senaste','time']];
let current, page, returnPage = 'amnen', returnY = 0;

Object.assign(icons,{
  play:'<path fill="currentColor" stroke-width="1.25" d="M6 4.7q0-2 1.8-1l12 7.2q1.8 1.1 0 2.2l-12 7.2q-1.8 1-1.8-1z"/>',
  pause:'<path stroke-width="4.5" d="M8 5v14M16 5v14"/>',
  stop:'<rect x="5" y="5" width="14" height="14" fill="currentColor" rx="2"/>',
  prevTrack:'<path d="M5 5v14"/><path d="M19 5 9 12l10 7z" fill="currentColor"/>',
  nextTrack:'<path d="M19 5v14"/><path d="m5 5 10 7-10 7z" fill="currentColor"/>',
  loop:'<path d="m16 2 3.5 3.5L16 9M19 5.5H8a5 5 0 0 0-5 5V12m5 10-3.5-3.5L8 15m-3 3.5h11a5 5 0 0 0 5-5V12"/>',
  wave:'<path d="M3 10v4m4.5-8v12M12 3v18m4.5-14v10m4.5-7v4" stroke-width="2.5"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  headphones:'<path d="M3 16v-4a9 9 0 0 1 18 0v4"/><rect x="3" y="12" width="5" height="8" rx="2"/><rect x="16" y="12" width="5" height="8" rx="2"/>'
});
const player = new TalaPlayer($('#sound'),TASKS,CLIPS,syncSound,toast);
const hasAudio = t => t && t.lines.some(line=>CLIPS[line.id]);
const available = TASKS.filter(hasAudio);
const audioBar = $('#playerbar');
const included = id => !player.prefs.skip[id];
let offlineStatus='';
const aButton = (action,symbol,title,other='') =>
  `<button class="round sound-${action}" data-do="${action}" aria-label="${title}" title="${title}" ${other}>${icon(symbol)}</button>`;
const toggleButton = () => aButton('toggle',player.active?'pause':'play',player.active?'Pausa':player.item?'Fortsätt':'Spela valda meningar');
const checkbox = (id,title) => `<label class="include"><input type="checkbox" data-include="${id}" aria-label="${title}" ${included(id)?'checked':''}></label>`;
const savedForOffline = () => location.protocol==='file:' ?
  '<p class="foot">Ljudfilerna ligger redan lokalt på enheten.</p>' :
  `<button class="soft download" data-do="download" ${player.downloading?'disabled':''}>${icon('download')}Spara ljud offline</button>
   <p class="foot" id="download-status" role="status">${offlineStatus || `${player.tracks.length} inspelade meningar`}</p>`;

function lineButtons(line,i) {
  return !CLIPS[line.id]?'':`${checkbox(line.id,`Ta med mening ${i+1}`)}
    ${aButton('clip','play',`Spela mening ${i+1}`,`data-clip="${line.id}"`)}`;
}
function selectionBar() {
  return `<div class="selection">
    <label><input type="checkbox" data-topic="${current.id}"><span id="selectedCount"></span></label>
    <button data-do="known" class="plain"></button>
  </div>`;
}
function playBar() {
  const {item,scope,prefs,status} = player;
  const queue = player.queue(item ? scope : current.id);
  const single = scope.startsWith('y');
  const waiting = status==='gap' && prefs.gap;
  const pos=item ? queue.indexOf(item)+1 : 0;
  const text=waiting?'Din tur att upprepa':single?`Mening ${item.index+1}`:scope==='all'?'Alla ämnen':'Modellsvar';
  return `<div class="transport">
    <div class="transport-top">
      <span class="playing-label">${icon('wave')}${text}${single?'':` · ${item?`${pos}/`:''}${queue.length}${item?'':' valda'}`}</span>
      <button class="speed" data-do="rate" aria-label="Hastighet ${prefs.rate} gånger">${prefs.rate===1?'1×':'0,75×'}</button>
      <button class="echo" data-do="gap" aria-pressed="${prefs.gap}" title="Paus efter varje mening">Upprepa-paus</button>
    </div>
    <div class="transport-keys">
      ${aButton('stop','stop','Stoppa',item?'':'disabled')}
      ${aButton('previous','prevTrack','Föregående mening')}
      ${toggleButton()}
      ${aButton('forward','nextTrack','Nästa mening')}
      ${aButton('loop','loop','Loopa',`aria-pressed="${prefs.loop}"`)}
    </div>
  </div>`;
}
function syncSound(follow=false) {
  const {item,active,prefs} = player;
  if (follow && item) {
    state.line[item.task.id]=item.index;
    if (current && current!==item.task) {
      history.replaceState(null,'','#'+item.task.id);
      render();
      return;
    }
    if (current) setLine(item.index);
    else {
      state.featured=item.task.id;
      state.recent=[item.task.id,...state.recent.filter(id=>id!==item.task.id)].slice(0,total);
      save();
    }
  }
  audioBar.hidden = !item || !!current;
  document.body.classList.toggle('mini-open',!audioBar.hidden);
  if (!audioBar.hidden) {
    audioBar.innerHTML=`<div class="mini"><a href="#${item.task.id}"><b>${item.task.title}</b><span>${item.text}</span></a>
      ${toggleButton()}${aButton('forward','nextTrack','Nästa mening')}${aButton('stop','stop','Stoppa')}</div>`;
  }
  if (!hasAudio(current)) return;
  const ids = current.lines.filter(l=>CLIPS[l.id]).map(l=>l.id);
  const n = ids.filter(included).length;
  const topicBox = $('[data-topic]');
  topicBox.checked = n===ids.length;
  topicBox.indeterminate = n>0 && n<ids.length;
  $('#selectedCount').textContent = `${n} av ${ids.length} valda`;
  const hide=$('[data-do=known]');
  hide.textContent=prefs.hideKnown?'Visa kända':'Göm kända';
  hide.setAttribute('aria-pressed',String(prefs.hideKnown));
  document.querySelectorAll('[data-include]').forEach(input=>{
    const id=input.dataset.include;
    input.checked=included(id);
    const row=input.closest('.line-row');
    if (!row) return;
    row.classList.toggle('excluded',!input.checked);
    row.hidden=prefs.hideKnown && !input.checked && item?.id!==id;
    row.classList.toggle('playing-row',item?.id===id);
  });
  document.querySelectorAll('[data-clip]').forEach(button=>{
    const on=item?.id===button.dataset.clip && active;
    button.innerHTML=icon(on?'pause':'play');
    const index=current.lines.findIndex(l=>l.id===button.dataset.clip);
    const title=(on?'Pausa':'Spela')+' mening '+(index+1);
    button.setAttribute('aria-label',title);
    button.title=title;
  });
  $('.transport-slot').innerHTML=playBar();
  const bulk=$('[data-do=topic]');
  bulk.innerHTML=player.scope===current.id && active ? icon('pause')+'Pausa' : icon('play')+'Spela valda';
  const empty=$('.empty-selection');
  if (empty) empty.hidden=n>0 || !prefs.hideKnown;
  if (follow && item) revealLine();
}
function openQueue(scope,first) {
  const queue=player.queue(scope);
  if (!queue.length) {
    if (!current && scope!=='all') location.hash=scope;
    toast('Markera minst en mening för att lyssna.');
    return;
  }
  if (!current) {
    history.pushState(null,'','#'+queue[0].task.id);
    render();
  }
  player.start(scope,first);
}
function stepLine(dir) {
  const from=indexOfLine();
  const candidates=current.lines.map((l,i)=>i).filter(i=>!player.prefs.hideKnown || included(current.lines[i].id));
  const next=(dir>0?candidates:candidates.reverse()).find(i=>(i-from)*dir>0);
  if (next!==undefined) {
    if (player.item) player.start(current.id,current.lines[next].id);
    else { setLine(next); syncSound(); }
  }
}
function operate(btn) {
  switch (btn.dataset.do) {
    case 'listen':
      if (player.item?.task.id===btn.dataset.id) {
        if (!player.active) player.toggle();
        location.hash=btn.dataset.id;
      } else openQueue(btn.dataset.id);
      break;
    case 'all': openQueue('all'); break;
    case 'topic': player.scope===current.id ? player.toggle():player.start(current.id); break;
    case 'clip':
      if (player.item?.id===btn.dataset.clip) player.toggle();
      else player.start(btn.dataset.clip);
      break;
    case 'toggle':
      if (player.item) player.toggle();
      else player.start(current.id, current.lines[indexOfLine()].id);
      break;
    case 'stop': player.stop(); break;
    case 'previous':
    case 'forward': {
      const dir=btn.dataset.do==='previous'?-1:1;
      if (player.item && !player.scope.startsWith('y')) player.move(dir);
      else stepLine(dir);
      break;
    }
    case 'gap':
    case 'loop':
    case 'known': {
      const option=btn.dataset.do==='known'?'hideKnown':btn.dataset.do;
      player.option(option,!player.prefs[option]);
      break;
    }
    case 'rate': player.option('rate',player.prefs.rate===1 ? .75 : 1); break;
    case 'download':
      btn.disabled=true;
      player.download(text=>{
        offlineStatus=text;
        const out=$('#download-status');
        if(out) out.textContent=text;
      }).finally(()=>{const b=$('[data-do=download]');if(b) b.disabled=false;});
      break;
  }
}

function navigation() {
  header.innerHTML = `<div class="wrap bar">
    <a class="brand" href="#amnen" aria-label="Tala YKI – hem">${logo}Tala<span>YKI</span></a>
    <nav aria-label="Huvudmeny">${pages.map(([id,name,i]) =>
    `<a href="#${id}" ${page===id?'aria-current="page"':''}>${icon(i)}${name}</a>`).join('')}</nav>
    <button class="round" data-do="settings" aria-label="Inställningar">${icon('settings')}</button>
  </div>`;
}
function bookmark(t) {
  return `<button class="save round" data-do="save" data-id="${t.id}" aria-label="Spara ${t.title}" aria-pressed="${saved(t)}">${icon('bookmark')}</button>`;
}
function hero(t) {
  const resume = state.recent[0] === t.id;
  return `<section class="hero" aria-label="Modellsvar">
    ${art}
    <div class="hero-copy">
      <div class="eyebrow badge">${icon('chat')}${label(t)}</div>
      <h1 class="${t.title.length>17?'long':''}"><a href="#${t.id}">${t.title}</a></h1>
      <div class="meta"><span>${icon('book')}${t.lines.length} meningar</span><span>${icon('chat')}${t.questions.length} frågor</span></div>
      <div class="actions">${hasAudio(t)?`<button class="primary" data-do="listen" data-id="${t.id}">${icon('play')}Lyssna</button>`:`<a class="primary" href="#${t.id}">${resume?'Fortsätt läsa':'Läs modellsvar'}${icon('arrow')}</a>`}
        <button class="soft" data-do="shuffle">${icon('shuffle')}Slumpa</button>
      </div>
    </div>
  </section>`;
}
function grid(list) {
  return `<div class="grid">${list.map(t => `
    <article class="card">
      <a class="open" href="#${t.id}">
        <div class="thumb">${topicArt(t.id)}</div>
        <div class="card-copy">
          <div class="eyebrow">${label(t)}</div>
          <h3>${t.title}</h3>
          <div class="muted">${hasAudio(t)?`<span class="recorded" aria-label="Ljud finns">${icon('wave')}</span>`:''}${state.line[t.id] ? `Mening ${state.line[t.id]+1} av ${t.lines.length}` : `${t.lines.length} meningar`}</div>
        </div>
      </a>
      ${bookmark(t)}
    </article>`).join('')}</div>`;
}
function home() {
  main.innerHTML = `<div class="wrap">${hero(suggested())}
    <div class="section-title"><h2>Alla ämnen <span class="count">${total}</span></h2>
      <div class="list-tools">
        ${player.tracks.length?`<button class="plain play-all" data-do="all" title="Spela alla valda meningar">${icon('play')}Spela alla</button>`:''}
        <button class="round compact" data-do="compact" aria-pressed="${state.compact}" aria-label="Kompakt lista">${icon('list')}</button>
      </div>
    </div>${grid(TASKS)}</div>`;
}
function collection() {
  const recent = page==='senaste';
  const list = recent ? state.recent.map(byId).filter(Boolean) : TASKS.filter(saved);
  main.innerHTML = `<div class="wrap"><h1 class="title">${recent?'Senast öppnade':'Sparade ämnen'}</h1>${list.length ?
    grid(list) : `<div class="empty">${icon(recent?'time':'bookmark')}
    <h2>${recent?'Inga öppnade ämnen än':'Här samlas dina sparade ämnen'}</h2>
    <p>${recent?'När du har läst ett modellsvar hittar du det här.':'Tryck på bokmärket vid ett ämne för att hitta det här.'}</p>
    <a class="primary" href="#amnen">Visa alla ämnen${icon('arrow')}</a></div>`}</div>`;
}

const indexOfLine = () => Math.min(state.line[current.id] || 0, current.lines.length-1);
function transcript() {
  const i = indexOfLine();
  const lines = current.lines;
  if (state.single) {
    return `<div class="single" aria-live="polite">
      <div class="single-buttons"><div class="eyebrow">Mening ${i+1} av ${lines.length}</div>${lineButtons(lines[i],i)}</div>
      <p data-line="${lines[i].id}">${lines[i].marked}</p>
      <progress value="${i+1}" max="${lines.length}" aria-label="Mening"></progress>
    </div>`;
  }
  return `<div class="answer">${lines.map((line,n) => `
    <div class="line-row ${CLIPS[line.id]?'voiced':''}">
    <button class="sentence" data-do="line" data-index="${n}" data-line="${line.id}"
      aria-current="${state.line[current.id]===n}">
      <span class="number">${String(n+1).padStart(2,'0')}</span>
      <span>${line.marked}</span>
    </button>${lineButtons(line,n)}</div>`).join('')}
    <p class="empty-selection" hidden>Markera alla meningar ovan eller visa kända för att välja fler.</p></div>`;
}
function controls() {
  const n = TASKS.indexOf(current);
  const atStart = indexOfLine()===0;
  const atEnd = indexOfLine()===current.lines.length-1;
  const prev = TASKS[(n-1+total)%total], next = TASKS[(n+1)%total];
  const prevLink = `<a class="soft" href="#${prev.id}">${icon('back')}Förra ämnet</a>`;
  const nextLink = `<a class="primary" href="#${next.id}">Nästa ämne${icon('arrow')}</a>`;
  if (!state.single || hasAudio(current)) return prevLink + nextLink;
  return (atStart ? prevLink : `<button class="soft" data-do="prev">${icon('back')}Föregående</button>`) +
    (atEnd ? nextLink : `<button class="primary" data-do="next">Nästa mening${icon('arrow')}</button>`);
}
function reader(t) {
  state.featured = t.id;
  state.recent = [t.id,...state.recent.filter(id=>id!==t.id)].slice(0,total);
  save();
  header.innerHTML = `<div class="narrow bar">
    <a class="plain" href="#${returnPage}">${icon('back')}Tillbaka</a>
    <span class="eyebrow">${label(t)}</span>
    <div class="reader-tools"><button class="round" data-do="settings" aria-label="Textinställningar">Aa</button>${bookmark(t)}</div>
    </div>`;
  main.innerHTML = `<div class="narrow study ${hasAudio(t)?'listening':''}">
    <div class="task-title"><div class="thumb">${topicArt(t.id)}</div>
      <div><h1>${t.title}</h1><p class="muted">Modellsvar · ${t.lines.length} meningar</p></div>
    </div>
    ${hasAudio(t)?`<div class="topic-queue"><button class="plain" data-do="topic">Spela valda</button>
      <button class="plain" data-do="all">${icon('list')}Spela alla ämnen</button></div>`:''}
    <details class="model">
      <summary>${icon('chat')}Frågor (${t.questions.length})${icon('down')}</summary>
      <ol>${t.questions.map(q=>`<li>${q}</li>`).join('')}</ol>
    </details>
    <div class="mode" role="group" aria-label="Visning">
      <button data-do="full" aria-pressed="${!state.single}">Hela svaret</button>
      <button data-do="single" aria-pressed="${state.single}">En mening i taget</button>
    </div>
    ${hasAudio(t)?selectionBar():''}
    <section id="transcript" aria-label="Modellsvar">${transcript()}</section>
    ${hasAudio(t)?`<div class="controls inline-nav">${controls()}</div>
      <div class="dock transport-slot">${playBar()}</div>`:
      `<div class="dock"><div class="controls">${controls()}</div></div>`}
  </div>`;
}
function revealLine() {
  const line = state.single ? $('.single p') : $('.sentence[aria-current=true]');
  if (line) {
    const rect = line.getBoundingClientRect();
    if (rect.height && (rect.bottom > $('.dock').getBoundingClientRect().top || rect.top < header.offsetHeight))
      line.scrollIntoView({block:'center'});
  }
}
function setLine(i) {
  if (i<0 || i>=current.lines.length) return;
  state.line[current.id] = i;
  save();
  if (state.single) {
    $('#transcript').innerHTML = transcript();
    const action = document.activeElement?.dataset.do;
    $('.controls').innerHTML = controls();
    if (action==='next' || action==='prev') {
      const position = action==='next' ? 'last' : 'first';
      $('.controls > :'+position+'-child').focus({preventScroll:true});
    }
  } else {
    document.querySelectorAll('.sentence').forEach(el=>el.setAttribute('aria-current',String(+el.dataset.index===i)));
  }
  revealLine();
}
function setMode(single) {
  state.single = single;
  save();
  $('[data-do=full]').setAttribute('aria-pressed',String(!single));
  $('[data-do=single]').setAttribute('aria-pressed',String(single));
  $('#transcript').innerHTML = transcript();
  $('.controls').innerHTML = controls();
  revealLine();
}
function switchControl(name, text) {
  return `<label class="switch">${text}<input type="checkbox" role="switch" data-option="${name}" ${state[name]?'checked':''}></label>`;
}
function applyOptions() {
  for (const name of ['large','silent','compact']) document.body.classList.toggle(name,state[name]);
}
function settings() {
  dialog.innerHTML = `<div class="dialog-head"><h2 id="dialog-title">Inställningar</h2>
    <button class="round" data-do="close" aria-label="Stäng">${icon('close')}</button></div>
    ${switchControl('large','Större text i modellsvar')}
    ${switchControl('silent','Markera stumma bokstäver')}
    ${player.voices>1?`<label class="switch">Röst<select id="voices">${[...Array.from({length:player.voices},(_,i)=>String(i+1)),'mix'].map(v=>`<option value="${v}" ${v===player.prefs.voice?'selected':''}>${v==='mix'?'Blanda':'Röst '+v}</option>`).join('')}</select></label>`:''}
    ${player.tracks.length?savedForOffline():''}
    <p class="foot">Tala YKI · Svenska · Mellannivå</p>`;
  dialog.showModal();
}
function render() {
  if (dialog.open) dialog.close();
  const previousTask = current;
  const hash = location.hash.slice(1);
  const target=byId(hash);
  if (target && player.item && player.item.task!==target) player.stop();
  current = target;
  if (current) {
    if (!previousTask && page) {
      returnPage = page;
      returnY = window.scrollY;
    }
    page = 'topic';
    reader(current);
  } else {
    page = pages.some(p=>p[0]===hash)?hash:'amnen';
    navigation();
    if (page==='amnen') home();
    else collection();
  }
  document.body.classList.toggle('inside',!!current);
  document.title = `${current ? current.title : pages.find(p=>p[0]===page)[1]} · Tala YKI`;
  window.scrollTo(0,previousTask && page===returnPage ? returnY : 0);
  main.focus({preventScroll:true});
  syncSound();
  if (current) revealLine();
}
document.addEventListener('click', event => {
  const btn = event.target.closest('[data-do]');
  if (!btn) return;
  const t = byId(btn.dataset.id);
  switch(btn.dataset.do) {
    case 'save': {
      if (saved(t)) state.saved = state.saved.filter(id=>id!==t.id);
      else state.saved.push(t.id);
      save();
      btn.setAttribute('aria-pressed',String(saved(t)));
      if (page==='sparade') collection();
      toast(saved(t)? 'Ämnet har sparats' : 'Borttaget från sparade');
      break;
    }
    case 'shuffle': {
      const options = TASKS.filter(t => t!==suggested());
      state.featured = options[Math.floor(Math.random()*options.length)].id;
      save();
      $('.hero').outerHTML = hero(suggested());
      $('[data-do=shuffle]').focus({preventScroll:true});
      break;
    }
    case 'settings': settings(); break;
    case 'close': dialog.close(); break;
    case 'compact':
      state.compact = !state.compact;
      btn.setAttribute('aria-pressed',String(state.compact));
      applyOptions();
      save();
      break;
    case 'line': {
      const i=+btn.dataset.index;
      if (player.item && CLIPS[btn.dataset.line]) {
        if (player.item.id===btn.dataset.line) player.toggle();
        else if (included(btn.dataset.line)) player.start(player.scope.startsWith('y')?current.id:player.scope,btn.dataset.line);
        else player.start(btn.dataset.line);
      } else setLine(i);
      break;
    }
    case 'full': setMode(false); syncSound(); break;
    case 'single': setMode(true); syncSound(); break;
    case 'prev': setLine(indexOfLine()-1); break;
    case 'next': setLine(indexOfLine()+1); break;
    default: operate(btn);
  }
});
document.addEventListener('change', event => {
  const target=event.target;
  if (target.dataset.include) return player.check([target.dataset.include],target.checked);
  if (target.dataset.topic) return player.check(current.lines.filter(l=>CLIPS[l.id]).map(l=>l.id),target.checked);
  if (target.id==='voices') return player.option('voice',target.value);
  const option = target.dataset.option;
  if (option) {
    state[option] = event.target.checked;
    save();
    applyOptions();
  }
});
document.addEventListener('keydown', e => {
  if (!current || dialog.open || e.altKey || e.metaKey || e.ctrlKey) return;
  if (hasAudio(current)) {
    if (e.key==='ArrowRight' || e.key==='ArrowLeft') {
      const dir=e.key==='ArrowRight'?1:-1;
      if (player.item && !player.scope.startsWith('y')) player.move(dir);
      else stepLine(dir);
    }
    return;
  }
  if (e.key==='ArrowRight') setLine(indexOfLine()+1);
  if (e.key==='ArrowLeft') setLine(indexOfLine()-1);
});
window.addEventListener('hashchange',render);
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
applyOptions();
render();
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  navigator.serviceWorker.register('./service-worker.js').catch(()=>toast('Kunde inte spara appen för offlinebruk.'));
}
