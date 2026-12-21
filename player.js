'use strict';

// Keep the same audio element between sentences for mobile browsers and lock screens.
class TalaPlayer {
  constructor(audio, tasks, clips, changed, notify) {
    this.audio = audio;
    this.changed = changed;
    this.notify = notify;
    // A dialogue queues one natural exchange at a time. Optional replies and
    // task prompts have their own play buttons, outside the default playlist.
    this.tracks = tasks.flatMap(task => {
      const entries=[];
      let turn=-1;
      function add(line,index,kind,position) {
        const sources=clips[line.id];
        if (sources?.length) entries.push({...line,index,kind,position,task,sources});
      }
      if (task.prompt) add(task.prompt,0,'prompt',0);
      task.lines.forEach((line,position)=>{
        if (line.speaker && (position===0 || line.speaker!=='Du')) turn++;
        const index=line.speaker ? turn : position;
        add(line,index,'main',position);
        for (const alt of line.alternatives || []) add(alt,index,'alternative',position);
      });
      return entries;
    });
    this.byClip = new Map(this.tracks.map(item=>[item.id,item]));
    this.voices = Math.max(1,...this.tracks.map(item=>item.sources.length));
    this.prefs = {rate:1,loop:false,gap:false,skip:{},hideKnown:false,voice:'1'};
    try { Object.assign(this.prefs, JSON.parse(localStorage.getItem('fraser-pwa'))); } catch {}
    if (![.75,1].includes(this.prefs.rate)) this.prefs.rate=1;
    if (this.voices===1) this.prefs.voice='1';
    this.item = null;
    this.scope = '';
    this.status = 'stopped';
    this.serial = 0;
    this.failed = new Set();
    audio.addEventListener('ended',()=>this.ended());
    audio.addEventListener('error',()=>{ if (audio.error) this.error(this.serial); });
    audio.addEventListener('pause',()=>{
      if (!audio.ended && audio.paused && !audio.error && this.status==='playing') {
        this.status='paused';
        this.update();
      }
    });
    audio.addEventListener('playing',()=>{
      if (!audio.paused && this.item && this.status!=='playing') {
        this.status='playing';
        this.update();
      }
    });
    this.mediaKeys();
  }
  get active() { return this.status==='playing' || this.status==='gap'; }
  get selected() { return this.tracks.filter(item=>item.kind==='main' && !this.prefs.skip[item.id]); }
  queue(scope=this.scope) {
    if (this.byClip.has(scope)) return [this.byClip.get(scope)];
    if (scope.startsWith('group:')) return this.selected.filter(item=>item.task.id[0]===scope.slice(6));
    return this.selected.filter(item=>scope==='all' || item.task.id===scope);
  }
  update(follow=false) {
    try {
      if ('mediaSession' in navigator) navigator.mediaSession.playbackState =
        !this.item ? 'none' : this.active ? 'playing' : 'paused';
    } catch {}
    this.changed(follow);
  }
  save() {
    try {localStorage.setItem('fraser-pwa',JSON.stringify(this.prefs));}
    catch {this.notify('Det går inte att spara ljudinställningarna.');}
  }
  check(ids, included) {
    for (const id of ids) {
      if (included) delete this.prefs.skip[id];
      else this.prefs.skip[id]=true;
    }
    this.save();
    if (this.item && this.prefs.skip[this.item.id] && !this.byClip.has(this.scope)) {
      const next=this.neighbor(1);
      if (next && this.active) this.play(next);
      else this.stop();
    } else this.update();
  }
  option(name, value) {
    this.prefs[name] = value;
    this.save();
    if (name==='rate') this.rate();
    if (name==='voice' && this.item && this.status==='playing') return this.play(this.item);
    if (name==='gap' && !value && this.status==='gap') return this.move(1);
    this.update();
  }
  rate() {
    this.audio.defaultPlaybackRate=this.prefs.rate;
    this.audio.playbackRate=this.prefs.rate;
    this.audio.preservesPitch=true;
  }
  start(scope, first) {
    const queue = this.queue(scope);
    if (!queue.length) return this.notify('Markera minst en mening för att lyssna.');
    this.scope=scope;
    this.failed.clear();
    this.play(queue.find(item=>item.id===first) || queue[0]);
  }
  neighbor(direction,wrap=this.prefs.loop) {
    const queue=this.queue().filter(item=>!this.failed.has(item.id));
    const position=this.tracks.indexOf(this.item);
    const order=direction>0?queue:queue.reverse();
    return order.find(item=>(this.tracks.indexOf(item)-position)*direction>0) || (wrap?order[0]:null);
  }
  play(item, fallback=false) {
    clearTimeout(this.timer);
    const serial=++this.serial;
    this.item=item;
    this.status='playing';
    const {sources}=item;
    const choice=this.prefs.voice==='mix'?this.tracks.indexOf(item)%this.voices:Number(this.prefs.voice)-1;
    this.source=fallback?sources[0]:(sources[choice] || sources[0]);
    this.audio.preload='auto';
    this.audio.src=this.source;
    this.rate();
    this.attempt(serial);
    try {
      if ('mediaSession' in navigator) navigator.mediaSession.metadata=new MediaMetadata({
        title:item.text,artist:item.task.title,album:'Tala YKI',
        artwork:[{src:'icons/icon-512.png',sizes:'512x512',type:'image/png'}]
      });
    } catch {}
    this.update(true);
  }
  attempt(serial) {
    this.audio.play().catch(e=>{
      if (serial!==this.serial || !this.item || this.status!=='playing') return;
      if (e.name==='NotAllowedError' || e.name==='AbortError') {
        this.status='paused';
        this.notify('Tryck på spela för att fortsätta.');
        this.update();
      } else this.error(serial);
    });
  }
  error(serial) {
    if (!this.item || serial!==this.serial) return;
    if (this.source!==this.item.sources[0]) return this.play(this.item,true);
    this.failed.add(this.item.id);
    this.notify(`Ljudet saknas för mening ${this.item.index+1}.`);
    this.move(1);
  }
  ended() {
    if (!this.item || !this.audio.ended || this.status!=='playing') return;
    if (!this.neighbor(1)) return this.stop();
    const duration=Number.isFinite(this.audio.duration)?this.audio.duration:2;
    // Keep the next play() in the ended callback when the screen is locked.
    if (document.hidden && !this.prefs.gap) return this.move(1);
    this.wait(this.prefs.gap?Math.max(1500,duration*1100/this.prefs.rate+600):300);
  }
  wait(ms) {
    this.status='gap';
    this.deadline=Date.now()+ms;
    this.timer=setTimeout(()=>this.move(1),ms);
    if (this.prefs.gap) this.update();
  }
  move(direction) {
    if (!this.item) return;
    const item=this.neighbor(direction);
    if (item) this.play(item);
    else if (direction<0) this.play(this.item);
    else this.stop();
  }
  toggle() {
    if (!this.item) return;
    if (this.status==='gap') {
      clearTimeout(this.timer);
      this.remaining=Math.max(0,this.deadline-Date.now());
      this.status='paused-gap';
    } else if (this.status==='paused-gap') {
      this.wait(this.remaining);
    } else if (this.active) {
      this.status='paused';
      this.audio.pause();
    } else {
      this.status='playing';
      this.attempt(this.serial);
    }
    this.update();
  }
  stop() {
    clearTimeout(this.timer);
    this.serial++;
    this.item=null;
    this.scope='';
    this.status='stopped';
    this.audio.pause();
    this.audio.preload='none';
    this.audio.removeAttribute('src');
    this.audio.load();
    try {if ('mediaSession' in navigator) navigator.mediaSession.metadata=null;} catch {}
    this.update();
  }
  mediaKeys() {
    if (!('mediaSession' in navigator)) return;
    const actions={play:()=>{if (!this.active) this.toggle();}, pause:()=>{if(this.active) this.toggle();},
      stop:()=>this.stop(),nexttrack:()=>this.move(1),previoustrack:()=>this.move(-1)};
    for (const [key,action] of Object.entries(actions)) {
      try { navigator.mediaSession.setActionHandler(key,action); } catch {}
    }
  }
  async download(report) {
    if (this.downloading) return;
    this.downloading=true;
    try {
      const urls=this.tracks.flatMap(item=>item.sources);
      const cache=await caches.open('tala-audio-'+new URL('./',location.href).href);
      let done=0, missing=0;
      for (const url of urls) {
        try {
          if (!(await cache.match(url))) {
            const response=await fetch(url);
            if (response.status!==200 || response.headers.get('content-type')?.includes('text/')) throw Error();
            await cache.put(url,response);
          }
        } catch { missing++; }
        report(`${++done} av ${urls.length} …`);
      }
      report(missing?`${done-missing} sparade. ${missing} saknas.`:`Alla ${done} ljudfiler finns offline.`);
    } catch {report('Det gick inte att spara ljudet offline.');}
    finally {this.downloading=false;}
  }
}
