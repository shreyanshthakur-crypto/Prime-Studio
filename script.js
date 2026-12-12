/* ADD YOUR DETAILS HERE. whatsapp: country code and number, digits only.
   Form messages are emailed to this address through formsubmit.co. */
const CONTACT = { email: 'primestudiooooo@gmail.com', whatsapp: '' };
const $ = id => document.getElementById(id);
const all = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* concept demo sites */
const nav = (a, b) => `<div class="dnav"><span>${a}</span><span>${b}</span></div>`;
const tile = (color, name, extra) => `<div class="tile"><div class="sw" style="background:${color}"></div><b>${name}</b>${extra}</div>`;
const add = (n, p) => `<span>₹${p}</span><button type="button" data-add="${p}">Add</button>`;
const DEMOS = {
 cafe: () => `<div class="demo" style="background:#FBF4EA;color:#4a2f1b">${nav('Crumb & Co.','Menu · Visit')}<h4>Fresh bread, baked every morning.</h4><p>Order ahead and pick it up warm.</p><div class="tiles">${tile('#D8A15D','Sourdough',add('Sourdough',180))}${tile('#B9713F','Cinnamon roll',add('Roll',120))}${tile('#E8C77E','Croissant',add('Croissant',110))}</div><p style="margin-top:14px"><b>Your order: <span data-total>₹0</span></b></p></div>`,
 shop: () => `<div class="demo" style="background:#F1F4F2;color:#22332a">${nav('Kaari Crafts','Bag (<span data-count>0</span>)')}<h4>Made by hand, made to last.</h4><div class="tiles">${tile('#A8BBAA','Clay mug',add('Mug',350))}${tile('#C9B79C','Jute tote',add('Tote',420))}${tile('#8FA3B0','Table runner',add('Runner',650))}</div><p style="margin-top:14px"><b>Total: <span data-total>₹0</span></b></p></div>`,
 folio: () => `<div class="demo" style="background:#fff;color:#111827">${nav('Studio Lumen','Photography')}<div class="row">${['All','Portraits','Places'].map((f,i)=>`<button type="button" data-filter="${f}" aria-pressed="${!i}">${f}</button>`).join('')}</div><div class="tiles">${[['Portraits','#C99A86','#6d4c5b'],['Places','#8db3c7','#2f4858'],['Portraits','#e0b77d','#7a4b2a'],['Places','#9bbf8a','#39553b'],['Portraits','#b7a7c9','#453a63'],['Places','#e59f71','#8a3b2e']].map(([c,a,b])=>`<div data-cat="${c}" class="sw" style="height:110px;background:linear-gradient(160deg,${a},${b})" role="img" aria-label="${c} sample"></div>`).join('')}</div></div>`,
 clinic: () => `<div class="demo" style="background:#EEF2F7;color:#1E293B">${nav('Stillwater Studio','Classes · Book')}<h4>Book your session in a few taps.</h4><p>Pick a time for tomorrow.</p><div class="row" style="margin-top:14px">${['7:00 AM','9:30 AM','12:00 PM','4:00 PM','6:30 PM'].map(t=>`<button type="button" data-slot="${t}" aria-pressed="false">${t}</button>`).join('')}</div><p data-booked style="margin-top:16px;font-weight:700">No time selected.</p></div>`
};
all('[data-demo]').forEach(el => el.innerHTML = DEMOS[el.dataset.demo]());
let total = 0, count = 0;
all('[data-open]').forEach(b => b.addEventListener('click', () => { total = count = 0; $('live').innerHTML = DEMOS[b.dataset.open](); $('modal').showModal(); $('modal').scrollTop = 0; }));
$('close').addEventListener('click', () => $('modal').close());
$('modal').addEventListener('click', e => { if (e.target === $('modal')) $('modal').close(); });
$('live').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const L = $('live');
  const press = () => b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
  if (b.dataset.add) { total += +b.dataset.add; count++; L.querySelector('[data-total]').textContent = '₹' + total; const c = L.querySelector('[data-count]'); if (c) c.textContent = count; }
  if (b.dataset.filter) { press(); L.querySelectorAll('[data-cat]').forEach(x => x.hidden = b.dataset.filter !== 'All' && x.dataset.cat !== b.dataset.filter); }
  if (b.dataset.slot) { press(); L.querySelector('[data-booked]').textContent = `Selected: tomorrow at ${b.dataset.slot} (demo only)`; }
});

