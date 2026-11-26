'use strict';
const $ = id => document.getElementById(id);
const prefix = 'blue-hours:';
function read(key, fallback) { try { return JSON.parse(localStorage.getItem(prefix + key)) ?? fallback; } catch { return fallback; } }
function save(key, value) { try { localStorage.setItem(prefix + key, JSON.stringify(value)); $('save-error').hidden = true; } catch { $('save-error').textContent = 'Your browser could not save this change. Please keep this tab open and free some storage.'; $('save-error').hidden = false; } }
function readItems(key) {
 const items = read(key, []);
 return Array.isArray(items) ? items.filter(item => item && typeof item === 'object' && typeof item.id === 'string' && typeof item.text === 'string') : [];
}
let tasks = readItems('tasks');
let notes = readItems('notes').slice(0, 8);
let paused = read('paused', false);
function tick() { const now = new Date(); $('clock').textContent = now.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',hour12:false}); $('date').textContent = now.toLocaleDateString('en', {weekday:'long',month:'long',day:'numeric'}); }
tick(); setInterval(tick, 1000);
function motion() { document.body.classList.toggle('paused', !!paused); $('motion').textContent = paused ? 'Resume ocean' : 'Pause ocean'; $('motion').setAttribute('aria-pressed', String(!!paused)); }
motion(); $('motion').onclick = () => { paused = !paused; save('paused', paused); motion(); };
function renderTasks() {
  $('task-list').replaceChildren();
  for (const task of tasks) {
    const li = document.createElement('li'); li.classList.toggle('done', task.done);
    const check = document.createElement('input'); check.type = 'checkbox'; check.checked = task.done; check.setAttribute('aria-label', 'Complete ' + task.text);
    check.onchange = () => { task.done = check.checked; save('tasks', tasks); li.classList.toggle('done', task.done); counts(); };
    const span = document.createElement('span'); span.textContent = task.text;
    const remove = document.createElement('button'); remove.className = 'delete'; remove.textContent = '×'; remove.setAttribute('aria-label', 'Delete ' + task.text);
    remove.onclick = () => { tasks = tasks.filter(t => t.id !== task.id); save('tasks', tasks); renderTasks(); };
    li.append(check, span, remove); $('task-list').append(li);
  } counts();
}
function counts() { const done = tasks.filter(t => t.done).length; $('count').textContent = tasks.length - done; $('empty').hidden = tasks.length > 0; $('progress').textContent = tasks.length ? `${done} of ${tasks.length} little things done` : 'Your own pace.'; $('clear').hidden = !done; }
$('task-form').onsubmit = event => { event.preventDefault(); const text = $('task-input').value.trim(); if (!text) return; tasks.push({id:crypto.randomUUID(),text,done:false}); save('tasks', tasks); $('task-input').value = ''; renderTasks(); };
$('clear').onclick = () => { tasks = tasks.filter(t => !t.done); save('tasks', tasks); renderTasks(); }; renderTasks();
function clampNote(note, el) { const width = $('notes').clientWidth; const height = $('notes').clientHeight; note.x = Math.max(0, Math.min(Number(note.x) || 0, Math.max(0, width - el.offsetWidth))); note.y = Math.max(0, Math.min(Number(note.y) || 0, Math.max(0, height - el.offsetHeight))); el.style.left = note.x + 'px'; el.style.top = note.y + 'px'; }
function renderNotes() {
 $('notes').replaceChildren();
 notes.forEach((note, index) => {
  const el = document.createElement('article'); el.className = 'note';
  const head = document.createElement('div'); head.className = 'note-head'; head.tabIndex = 0; head.setAttribute('role','button'); head.setAttribute('aria-label','Move note with arrow keys, or drag'); head.textContent = 'A little thought';
  const remove = document.createElement('button'); remove.className = 'delete'; remove.textContent = '×'; remove.setAttribute('aria-label', 'Delete sticky note'); remove.onclick = () => { notes = notes.filter(n => n.id !== note.id); save('notes', notes); renderNotes(); };
  const area = document.createElement('textarea'); area.placeholder = 'Leave a thought here…'; area.setAttribute('aria-label','Sticky note text'); area.maxLength = 8000; area.value = note.text; area.oninput = () => { note.text = area.value; save('notes', notes); };
  const foot = document.createElement('div'); foot.className = 'note-foot'; foot.textContent = 'Yours to keep. Saved as you type.';
  head.append(remove); el.append(head,area,foot); $('notes').append(el); clampNote(note,el);
  let drag;
  head.onpointerdown = e => { if (e.target === remove) return; drag = {x:e.clientX-note.x,y:e.clientY-note.y}; head.setPointerCapture(e.pointerId); el.style.zIndex = '10'; };
  head.onpointermove = e => { if (!drag) return; note.x = e.clientX-drag.x; note.y = e.clientY-drag.y; clampNote(note,el); };
  const end = () => { if (!drag) return; drag = null; el.style.zIndex = ''; save('notes',notes); }; head.onpointerup = end; head.onpointercancel = end;
  head.onkeydown = e => { if (e.target !== head || !['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) return; e.preventDefault(); note.x += e.key === 'ArrowRight' ? 10 : e.key === 'ArrowLeft' ? -10 : 0; note.y += e.key === 'ArrowDown' ? 10 : e.key === 'ArrowUp' ? -10 : 0; clampNote(note,el); save('notes',notes); };
 });
 $('new-note').disabled = notes.length >= 8; $('new-note').textContent = notes.length >= 8 ? '8 notes · all cozy' : '＋ Sticky note';
}
$('new-note').onclick = () => { if (notes.length >= 8) return; notes.push({id:crypto.randomUUID(),text:'',x:notes.length*24,y:notes.length*18}); save('notes',notes); renderNotes(); $('notes').lastElementChild.querySelector('textarea').focus(); };
renderNotes(); window.addEventListener('resize', () => { [...$('notes').children].forEach((el,i) => clampNote(notes[i],el)); });
function spotifyURL(value) { try { const url = new URL(value); const match = url.pathname.match(/^\/(?:intl-[a-z]+\/)?(playlist|album|track|episode|show|artist)\/([A-Za-z0-9]{22})\/?$/); return url.protocol === 'https:' && url.hostname === 'open.spotify.com' && match ? `https://open.spotify.com/${match[1]}/${match[2]}` : null; } catch { return null; } }
function renderSpotify(value) {
 const url = spotifyURL(value); $('player').replaceChildren(); $('spotify-remove').hidden = !url; $('spotify-open').href = url || 'https://open.spotify.com'; $('spotify-input').value = url || '';
 if (!url) return;
 const frame = document.createElement('iframe'); frame.title = 'Spotify player'; frame.src = url.replace('open.spotify.com/','open.spotify.com/embed/') + '?utm_source=generator&theme=0'; frame.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture'; frame.loading = 'lazy'; $('player').append(frame);
 $('spotify-message').textContent = 'Playback is provided by Spotify and may be a preview. Use Open Spotify if playback is unavailable.';
}
$('spotify-form').onsubmit = e => { e.preventDefault(); const url = spotifyURL($('spotify-input').value.trim()); if (!url) { $('spotify-message').textContent = 'Please use a full open.spotify.com playlist, album or song link.'; return; } save('spotify',url); renderSpotify(url); };
$('spotify-remove').onclick = () => { save('spotify',''); renderSpotify(''); $('spotify-message').textContent = 'Paste a link from Spotify → Share → Copy link.'; };
renderSpotify(read('spotify',''));
window.addEventListener('storage', e => { if(e.key === prefix+'tasks') {tasks = readItems('tasks');renderTasks();} if(e.key === prefix+'notes' && !document.activeElement.closest('.note')) {notes = readItems('notes').slice(0, 8);renderNotes();} if(e.key === prefix+'spotify') renderSpotify(read('spotify','')); if(e.key === prefix+'paused'){paused=read('paused',false);motion();} });
