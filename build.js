// Builds ./site from the pristine mirror in ./ref, replacing ONLY the client details.
// Usage: node build.js
const fs = require('fs'), path = require('path');
const REF = path.join(__dirname, 'ref'), OUT = path.join(__dirname, 'site');

// ---------------------------------------------------------------- client details
const C = require('./client.js');

// ---------------------------------------------------------------- helpers
const copyDir = (a, b) => {
  fs.mkdirSync(b, { recursive: true });
  for (const f of fs.readdirSync(a)) {
    if (['rsc.txt', 'data.json'].includes(f) && a === REF) continue;
    const s = path.join(a, f), d = path.join(b, f);
    fs.statSync(s).isDirectory() ? copyDir(s, d) : fs.copyFileSync(s, d);
  }
};
fs.rmSync(OUT, { recursive: true, force: true });
copyDir(REF, OUT);

// ---------------------------------------------------------------- config (page payload)
let html = fs.readFileSync(path.join(OUT, 'index.html'), 'utf8');
const m = html.match(/self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/);
const rsc = JSON.parse(m[1]);
const lines = rsc.split('\n');
const li = lines.findIndex(l => l.includes('"web_template_id":"crt40"'));
const start = lines[li].indexOf('{"data":') + 8;
let depth = 0, j = start;
for (; j < lines[li].length; j++) {
  const c = lines[li][j];
  if (c === '{') depth++;
  else if (c === '}') { depth--; if (!depth) break; }
  else if (c === '"') { j++; while (lines[li][j] !== '"') { if (lines[li][j] === '\\') j++; j++; } }
}
const data = JSON.parse(lines[li].slice(start, j + 1));
const cfg = data.config;
const t = (o, text) => { o.text = text; };

cfg.targetDate.date = C.weddingISO;
t(cfg.brideName, C.bride.first);
t(cfg.groomName, C.groom.first);
t(cfg.brideFullName, '{brideName} ' + C.family);
t(cfg.groomFullName, '{groomName} ' + C.family);
t(cfg.scratchDate, C.scratchDate);
t(cfg.scratchTime, C.scratchTime);

C.story.forEach((s, i) => {
  const it = cfg.loveStoryItems[i];
  t(it.year, s.year); t(it.dateLabel, s.dateLabel); t(it.title, s.title); t(it.description, s.description);
});

const fam = (list, people) => {
  const tpl = JSON.stringify(list[0]), prefix = list[0].id.split('-')[0];
  people.forEach((p, i) => {
    const o = list[i] = JSON.parse(tpl);
    o.id = prefix + '-' + i; o.role.id = o.id + '-role'; o.name.id = o.id + '-name'; o.portrait.id = o.id + '-img';
    t(o.role, p.role); t(o.name, p.name.toUpperCase());
    o.portrait.url = '/assets/image/' + p.photo; o.portrait.alt = p.role;
  });
  list.length = people.length;
};
fam(cfg.groomFamilyMembers, C.groom.familyMembers);
fam(cfg.brideFamilyMembers, C.bride.familyMembers);
t(cfg.groomFamilyDetail, C.groom.detail);
t(cfg.brideFamilyDetail, C.bride.detail);
cfg.groomPortrait.url = '/assets/image/' + C.groom.portrait;
cfg.bridePortrait.url = '/assets/image/' + C.bride.portrait;

t(cfg.venueName, C.mainVenue.name);
t(cfg.location, C.mainVenue.address);

// events (timeline) – keep the original object shape, re-use the original entries as templates
const evTpl = cfg.timelineSectionEvents;
const events = C.events.map((e, i) => {
  const o = evTpl[i];
  t(o.name, e.name); t(o.date, e.date); t(o.time, e.time); t(o.venue, e.venue);
  t(o.attire, e.attire); t(o.icon, e.icon); t(o.day, e.day); t(o.address, e.address);
  o.mapUrl.url = e.mapUrl;
  if (e.sublabel) { if (o.sublabel) t(o.sublabel, e.sublabel); } else delete o.sublabel;
  return o;
});
cfg.timelineSectionEvents = events;
t(cfg.timelineSectionEyebrow, C.timelineEyebrow);