all('[data-type]').forEach(a => a.addEventListener('click', () => $('type').value = a.dataset.type));

/* enquiry form */
const show = (title, note, text) => { $('dtitle').textContent = title; $('dtext').textContent = note; $('text').textContent = text; $('form').hidden = true; $('done').hidden = false; $('dtitle').focus(); };
$('form').addEventListener('submit', async e => {
  e.preventDefault();
  const n = $('name').value.trim(), r = $('reach').value.trim(), m = $('msg').value.trim();
  if (!n || !r || !m) { $('err').textContent = 'Please fill in your name, email or phone, and message.'; $(!n ? 'name' : !r ? 'reach' : 'msg').focus(); return; }
  $('err').textContent = '';
  const text = `Hello Prime Studio,\nName: ${n}\nContact: ${r}\nProject: ${$('type').value}\n\n${m}`;
  document.querySelectorAll('#send a').forEach(a => a.remove());
  const button = $('form').querySelector('[type=submit]');
  if (button.disabled) return;
  button.disabled = true; button.textContent = 'Sending\u2026';
  let sent = false;
  try {
    const stop = new AbortController(); setTimeout(() => stop.abort(), 10000);
    const res = await fetch('https://formsubmit.co/ajax/' + CONTACT.email, { method: 'POST', signal: stop.signal,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _subject: 'New website enquiry - Prime Studio', _template: 'table', _honey: $('honey').value, Name: n, Contact: r, Project: $('type').value, Message: m }) });
    sent = res.ok && String((await res.json()).success) === 'true';
  } catch (err) {}
  button.disabled = false; button.innerHTML = 'Send Message <span class="arr">&rarr;</span>';
  if (sent) { $('copy').hidden = true; show('Message sent', 'Thank you. We will reply to the contact you gave.', text); $('form').reset(); return; }
  $('copy').hidden = false;
  const link = (label, href) => { const a = document.createElement('a'); a.className = 'btn'; a.textContent = label; a.href = href; a.target = '_blank'; a.rel = 'noopener'; $('send').appendChild(a); };
  if (CONTACT.whatsapp) link('Open WhatsApp', `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`);
  if (CONTACT.email) link('Open email', `mailto:${CONTACT.email}?subject=Website%20enquiry&body=${encodeURIComponent(text)}`);
  const ways = [CONTACT.whatsapp && `WhatsApp +${CONTACT.whatsapp}`, CONTACT.email].filter(Boolean).join(' or ');
  show('Your message is ready', ways ? `One more step: send it to ${ways}.` : 'One more step: copy it and send it to us in a direct message.', text);
});
$('copy').addEventListener('click', () => {
  const fail = () => { const r = document.createRange(); r.selectNodeContents($('text')); getSelection().removeAllRanges(); getSelection().addRange(r); $('copy').textContent = 'Selected, now copy'; };
  try { navigator.clipboard.writeText($('text').textContent).then(() => $('copy').textContent = 'Copied', fail); } catch (e) { fail(); }
});
$('again').addEventListener('click', () => { $('done').hidden = true; $('form').hidden = false; $('copy').textContent = 'Copy message'; });
if (CONTACT.email) { const a = document.createElement('a'); a.href = 'mailto:' + CONTACT.email; a.textContent = CONTACT.email; $('mail').appendChild(a); }

/* motion */
if (!calm) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('reveal'); io.unobserve(e.target); } }), { threshold: .1 });
  all('.r').forEach(el => { if (el.getBoundingClientRect().top > innerHeight) { el.style.setProperty('--d', ([...el.parentElement.children].indexOf(el) % 4) * .09 + 's'); el.classList.add('reveal', 'anim'); io.observe(el); } });
  let px = 0;
  const shift = () => { const r = $('float').getBoundingClientRect(), k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; all('.ui').forEach(u => u.style.setProperty('--y', (k * 30 * u.dataset.s + px * u.dataset.s) + 'px')); };
  addEventListener('scroll', shift, { passive: true });
  $('float').addEventListener('pointermove', e => { const r = $('float').getBoundingClientRect(); px = ((e.clientX - r.left) / r.width - .5) * 14; shift(); });
  shift();
}

