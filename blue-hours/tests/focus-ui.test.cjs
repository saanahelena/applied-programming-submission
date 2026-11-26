const {test}=require('node:test');const assert=require('node:assert/strict');const vm=require('node:vm');const fs=require('node:fs');const path=require('node:path');
function setup(){
 let now=100000,interval;const items=new Map(),data=new Map(),attrs=new Map();
 class El{constructor(){this.style={};this.children=[];this.textContent='';this.value='';this.hidden=false;}setAttribute(k,v){this[k]=v;}removeAttribute(){}append(x){this.children.push(x);}replaceChildren(){this.children=[];}cloneNode(){return new El();}}
 const get=id=>{if(!items.has(id))items.set(id,new El());return items.get(id);};
 class Audio{constructor(){this.sampleRate=20;this.currentTime=0;this.destination={};this.state='suspended';}createGain(){return {gain:{value:0,setTargetAtTime(v){this.value=v;}},connect(){}};}createBuffer(ch,n){return {getChannelData:()=>new Float32Array(n)}}createBufferSource(){return {connect(){},start(){}};}createBiquadFilter(){return {frequency:{},connect(){}};}createOscillator(){return {frequency:{},connect(){},start(){}};}async resume(){this.state='running';}async suspend(){this.state='suspended';}}
 const context={document:{getElementById:get,querySelectorAll:()=>[],createElement:()=>new El(),addEventListener(){}},window:{addEventListener(){}},localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)},navigator:{locks:{request:async(k,fn)=>fn()}},Date:class extends Date{static now(){return now;}},crypto:{randomUUID:()=>`id-${now}`},setInterval:fn=>{interval=fn;},setTimeout:fn=>fn(),AudioContext:Audio,read:(k,f)=>data.has(k)?JSON.parse(data.get(k)):f,save:(k,v)=>data.set(k,JSON.stringify(v)),FocusEngine:require('../focus-engine.js')};
 vm.createContext(context);vm.runInContext(fs.readFileSync(path.join(__dirname,'../focus.js'),'utf8'),context);
 return {get,data,advance:ms=>{now+=ms;interval();}};
}
const flush=()=>new Promise(r=>setImmediate(r));
test('focus controls persist pause, resume, completion and one collectible',async()=>{
 const s=setup();s.get('focus-toggle').onclick();await flush();assert.equal(s.get('focus-toggle').textContent,'Pause focus');
 s.advance(60000);assert.equal(s.get('focus-time').textContent,'24:00');s.get('focus-toggle').onclick();await flush();assert.equal(s.get('focus-toggle').textContent,'Resume growing');
 s.advance(60000);assert.equal(s.get('focus-time').textContent,'24:00');s.get('focus-toggle').onclick();await flush();s.advance(1440000);await flush();assert.equal(s.get('reef-count').textContent,'1 coral');assert.equal(s.get('reef-garden').children.length,1);s.advance(1000);await flush();assert.equal(s.get('reef-garden').children.length,1);
});
test('session cancellation has a confirmation and no reward',async()=>{const s=setup();s.get('focus-toggle').onclick();await flush();s.get('focus-end').onclick();assert.equal(s.get('end-confirm').hidden,false);s.get('end-no').onclick();assert.equal(s.get('end-confirm').hidden,true);s.get('end-yes').onclick();await flush();assert.equal(s.get('focus-toggle').textContent,'Plant & focus');assert.equal(s.get('reef-count').textContent,'0 corals');});
test('waves start only on request, volume saves, and pause suspends',async()=>{const s=setup();assert.equal(s.get('waves-toggle')['aria-pressed'],undefined);await s.get('waves-toggle').onclick();assert.equal(s.get('waves-toggle')['aria-pressed'],'true');s.get('waves-volume').value='17';s.get('waves-volume').oninput();assert.equal(s.data.get('wave-volume'),'17');await s.get('waves-toggle').onclick();assert.equal(s.get('waves-toggle')['aria-pressed'],'false');});