// venues list (kept in step with the events)
const vTpl = cfg.venuesList;
cfg.venuesList = C.venues.map((v, i) => {
  const o = vTpl[i];
  t(o.name, v.name); t(o.celebrations, v.celebrations); t(o.address, v.address);
  t(o.date, v.date); t(o.time, v.time);
  o.directionsUrl.url = v.directionsUrl; o.mapEmbedUrl.url = v.embedUrl;
  return o;
});

// RSVP / contacts / footer
t(cfg.rsvpwhatsappPhone, C.rsvpPhone);
C.contacts.forEach((c, i) => {
  const o = cfg.contactsList[i];
  t(o.name, c.name.toUpperCase()); t(o.relation, c.relation); t(o.phone, c.phone);
});
t(cfg.footerDate, C.footerDate);

C.wishes.forEach((w, i) => t(cfg.initialWishes[i].author, w.author));

// the gallery holds only the client's own couple photos
const photoTpl = JSON.stringify(cfg.carouselPhotos[0]);
cfg.carouselPhotos = C.gallery.map((g, i) => {
  const p = JSON.parse(photoTpl);
  p.id = 'photo-' + (i + 1); p.src.id = p.id + '-src'; p.title.id = p.id + '-title';
  p.src.url = '/assets/image/' + g.file; p.src.alt = g.title; t(p.title, g.title);
  return p;
});

data.title = C.pageTitle;
data.description = C.pageDescription;

// internal ids that still carry the previous client's names (not visible, renamed for cleanliness)
const idMap = { 'story-2019':'story-1','story-2021':'story-2','story-2025':'story-3','sharma-residence':'venue-1','grand-lawns':'venue-2','contact-rohan':'contact-1','contact-nisha':'contact-2',
  'haldi':'bandoli','evt-haldi-':'evt-bandoli-','mehndi':'mamera','evt-mehndi-':'evt-mamera-' };
let dataStr = JSON.stringify(data);
for (const [a, b] of Object.entries(idMap)) dataStr = dataStr.split('"id":"' + a + (a.endsWith('-') ? '' : '"')).join('"id":"' + b + (a.endsWith('-') ? '' : '"'));
Object.assign(data, JSON.parse(dataStr));