/* 3D logo */
(function () {
  if (!window.THREE) return;
  const stage = $('stage');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  stage.prepend(renderer.domElement);
  $('fallback').hidden = true; $('hint').hidden = false;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(35, 1, .1, 100);

  // soft studio reflections for the gold
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256;
  const g = cv.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#fff6dd'); gr.addColorStop(.45, '#8a5a3a'); gr.addColorStop(1, '#22060c');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 256); g.fillStyle = '#fff';
  [40, 230, 400].forEach(x => g.fillRect(x, 30, 36, 130));
  const env = new THREE.CanvasTexture(cv);
  env.mapping = THREE.EquirectangularReflectionMapping; env.encoding = THREE.sRGBEncoding;
  scene.environment = new THREE.PMREMGenerator(renderer).fromEquirectangular(env).texture;
  const key = new THREE.DirectionalLight(0xfff0d0, .9); key.position.set(3, 4, 6); scene.add(key);
  const gold = new THREE.MeshStandardMaterial({ color: 0xd9b26f, metalness: .9, roughness: .28 });

  // the logo, drawn from the same grid as the flat mark
  const X = x => (x - 122) / 34, Y = y => (100 - y) / 34;
  const arc = r => { const p = []; for (let i = 0; i <= 48; i++) { const a = -Math.PI/2 + Math.PI*i/48; p.push([112 + r*Math.cos(a), 81 + r*Math.sin(a)]); } return p; };
  const outer = d => [[62-d,180],[62-d,40-d],...arc(41+d),[62+d,122+d],[62+d,180]];
  const hole = d => [[62+d,40+d],...arc(41-d),[62+d,122-d]];
  const vec = pts => pts.map(p => new THREE.Vector2(X(p[0]), Y(p[1])));
  const shape = (pts, h) => { const s = new THREE.Shape(vec(pts)); if (h) s.holes.push(new THREE.Path(vec(h))); return s; };
  const shapes = [
    shape([...outer(22), ...outer(14).reverse()]),
    shape(hole(14), hole(22)),
    shape(outer(6), hole(6)),
    shape([[178,20],[200,20],[177,66],[166,66]])
  ];
  const logo = new THREE.Group();
  const mesh = new THREE.Mesh(new THREE.ExtrudeGeometry(shapes, { depth: .5, bevelEnabled: true, bevelThickness: .045, bevelSize: .025, bevelSegments: 3 }), gold);
  mesh.position.z = -.25; logo.add(mesh); scene.add(logo);

  // orbiting ring and floating web pages
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3.5, .015, 8, 160), gold); ring.rotation.x = 1.25; scene.add(ring);
  const page = kind => {
    const c = document.createElement('canvas'); c.width = 320; c.height = 220; const x = c.getContext('2d');
    x.fillStyle = '#2a080f'; x.fillRect(0,0,320,220); x.strokeStyle = '#d9b26f'; x.lineWidth = 4; x.strokeRect(2,2,316,216);
    x.fillStyle = '#d9b26f'; [18,34,50].forEach(i => { x.beginPath(); x.arc(i,18,5,0,7); x.fill(); });
    x.fillStyle = '#7a2233'; x.fillRect(18,36,284,kind ? 70 : 100);
    x.fillStyle = '#f4e9dc'; x.fillRect(36,56,150,12); x.fillRect(36,78,100,8);
    x.fillStyle = '#7a2233'; for (let i = 0; i < 3; i++) x.fillRect(18 + i*98, kind ? 118 : 148, 88, kind ? 84 : 54);
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding;
    return new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.03), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: .85, side: THREE.DoubleSide }));
  };
  const pages = [0, 1, 0].map((k, i) => { const p = page(i === 1); scene.add(p); return p; });
  const n = 260, pos = new Float32Array(n*3);
  for (let i = 0; i < n*3; i++) pos[i] = (Math.random() - .5) * (i % 3 === 2 ? 8 : 14);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dust = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xf6e3b4, size: .035, transparent: true, opacity: .7 })); scene.add(dust);

  let drag = false, lx = 0, spin = 0, vel = 0, mx = 0, my = 0, seen = true;
  stage.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; stage.setPointerCapture(e.pointerId); });
  stage.addEventListener('pointermove', e => { if (drag) { vel = (e.clientX - lx) * .01; spin += vel; lx = e.clientX; if (calm) draw(0); } });
  ['pointerup','pointercancel'].forEach(t => stage.addEventListener(t, () => drag = false));
  addEventListener('pointermove', e => { mx = e.clientX/innerWidth - .5; my = e.clientY/innerHeight - .5; });
  function draw(ms) {
    const t = calm ? 0 : ms/1000;
    if (!drag && !calm) { spin += vel; vel *= .94; spin += (Math.round(spin/(Math.PI*2))*Math.PI*2 - spin) * .02; }
    logo.rotation.y = spin + Math.sin(t*.6)*.45; logo.rotation.x = calm ? 0 : my*.25; logo.position.y = Math.sin(t*.9)*.1;
    ring.rotation.z = t*.2;
    pages.forEach((p, i) => { const a = t*.25 + i*2.094 + .8; p.position.set(Math.cos(a)*3.4, Math.sin(a*1.3)*1.6, Math.sin(a)*2 - .6); p.rotation.y = -Math.cos(a)*.5; });
    dust.rotation.y = t*.03;
    camera.position.x = calm ? 0 : mx*1.2; camera.lookAt(0,0,0);
    renderer.render(scene, camera);
  }
  function size() {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w/h;
    camera.position.z = Math.max(11, 8.4/camera.aspect); camera.updateProjectionMatrix(); draw(performance.now());
  }
  new ResizeObserver(size).observe(stage); size();
  new IntersectionObserver(e => seen = e[0].isIntersecting).observe(stage);
  if (!calm) (function loop(ms) { if (seen) draw(ms || 0); requestAnimationFrame(loop); })();
})();

