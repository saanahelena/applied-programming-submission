'use strict';
const FocusEngine = (() => {
 const empty = () => ({active:null,reef:[]});
 const remaining = (a,now) => !a ? 0 : a.status==='running' ? Math.max(0,a.endsAt-now) : a.remaining;
 function settle(state,now) {
  const a=state.active;
  if(a && a.status==='running' && remaining(a,now)===0) {
   if(!state.reef.some(c=>c.id===a.id)) state.reef.push({id:a.id,coral:a.coral,minutes:a.duration/60000,finishedAt:a.endsAt});
   state.active={...a,status:'complete',remaining:0};
  }
  return state;
 }
 function act(state,action,now,args={}) {
  state=settle(JSON.parse(JSON.stringify(state)),now);
  const a=state.active;
  if(action==='start' && (!a || a.status==='complete')) {
   const minutes=[15,25,50].includes(args.minutes)?args.minutes:25;
   state.active={id:args.id,coral:['rose','gold','mint'].includes(args.coral)?args.coral:'rose',duration:minutes*60000,remaining:minutes*60000,endsAt:now+minutes*60000,status:'running'};
  }
  if(action==='pause' && a?.status==='running') state.active={...a,remaining:remaining(a,now),status:'paused'};
  if(action==='resume' && a?.status==='paused') state.active={...a,endsAt:now+a.remaining,status:'running'};
  if(action==='cancel' && a?.status!=='complete') state.active=null;
  return state;
 }
 return {empty,remaining,settle,act};
})();
if(typeof module!=='undefined') module.exports=FocusEngine;