// write payload back
lines[li] = lines[li].slice(0, start) + JSON.stringify(data) + lines[li].slice(j + 1);
const enc = JSON.stringify(lines.join("\n")).replace(/[<>&\u2028\u2029]/g, c => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"));
html = html.replace(m[1], () => enc);

// server-rendered gate (must match client render to avoid hydration mismatch)
const gateOld = '<span>Rahul</span> &amp;<!-- --> <span>Priya</span>';
if (!html.includes(gateOld)) throw new Error('gate markup not found');
html = html.replace(gateOld, '<span>' + C.groom.first + '</span> &amp;<!-- --> <span>' + C.bride.first + '</span>');

// <head> metadata (title / og / twitter)
const oldTitle = 'Royal Wedding Website with a Beautiful Palace Theme';
const oldDesc = 'Explore a Royal Wedding Website with elegant palace designs, beautiful wedding invitations, traditional events, venue details and RSVP information.';
html = html.split(oldTitle).join(C.pageTitle).split(oldDesc).join(C.pageDescription);

// ---------------------------------------------------------------- chunk fallbacks (never shown while config is present, scrubbed anyway)
const chunkDir = path.join(OUT, '_next/static/chunks');
const page = path.join(chunkDir, '2_37jfhymdbva.js');
let js = fs.readFileSync(page, 'utf8');
js = js.replace('`${U} Verma`', '`${U} ' + C.family + '`').replace('`${O} Sharma`', '`${O} ' + C.family + '`');
for (const lbl of ['Deer Park','Green Park','ग्रीन पार्क','● Sharma Inn',"Haldiram's - Green Park",'ARJUN NAGAR','GAUTAM NAGAR','Masjid Moth','B-12']) { const needle='children:'+JSON.stringify(lbl); if(!js.includes(needle)) throw new Error('label not found '+lbl); js = js.split(needle).join('children:""'); }

const swap = (from, to) => { if (js.split(from).length !== 2) throw new Error('expected exactly one match: ' + from.slice(0, 60)); js = js.replace(from, () => to); };

// "Save the date": calendar reveal instead of the scratch card (custom/date-reveal.js)
{
  const a = js.indexOf('({promptText:e='), b = js.indexOf(';function er(e)', a);
  if (a < 0 || b < 0) throw new Error('scratch card component not found');
  const comp = fs.readFileSync(path.join(__dirname, 'custom/date-reveal.js'), 'utf8').trim()
    .replace('__DATE__', C.scratchDate).replace('__INITIALS__', C.groom.first[0] + ' & ' + C.bride.first[0]);
  js = js.slice(0, a) + comp + js.slice(b);
}

// Parmatma rises behind the temples once the gate has opened (image: make-parmatma.py)
swap('rgw-hero-palace-image relative w-[150%] shrink-0 md:w-[112%]",children:[p,g,',
  'rgw-hero-palace-image relative w-[150%] shrink-0 md:w-[112%]",children:[p,(0,t.jsx)("div",{className:"pm",children:(0,t.jsxs)("div",{className:"pm-rise",children:[(0,t.jsx)("div",{className:"pm-rays"}),(0,t.jsx)("div",{className:"pm-halo"}),(0,t.jsx)("img",{src:"/assets/image/parmatma.webp",alt:"Parmatma",width:820,height:908})]})}),g,');
// venue maps: use the client's exact pin and link (the template searched Google for the venue name and found the wrong place)
swap('$=f(N,r,o,"embed"),k=f(N,r,o,"directions")', '$=e.mapEmbedUrl.url+"&output=embed",k=e.directionsUrl.url');
// template bug: its scroll listener re-dispatched its own event forever (stack overflow on every scroll)
swap('function tA(){window.dispatchEvent(new Event("scroll"))}', 'function tA(e){e.isTrusted&&e.target!==document&&window.dispatchEvent(new Event("scroll"))}');
fs.appendFileSync(path.join(chunkDir, '2u_xhtbz498vi.css'), fs.readFileSync(path.join(__dirname, 'custom/extra.css')));

fs.writeFileSync(page, js);

fs.writeFileSync(path.join(OUT, 'index.html'), html);
// og/twitter preview image is the previous client's thumbnail -> drop it
html = html.replace(/<meta property="og:image"[^>]*>/, '').replace(/<meta name="twitter:image"[^>]*>/, '');

// background song: starts on the first tap/click (browsers block autoplay), with a play/pause button
const player = `<audio id="bg-song" src="/assets/audio/song.mp3" loop preload="auto"></audio>
<button id="bg-song-btn" aria-label="Play or pause music" style="position:fixed;right:16px;bottom:16px;z-index:99999;width:46px;height:46px;border-radius:50%;border:1px solid rgba(212,175,55,.7);background:rgba(60,20,20,.85);color:#f5deb3;font-size:20px;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.4)">&#9835;</button>
<script>new Image().src='/assets/image/parmatma.webp';(function(){var a=document.getElementById('bg-song'),b=document.getElementById('bg-song-btn'),on=false;a.volume=.6;
function ui(){b.style.opacity=on?'1':'.6';b.innerHTML=on?'&#10074;&#10074;':'&#9835;';}
function play(){a.play().then(function(){on=true;ui();}).catch(function(){});}
function first(){document.removeEventListener('click',first,true);document.removeEventListener('touchend',first,true);play();}
document.addEventListener('click',first,true);document.addEventListener('touchend',first,true);
b.addEventListener('click',function(e){e.stopPropagation();document.removeEventListener('click',first,true);document.removeEventListener('touchend',first,true);if(on){a.pause();on=false;ui();}else play();});ui();})();</script>`;
html = html.replace('</body>', () => player + '</body>');
fs.writeFileSync(path.join(OUT, 'index.html'), html);

// ---------------------------------------------------------------- bundle remote media locally (original assets, unchanged)
(async () => {
  const cache = path.join(__dirname, 'assets-cache');
  fs.mkdirSync(cache, { recursive: true });
  const targets = [path.join(OUT, 'index.html')];
  for (const f of fs.readdirSync(chunkDir)) if (f.endsWith('.js')) targets.push(path.join(chunkDir, f));
  const re = /https:\/\/media\.craftyart\.cloud\/(assets\/(?:image|video|audio)\/[A-Za-z0-9_.\-]+)/g;
  const found = new Set();
  const used = targets.filter(f => { const s = fs.readFileSync(f, 'utf8'); let hit = false; for (const x of s.matchAll(re)) { found.add(x[1]); hit = true; } return hit; });
  // only keep assets referenced by the files this page loads (index.html + the 11 loaded chunks)
  const loaded = new Set(['index.html','0wf2rmyoojkx7.js','26g4tn5b226u5.js','1pq-tbmkfqa45.js','38nu1wim2s6-m.js','09li_xyfxi1ie.js','0c65en5r8_wy6.js','1gamyp67gt1rc.js','2dv9izr572cdq.js','2zdz8_p9tk58u.js','2i3c84dsykf2u.js','2_37jfhymdbva.js']);
  const need = new Set();
  for (const f of targets) if (loaded.has(path.basename(f))) for (const x of fs.readFileSync(f, 'utf8').matchAll(re)) need.add(x[1]);
  for (const a of need) {
    const dest = path.join(OUT, a), c = path.join(cache, a.replace(/\//g, '__'));
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    if (!fs.existsSync(c)) {
      const r = await fetch('https://media.craftyart.cloud/' + a);
      if (!r.ok) { console.log('SKIP (not available)', a, r.status); continue; }
      fs.writeFileSync(c, Buffer.from(await r.arrayBuffer()));
    }
    fs.copyFileSync(c, dest);
  }
  const have = a => fs.existsSync(path.join(OUT, a));
  for (const f of targets) if (loaded.has(path.basename(f))) {
    let s = fs.readFileSync(f, 'utf8');
    s = s.replace(re, (all, a) => have(a) ? '/' + a : all);
    fs.writeFileSync(f, s);
  }
  // client's own photo replaces the palace cut-out shown after the gate opens (see make-hero.py)
  const img = path.join(OUT, 'assets/image');
  fs.copyFileSync(path.join(__dirname, 'custom/hero-1734.webp'), path.join(img, '1794978860785-129336031-grand-palace.webp'));
  fs.copyFileSync(path.join(__dirname, 'custom/hero-1000.webp'), path.join(img, '1794978861178-787079625-grand-palace-1000.webp'));
  const own = ['parmatma.webp', ...C.gallery.map(g => g.file), C.bride.portrait, C.groom.portrait, ...[...C.bride.familyMembers, ...C.groom.familyMembers].map(p => p.photo)];
  for (const f of own) fs.copyFileSync(path.join(__dirname, 'custom', f), path.join(img, f));
  fs.mkdirSync(path.join(OUT, 'assets/audio'), { recursive: true });
  fs.copyFileSync(path.join(__dirname, 'custom/song.mp3'), path.join(OUT, 'assets/audio/song.mp3'));
  // "Add to calendar" file (the length is a nominal 4 hours: only the start time was supplied)
  const utc = new Date(C.weddingISO).toISOString().replace(/[-:]|\.\d+/g, '');
  fs.writeFileSync(path.join(OUT, 'assets/wedding.ics'), ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//EN', 'BEGIN:VEVENT',
    'UID:wedding-' + utc + '@invitation', 'DTSTAMP:' + utc, 'DTSTART:' + utc, 'DURATION:PT4H',
    'SUMMARY:' + C.groom.first + ' & ' + C.bride.first + ' - Wedding',
    'LOCATION:' + (C.mainVenue.name + ', ' + C.mainVenue.address).replace(/,/g, '\\,'), 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n'));
  const pg = path.join(chunkDir, '2_37jfhymdbva.js');
  fs.writeFileSync(pg, fs.readFileSync(pg, 'utf8').replace('alt:"Grand Rajasthani palace gate"', 'alt:"Palitana temples"'));
  console.log('bundled', need.size, 'media files');
  console.log('built', OUT);
})();
