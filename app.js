'use strict';
const $ = selector => document.querySelector(selector);
const main = $('#main');
const header = $('#top');
const dialog = $('#modal');
const icons = {
  language: '<path d="M2 5h12M8 2v3m4 0c-1 5-4.5 9-9 11m1-8c1.5 3 4 5.5 7 7m1 6 5-12 5 12m-8-4h6"/>',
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
const state = {saved: [], recent: [], line: {}, group: "b", oneTurn: false, single: false, english: false, compact: false, large: false, silent: false, ...load()};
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
const groupNames = {b:'Berätta', s:'Samtal', r:'Reagera', a:'Åsikt'};
const groupOf = t => t.id[0];
const isDialog = t => groupOf(t)==='s';
const groups = Object.fromEntries(Object.keys(groupNames).map(k=>[k,TASKS.filter(t=>groupOf(t)===k)]));
const activeGroup = () => groups[state.group] || groups.b;
const label = t => `${groupNames[groupOf(t)]} ${String(t.number || t.id.slice(1)).padStart(2,'0')}`;
const suggested = () => activeGroup().find(t=>t.id===state.featured) ||
  state.recent.map(byId).find(t=>t && activeGroup().includes(t)) || activeGroup()[0];
const lineCount = t => `${t.lines.length} ${isDialog(t)?'repliker':'meningar'}`;
const turns = t => {
  const pairs = [];
  for (const line of t.lines) {
    if (line.speaker!=='Du') pairs.push({friend:line});
    else if (!pairs.length) pairs.push({reply:line});
    else pairs[pairs.length-1].reply=line;
  }
  return pairs;
};
function firstLineOfTurn(t,index) {
  const {friend,reply}=turns(t)[index];
  return friend || reply;
}
function categories() {
  return `<div class="categories" role="group" aria-label="Uppgiftstyp">
    ${Object.entries(groupNames).map(([id,title])=>`<button data-do="category" data-group="${id}" aria-pressed="${activeGroup()===groups[id]}">${title}<span>${groups[id].length}</span></button>`).join('')}
  </div>`;
}
// Individual reveals last for the open topic. Only the global preference is persisted.
const translationExceptions = new Set();
const englishVisible = id => Boolean(state.english)!==translationExceptions.has(id);
function english(id, text, part='') {
  const safe = text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  return `<span class="translation" id="en-${id}${part}" lang="en" data-en="${id}" ${englishVisible(id)?'':'hidden'}>${safe}</span>`;
}
function dialogueWords(line) {
  if (!line.extraEn) return line.marked + english(line.id,line.en);
  const at = line.marked.indexOf('<span class="xtra">');
  const core = line.en.slice(0,-line.extraEn.length).trim();
  return line.marked.slice(0,at) + english(line.id,core) +
    line.marked.slice(at) + english(line.id,line.extraEn,'-extra');
}
function revealButton(id, label, cue=false, extra=false) {
  return `<button type="button" class="translate-one" data-do="translate" data-ref="${id}"
    aria-label="Engelska för ${label}" title="Visa eller dölj engelska"
    aria-expanded="${englishVisible(id)}" aria-controls="en-${id}${cue?' en-'+id+'-cue':''}${extra?' en-'+id+'-extra':''}"><span>EN</span></button>`;
}
function translateAllButton() {
  return `<button class="translate-all" data-do="english" aria-pressed="${!!state.english}"
    aria-label="Visa alla engelska översättningar" title="Visa eller dölj alla översättningar">
    <span>${icon('language')}EN</span></button>`;
}
function toggleEnglish(button) {
  const id = button.dataset.ref;
  const dockTop = $('.dock').getBoundingClientRect().top;
  const head = header.getBoundingClientRect().bottom;
  // Keep the Swedish line under the reader's eyes as nearby text changes height.
  const anchor = !id && window.scrollY>10 && [...main.querySelectorAll('[data-line]')].find(el=>{
    const rect = el.getBoundingClientRect();
    return rect.height && rect.bottom>head && rect.top<dockTop;
  });
  const top = anchor && anchor.getBoundingClientRect().top;
  if (id) {
    if (translationExceptions.has(id)) translationExceptions.delete(id);
    else translationExceptions.add(id);
  } else {
    state.english=!state.english;
    translationExceptions.clear();
    button.setAttribute('aria-pressed',String(state.english));
    save();
  }
  for (const el of main.querySelectorAll('[data-en]')) {
    if (!id || id===el.dataset.en) el.hidden=!englishVisible(el.dataset.en);
  }
  for (const el of main.querySelectorAll('[data-ref]')) {
    if (!id || id===el.dataset.ref) el.setAttribute('aria-expanded',String(englishVisible(el.dataset.ref)));
  }
  if (anchor) window.scrollBy(0,anchor.getBoundingClientRect().top-top);
  if (!id && state.single && !isDialog(current) && !$('.model').open) revealLine();
  if (id && englishVisible(id)) {
    const rect=document.getElementById('en-'+id+(document.getElementById('en-'+id+'-extra')?'-extra':'')).getBoundingClientRect();
    if (rect.bottom>dockTop-10) {
      const space=button.getBoundingClientRect().top-head-8;
      window.scrollBy(0,Math.max(0,Math.min(space,rect.bottom-dockTop+10)));
    }
  }
}
function promptText(t,i) {
  const id=t.id+'-q'+i;
  return `<span class="prompt-line"><span>${t.questions[i]}${english(id,t.questionsEn[i])}</span>${revealButton(id,'uppgift '+(i+1))}</span>`;
}

function clipLabel(item) {
  if (item.kind==='prompt') return 'Uppgiften';
  if (item.kind==='alternative') return 'Alternativt svar';
  return (item.speaker?'Replik ':'Mening ')+(item.position+1);
}
function dialogAudio(line) {
  if (!CLIPS[line.id]) return '';
  const name=clipLabel(player.byClip.get(line.id));
  return `<div class="dialog-audio">
    ${line.speaker?checkbox(line.id,'Ta med '+name):''}
    ${aButton('clip','play','Spela '+name,`data-clip="${line.id}"`)}
  </div>`;
}
function conversation(t) {
  const pairs=turns(t);
  const position=indexOfLine();
  return `<div class="conversation ${state.oneTurn?'one-turn':''}">
    ${pairs.map(({friend,reply},i)=>{
      if (state.oneTurn && i!==position) return '';
      return `<section class="turn" aria-label="Del ${i+1} av ${pairs.length}"
        data-index="${i}" aria-current="${state.oneTurn || state.line[t.id]===i}">
        ${state.oneTurn?`<div class="eyebrow">Del ${i+1} av ${pairs.length}</div>`:''}
        ${friend?`<div class="bubble friend" data-line="${friend.id}">
          <button class="bubble-text" data-do="line" data-index="${i}">
            <span class="speaker">${friend.speaker}</span>${friend.marked}${english(friend.id,friend.en)}
          </button>
          ${dialogAudio(friend)}
            ${revealButton(friend.id,'replik '+(i+1))}
        </div>`:''}
        ${reply?`<div class="response">
          <div class="bubble me" data-line="${reply.id}">
            <button class="bubble-text" data-do="line" data-index="${i}">
              <span class="speaker">Du</span>
              <span class="cue">${reply.instruction}${english(reply.id,reply.instructionEn,'-cue')}</span>
              ${dialogueWords(reply)}
            </button>
            ${dialogAudio(reply)}
            ${revealButton(reply.id,'ditt svar '+(i+1),true,reply.extraEn)}
          </div>
          <details class="variants">
            <summary>Fler sätt att svara (${reply.alternatives.length})${icon('down')}</summary>
            ${reply.alternatives.map((alt,n)=>`<div class="alternative" data-line="${alt.id}">
              <div class="speaker">Svar ${n+2}</div>${dialogueWords(alt)}
              ${dialogAudio(alt)}
            ${revealButton(alt.id,'alternativ '+(n+2),false,alt.extraEn)}</div>`).join('')}
          </details>
        </div>`:''}
      </section>`;
    }).join('')}
    <p class="empty-selection" hidden>Visa kända för att välja repliker.</p>
  </div>`;
}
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
  const single = player.byClip.has(scope);
  const waiting = status==='gap' && prefs.gap;
  const pos=item ? queue.indexOf(item)+1 : 0;
  const text=waiting?'Din tur att upprepa':
    single?clipLabel(item):scope.startsWith('group:')?groupNames[scope.slice(6)]:isDialog(current)?'Dialog':'Modellsvar';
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
    if (item.kind!=='prompt') state.line[item.task.id]=item.index;
    if (current && current!==item.task) {
      history.replaceState(null,'','#'+item.task.id);
      render();
      return;
    }
    if (current) {
      if (item.kind!=='prompt') setLine(item.index);
    }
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
    const row=input.closest('.line-row,.bubble');
    if (!row) return;
    row.classList.toggle('excluded',!input.checked);
    row.hidden=prefs.hideKnown && !input.checked && item?.id!==id;
    row.classList.toggle('playing-row',item?.id===id);
  });
  document.querySelectorAll('[data-clip]').forEach(button=>{
    const on=item?.id===button.dataset.clip && active;
    const clip=player.byClip.get(button.dataset.clip);
    button.innerHTML=icon(on?'pause':'play')+(clip.kind==='prompt'?(on?'Pausa uppgiften':'Lyssna på uppgiften'):'');
    const title=(on?'Pausa ':'Spela ')+clipLabel(clip).toLowerCase();
    button.setAttribute('aria-label',title);
    button.title=title;
  });
  if (isDialog(current)) {
    for (const row of document.querySelectorAll('.alternative')) {
      const playing=row.dataset.line===item?.id;
      row.classList.toggle('playing-row',playing);
      if (playing) row.closest('details').open=true;
    }
    for (const turn of document.querySelectorAll('.turn')) {
      turn.hidden=Array.from(turn.querySelectorAll('.bubble')).every(el=>el.hidden) &&
        !turn.querySelector('.alternative.playing-row');
    }
  }
  $('.transport-slot').innerHTML=playBar();
  const bulk=$('[data-do=topic]');
  bulk.innerHTML=player.scope===current.id && active ? icon('pause')+'Pausa' : icon('play')+'Spela valda';
  const empty=$('.empty-selection');
  if (empty) empty.hidden=n>0 || !prefs.hideKnown;
  if (follow && item && item.kind!=='prompt') revealLine();
}
function openQueue(scope,first) {
  const queue=player.queue(scope);
  if (!queue.length) {
    if (!current && byId(scope)) location.hash=scope;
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
  if (isDialog(current)) {
    const n=indexOfLine()+dir;
    if (n>=0 && n<unitCount()) {
      if (player.item) player.start(current.id,firstLineOfTurn(current,n).id);
      else {setLine(n);syncSound();}
    }
    return;
  }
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
    case 'all': openQueue('group:'+(current ? groupOf(current) : groupOf(activeGroup()[0]))); break;
    case 'topic': player.scope===current.id ? player.toggle():player.start(current.id); break;
    case 'clip':
      if (player.item?.id===btn.dataset.clip) player.toggle();
      else player.start(btn.dataset.clip);
      break;
    case 'toggle':
      if (player.item) player.toggle();
      else player.start(current.id, isDialog(current)?firstLineOfTurn(current,indexOfLine()).id:current.lines[indexOfLine()].id);
      break;
    case 'stop': player.stop(); break;
    case 'previous':
    case 'forward': {
      const dir=btn.dataset.do==='previous'?-1:1;
      if (player.item && !player.byClip.has(player.scope)) player.move(dir);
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
  const info=isDialog(t)?'3 svar per tur':groupOf(t)==='r'?'1 situation':groupOf(t)==='a'?'1 uppgift':t.questions.length+' frågor';
  return `<section class="hero" aria-label="Modellsvar">
    ${art}
    <div class="hero-copy">
      <div class="eyebrow badge">${icon('chat')}${label(t)}</div>
      <h1 class="${t.title.length>17?'long':''}"><a href="#${t.id}">${t.title}</a></h1>
      <div class="meta"><span>${icon('book')}${lineCount(t)}</span><span>${icon('chat')}${info}</span></div>
      <div class="actions">${hasAudio(t)?`<button class="primary" data-do="listen" data-id="${t.id}">${icon('play')}Lyssna</button>`:`<a class="primary" href="#${t.id}">${resume?'Fortsätt läsa':isDialog(t)?'Läs dialog':'Läs modellsvar'}${icon('arrow')}</a>`}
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
          <div class="muted">${hasAudio(t)?`<span class="recorded" aria-label="Ljud finns">${icon('wave')}</span>`:''}${isDialog(t)?lineCount(t):state.line[t.id] ? `Mening ${state.line[t.id]+1} av ${t.lines.length}` : lineCount(t)}</div>
        </div>
      </a>
      ${bookmark(t)}
    </article>`).join('')}</div>`;
}
function home() {
  const list=activeGroup();
  const heading={b:'Alla ämnen',s:'Dialoger',r:'Situationer',a:'Åsikter'}[groupOf(list[0])];
  main.innerHTML = `<div class="wrap">${categories()}${hero(suggested())}
    <div class="section-title"><h2>${heading}<span class="count">${list.length}</span></h2>
      <div class="list-tools">
        ${list.some(hasAudio)?`<button class="plain play-all" data-do="all" title="Spela alla valda meningar">${icon('play')}Spela alla</button>`:''}
        <button class="round compact" data-do="compact" aria-pressed="${state.compact}" aria-label="Kompakt lista">${icon('list')}</button>
      </div>
    </div>${grid(list)}</div>`;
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

const singleMode = () => isDialog(current) ? state.oneTurn : state.single;
const unitCount = () => isDialog(current) ? turns(current).length : current.lines.length;
const indexOfLine = () => Math.min(state.line[current.id] || 0, unitCount()-1);
const withExtra = line => line.opt ? `<span class="extra-tag">+ extra</span>${line.marked}` : line.marked;
function transcript() {
  if (isDialog(current)) return conversation(current);
  const i = indexOfLine();
  const lines = current.lines;
  if (state.single) {
    return `<div class="single" aria-live="polite">
      <div class="single-buttons"><div class="eyebrow">Mening ${i+1} av ${lines.length}</div>${revealButton(lines[i].id,'mening '+(i+1))}${lineButtons(lines[i],i)}</div>
      <p data-line="${lines[i].id}">${withExtra(lines[i])}${english(lines[i].id,lines[i].en)}</p>
      <progress value="${i+1}" max="${lines.length}" aria-label="Mening"></progress>
    </div>`;
  }
  return `<div class="answer">${lines.map((line,n) => `
    <div class="line-row ${CLIPS[line.id]?'voiced':''}">
    <button class="sentence" data-do="line" data-index="${n}" data-line="${line.id}"
      aria-current="${state.line[current.id]===n}">
      <span class="number">${String(n+1).padStart(2,'0')}</span>
      <span>${withExtra(line)}${english(line.id,line.en)}</span>
    </button>${revealButton(line.id,'mening '+(n+1))}${lineButtons(line,n)}</div>`).join('')}
    <p class="empty-selection" hidden>Markera alla meningar ovan eller visa kända för att välja fler.</p></div>`;
}
function controls() {
  const list = groups[groupOf(current)];
  const n = list.indexOf(current);
  const atStart = indexOfLine()===0;
  const atEnd = indexOfLine()===unitCount()-1;
  const prev = list[(n-1+list.length)%list.length], next = list[(n+1)%list.length];
  const noun = {b:'ämne',s:'dialog',r:'situation',a:'åsikt'}[groupOf(current)];
  const prevLink = `<a class="soft" href="#${prev.id}">${icon('back')}${{b:'Förra ämnet',s:'Förra dialogen',r:'Förra situationen',a:'Förra åsikten'}[groupOf(current)]}</a>`;
  const nextLink = `<a class="primary" href="#${next.id}">Nästa ${noun}${icon('arrow')}</a>`;
  if (!singleMode() || hasAudio(current)) return prevLink + nextLink;
  return (atStart ? prevLink : `<button class="soft" data-do="prev">${icon('back')}Föregående</button>`) +
    (atEnd ? nextLink : `<button class="primary" data-do="next">Nästa ${isDialog(current)?"del":"mening"}${icon('arrow')}</button>`);
}
function reader(t) {
  state.featured = t.id;
  state.group = groupOf(t);
  state.recent = [t.id,...state.recent.filter(id=>id!==t.id)].slice(0,total);
  save();
  header.innerHTML = `<div class="narrow bar">
    <a class="plain" href="#${returnPage}" aria-label="Tillbaka">${icon('back')}<span>Tillbaka</span></a>
    <span class="eyebrow">${label(t)}</span>
    <div class="reader-tools">${translateAllButton()}<button class="round" data-do="settings" aria-label="Textinställningar">Aa</button>${bookmark(t)}</div>
    </div>`;
  main.innerHTML = `<div class="narrow study ${hasAudio(t)?'listening':''}">
    <div class="task-title"><div class="thumb">${topicArt(t.id)}</div>
      <div><h1>${t.title}</h1>${english(t.id,t.titleEn)}<p class="muted">${isDialog(t)?'Dialog':'Modellsvar'} · ${lineCount(t)}</p></div>
    </div>
    ${hasAudio(t)?`<div class="topic-queue"><button class="plain" data-do="topic">Spela valda</button>
      <button class="plain" data-do="all">${icon('list')}Spela alla · ${groupNames[groupOf(t)]}</button></div>`:''}
    <details class="model">
      <summary>${icon('chat')}${groupOf(t)==='b'?`Frågor (${t.questions.length})`:groupOf(t)==='a'?'Uppgift':'Situation'}${icon('down')}</summary>
      ${t.prompt && CLIPS[t.prompt.id]?`<button class="plain listen-prompt" data-do="clip" data-clip="${t.prompt.id}">${icon('play')}Lyssna på uppgiften</button>`:''}
      ${t.questions.length>1?`<ol>${t.questions.map((q,i)=>`<li>${promptText(t,i)}</li>`).join('')}</ol>`:`<p class="scenario">${promptText(t,0)}</p>`}
    </details>
    <div class="mode" role="group" aria-label="Visning">
      <button data-do="full" aria-pressed="${!singleMode()}">${isDialog(t)?'Hela dialogen':'Hela svaret'}</button>
      <button data-do="single" aria-pressed="${singleMode()}">${isDialog(t)?'En del i taget':'En mening i taget'}</button>
    </div>
    ${hasAudio(t)?selectionBar():''}
    <section id="transcript" aria-label="${isDialog(t)?'Dialog':'Modellsvar'}">${transcript()}</section>
    ${hasAudio(t)?`<div class="controls inline-nav">${controls()}</div>
      <div class="dock transport-slot">${playBar()}</div>`:
      `<div class="dock"><div class="controls">${controls()}</div></div>`}
  </div>`;
}
function revealLine() {
  const line = isDialog(current) ? ($('.playing-row') || $('.turn[aria-current=true] .bubble')) :
    state.single ? $('.single p') : $('.sentence[aria-current=true]');
  if (line) {
    const rect = line.getBoundingClientRect();
    if (rect.height && (rect.bottom > $('.dock').getBoundingClientRect().top || rect.top < header.offsetHeight))
      line.scrollIntoView({block:'center'});
  }
}
function setLine(i) {
  if (i<0 || i>=unitCount()) return;
  state.line[current.id] = i;
  save();
  if (singleMode()) {
    $('#transcript').innerHTML = transcript();
    const action = document.activeElement?.dataset.do;
    $('.controls').innerHTML = controls();
    if (action==='next' || action==='prev') {
      const position = action==='next' ? 'last' : 'first';
      $('.controls > :'+position+'-child').focus({preventScroll:true});
    }
  } else {
    document.querySelectorAll('.sentence,.turn').forEach(el=>el.setAttribute('aria-current',String(+el.dataset.index===i)));
  }
  revealLine();
}
function setMode(single) {
  if (isDialog(current)) state.oneTurn=single;
  else state.single=single;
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
  if (target!==previousTask) translationExceptions.clear();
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
    case 'translate':
    case 'english': toggleEnglish(btn); break;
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
      const options = activeGroup().filter(t => t!==suggested());
      state.featured = options[Math.floor(Math.random()*options.length)].id;
      save();
      $('.hero').outerHTML = hero(suggested());
      $('[data-do=shuffle]').focus({preventScroll:true});
      break;
    }
    case 'settings': settings(); break;
    case 'close': dialog.close(); break;
    case 'category':
      state.group=btn.dataset.group;
      save();
      home();
      $(`[data-group="${state.group}"]`).focus({preventScroll:true});
      break;
    case 'compact':
      state.compact = !state.compact;
      btn.setAttribute('aria-pressed',String(state.compact));
      applyOptions();
      save();
      break;
    case 'line': {
      const i=+btn.dataset.index;
      if (isDialog(current)) {
        const id=btn.closest('[data-line]').dataset.line;
        if (!player.item) {setLine(i);syncSound();}
        else if (player.item.id===id) player.toggle();
        else player.start(included(id)?current.id:id,id);
        break;
      }
      if (player.item && CLIPS[btn.dataset.line]) {
        if (player.item.id===btn.dataset.line) player.toggle();
        else if (included(btn.dataset.line)) player.start(player.byClip.has(player.scope)?current.id:player.scope,btn.dataset.line);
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
      if (player.item && !player.byClip.has(player.scope)) player.move(dir);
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
