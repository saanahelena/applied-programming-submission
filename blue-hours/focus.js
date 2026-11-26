'use strict';
(() => {
 const el=id=>document.getElementById(id), key='blue-hours:focus';
 const colors={rose:'#e8a4ab',gold:'#ead09a',mint:'#a7dbbf'};
 let minutes=25,coral='rose',state=load(),gardenSignature='',busy=false;
 function load(){try{const s=JSON.parse(localStorage.getItem(key));return s && Array.isArray(s.reef)?s:FocusEngine.empty();}catch{return FocusEngine.empty();}}
 function reportError(){el('focus-status').textContent='Could not save your session. Please free browser storage and try again.';}
 async function update(action,args={}){
  if(busy)return;busy=true;
  try{await navigator.locks.request('blue-hours-focus',()=>{
   const old=load();const next=FocusEngine.act(old,action,Date.now(),args);
   if(JSON.stringify(old)!==JSON.stringify(next))localStorage.setItem(key,JSON.stringify(next));
   state=next;render();
  });}catch{reportError();}finally{busy=false;}
 }
 function render(){
  const a=state.active,active=a && a.status!=='complete';
  const left=a?FocusEngine.remaining(a,Date.now()):minutes*60000;
  const secs=Math.ceil(left/1000),progress=a?Math.max(0,Math.min(1,1-left/a.duration)):0;
  el('focus-time').textContent=`${String(Math.floor(secs/60)).padStart(2,'0')}:${String(secs%60).padStart(2,'0')}`;
  el('growing-coral').style.color=colors[a?.coral || coral];
  el('growing-coral').style.transform=`scale(${.22+progress*.78})`;
  el('reef-fish').style.opacity=progress>=.75?'1':'0';
  el('focus-options').hidden=!!active;
  el('focus-end').hidden=!active;
  el('focus-toggle').textContent=a?.status==='running'?'Pause focus':a?.status==='paused'?'Resume growing':a?.status==='complete'?'Grow another coral':'Plant & focus';
  el('growth-label').textContent=a?.status==='complete'?'A new coral is now part of your reef!':a?.status==='paused'?'Resting. Your coral will wait.':a?.status==='running'?(progress<.3?'A tiny coral takes root…':progress<.75?'Your coral is branching out…':'Your reef is welcoming new life…'):'Choose a coral to grow';
  const status=a?.status==='complete'?'Session complete. Take a little break—you earned it.':a?.status==='paused'?'Paused. Resume whenever you are ready.':'Your timer continues while you work in other tabs.';
  if(el('focus-status').textContent!==status)el('focus-status').textContent=status;
  el('reef-count').textContent=`${state.reef.length} coral${state.reef.length===1?'':'s'}`;
  el('reef-total').textContent=`${state.reef.reduce((n,c)=>n+c.minutes,0)} focus minutes`;
  if(!active)el('end-confirm').hidden=true;
  const signature=JSON.stringify(state.reef);
  if(signature!==gardenSignature){
   gardenSignature=signature;el('reef-garden').replaceChildren();el('reef-empty').hidden=state.reef.length>0;
   for(const c of state.reef.slice(-60)){
    const button=document.createElement('button');const label=`${c.coral} coral · ${c.minutes} minutes · ${new Date(c.finishedAt).toLocaleDateString()}`;
    button.title=label;button.setAttribute('aria-label',label);
    const svg=el('growing-coral').cloneNode(true);svg.removeAttribute('id');svg.removeAttribute('aria-label');svg.setAttribute('aria-hidden','true');svg.style.transform='none';svg.style.color=colors[c.coral]||colors.rose;
    button.append(svg);button.onclick=()=>{el('focus-status').textContent=label;};el('reef-garden').append(button);
   }
  }
 }
 document.querySelectorAll('[data-minutes]').forEach(b=>{b.onclick=()=>{minutes=Number(b.dataset.minutes);document.querySelectorAll('[data-minutes]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));if(!state.active || state.active.status==='complete')render();};});
 document.querySelectorAll('[data-coral]').forEach(b=>{b.onclick=()=>{coral=b.dataset.coral;document.querySelectorAll('[data-coral]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));if(!state.active || state.active.status==='complete'){el('growing-coral').style.color=colors[coral];}};});
 el('focus-toggle').onclick=()=>{
  const a=load().active;const action=a?.status==='running'?'pause':a?.status==='paused'?'resume':'start';
  update(action,{minutes,coral,id:crypto.randomUUID()});
 };
 el('focus-end').onclick=()=>{el('end-confirm').hidden=false;};
 el('end-no').onclick=()=>{el('end-confirm').hidden=true;};
 el('end-yes').onclick=()=>{el('end-confirm').hidden=true;update('cancel');};
 function refresh(){state=load();if(state.active?.status==='running' && FocusEngine.remaining(state.active,Date.now())===0)update('settle');else render();}
 window.addEventListener('storage',e=>{if(e.key===key)refresh();});document.addEventListener('visibilitychange',refresh);
 setInterval(refresh,1000);refresh();
 // Local synthesized surf: filtered noise with slow wave envelopes. No remote audio or autoplay.
 let ctx=null,master=null,playing=false,working=false;
 let volume=Number(read('wave-volume',30));if(!Number.isFinite(volume))volume=30;volume=Math.max(0,Math.min(100,volume));
 el('waves-volume').value=volume;el('volume-value').textContent=volume+'%';
 function makeWaves(){
  ctx=new AudioContext();master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
  for(let layer=0;layer<2;layer++){
   const frames=ctx.sampleRate*(13+layer*4),buffer=ctx.createBuffer(1,frames,ctx.sampleRate),data=buffer.getChannelData(0);
   let smooth=0;
   for(let i=0;i<frames;i++){const white=Math.random()*2-1;smooth=(smooth+.025*white)/1.025;data[i]=smooth*5;}
   const source=ctx.createBufferSource();source.buffer=buffer;source.loop=true;
   const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=layer?1300:650;
   const swell=ctx.createGain();swell.gain.value=.44;
   const lfo=ctx.createOscillator();lfo.frequency.value=layer?.093:.065;
   const depth=ctx.createGain();depth.gain.value=.34;lfo.connect(depth);depth.connect(swell.gain);
   source.connect(filter);filter.connect(swell);swell.connect(master);source.start();lfo.start();
  }
 }
 function audioUI(){el('waves-toggle').textContent=playing?'Ⅱ Pause':'▶ Play';el('waves-toggle').setAttribute('aria-pressed',String(playing));el('waves-status').textContent=playing?'Gentle waves are playing in this tab.':'Soft, generated surf. Play when you feel like it.';}
 el('waves-toggle').onclick=async()=>{
  if(working)return;working=true;el('waves-toggle').disabled=true;
  try{
   if(!ctx)makeWaves();
   if(playing){master.gain.setTargetAtTime(0,ctx.currentTime,.1);await new Promise(r=>setTimeout(r,350));await ctx.suspend();playing=false;}
   else{await ctx.resume();master.gain.setTargetAtTime(volume/100,ctx.currentTime,.2);playing=true;}
   audioUI();
  }catch{el('waves-status').textContent='Audio could not start. Please try again.';}finally{working=false;el('waves-toggle').disabled=false;}
 };
 el('waves-volume').oninput=()=>{volume=Number(el('waves-volume').value);el('volume-value').textContent=volume+'%';save('wave-volume',volume);if(ctx && playing)master.gain.setTargetAtTime(volume/100,ctx.currentTime,.1);};
})();
