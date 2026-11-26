'use strict';
(() => {
 const button=document.getElementById('tiktok-load');
 const host=document.getElementById('tiktok-player');
 const status=document.getElementById('tiktok-status');
 let frame=null,timeout=null;
 button.onclick=()=>{
  if(frame){clearTimeout(timeout);host.replaceChildren();frame=null;button.textContent='Load player';status.textContent='Player closed. Load again whenever you like.';return;}
  frame=document.createElement('iframe');frame.title='WaterCore ocean sound — TikTok player';
  frame.src='https://www.tiktok.com/player/v1/7267630222495730950?loop=1&autoplay=0&controls=1&music_info=1&description=0&rel=0';
  frame.allow='autoplay; fullscreen; encrypted-media; picture-in-picture';
  host.append(frame);button.textContent='Close player';status.textContent='Loading your ocean sound…';
  timeout=setTimeout(()=>{status.textContent='If the player is unavailable, use Open original on TikTok below.';},15000);
 };
 window.addEventListener('message',event=>{
  if(!frame || event.origin!=='https://www.tiktok.com' || event.source!==frame.contentWindow || event.data?.['x-tiktok-player']!==true)return;
  const {type,value}=event.data;
  if(type==='onPlayerReady'){clearTimeout(timeout);status.textContent='Press play in the player. Use its speaker control for volume.';}
  if(type==='onStateChange' && value===1){clearTimeout(timeout);status.textContent='Your ocean clip is playing on repeat.';}
  if(type==='onStateChange' && value===2)status.textContent='Paused. Press play whenever you like.';
  if(type==='onPlayerError' || type==='onError'){clearTimeout(timeout);status.textContent='TikTok could not play this clip here. Use Open original on TikTok below.';}
 });
})();