/* corner menu */
const toggle = open => { $('menu').hidden = !open; $('menubtn').setAttribute('aria-expanded', open); };
$('menubtn').addEventListener('click', () => toggle($('menu').hidden));
document.addEventListener('click', e => { if (!e.target.closest('#menubtn') && (!e.target.closest('#menu') || e.target.closest('a'))) toggle(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('menu').hidden) { toggle(false); $('menubtn').focus(); } });

/* home background: drifting gold network and code symbols */
(function () {
  const c = $('bg'), x = c.getContext('2d'), signs = ['</>', '{ }', '#', '( )', '</>', '{ }'];
  let w = 0, h = 0, dots = [], marks = [], seen = true;
  const make = (extra) => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, ...extra });
  function size() {
    const r = Math.min(devicePixelRatio, 2); w = c.clientWidth; h = c.clientHeight;
    c.width = w * r; c.height = h * r; x.setTransform(r, 0, 0, r, 0, 0);
    dots = Array.from({ length: Math.min(80, Math.round(w * h / 11000)) }, () => make());
    marks = signs.map((t, i) => make({ t, s: 16 + i * 4 }));
    draw();
  }
  function draw() {
    x.clearRect(0, 0, w, h);
    [...dots, ...marks].forEach(p => { if (!calm) { p.x = (p.x + p.vx + w) % w; p.y = (p.y + p.vy + h) % h; } });
    dots.forEach((p, i) => {
      for (let j = i + 1; j < dots.length; j++) {
        const q = dots[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 120) { x.strokeStyle = `rgba(217,178,111,${(1 - d / 120) * .35})`; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke(); }
      }
      x.fillStyle = 'rgba(246,227,180,.75)'; x.beginPath(); x.arc(p.x, p.y, 1.7, 0, 7); x.fill();
    });
    x.fillStyle = 'rgba(217,178,111,.22)';
    marks.forEach(m => { x.font = `600 ${m.s}px ui-monospace, monospace`; x.fillText(m.t, m.x, m.y); });
  }
  new ResizeObserver(size).observe(c);
  new IntersectionObserver(e => seen = e[0].isIntersecting).observe(c);
  if (!calm) (function loop() { if (seen) draw(); requestAnimationFrame(loop); })();
})();
