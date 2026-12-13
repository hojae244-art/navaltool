/* Korea "Near me now": korea/now.html. Picks up where the visitor is (GPS or an area chip) and joins the live data:
   events on today, crowds this hour and later today, the nearest open pharmacy and toilet (Seoul), closures today and
   tomorrow, today's weather, public holidays and sunset. Data: data/events.json, crowd-now.json, crowd.json,
   closures.json, today.json, pharmacies.json, toilets.json, ../assets/holidays/kr.json, kclimate.js. */
(() => {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const kst = () => new Date(Date.now() + (new Date().getTimezoneOffset() + 540) * 6e4);
  const p2 = (n) => String(n).padStart(2, '0');
  const iso = (d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, d.getHours(), d.getMinutes());
  const hm = (m) => { m = ((Math.round(m) % 1440) + 1440) % 1440; return `${p2(Math.floor(m / 60))}:${p2(m % 60)}`; };
  const J = (u) => fetch(u, { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
  const LS = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* private mode */ } },
  };
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

  /* ---------- distance and links ---------- */
  const km = (a, b) => Math.hypot((b.lng - a.lng) * 111.32 * Math.cos(a.lat * Math.PI / 180), (b.lat - a.lat) * 110.57);
  const dTxt = (d) => (d < 1 ? `${Math.max(50, Math.round(d * 20) * 50)} m` : `${d.toFixed(d < 10 ? 1 : 0)} km`);
  const walk = (d) => { const m = Math.round(d * 1000 * 1.3 / 80); return m <= 35 ? `${Math.max(1, m)} min walk` : d <= 25 ? 'subway or taxi' : 'a trip away'; };
  const naver = (q, lat, lng) => `https://map.naver.com/p/search/${encodeURIComponent(q)}?c=${lng},${lat},15,0,0,0,dh`;
  const CITY = { seoul: [37.5665, 126.978, 32], busan: [35.1796, 129.0756, 30], jeju: [33.38, 126.55, 48] };
  const inKorea = (p) => p.lat > 33 && p.lat < 38.7 && p.lng > 124.5 && p.lng < 131;
  const inSeoul = (p) => p.lat > 37.42 && p.lat < 37.71 && p.lng > 126.76 && p.lng < 127.19;
  const cityOf = (p) => {
    let best = 'other', bd = 1e9;
    for (const [c, [la, ln, r]] of Object.entries(CITY)) { const d = km(p, { lat: la, lng: ln }); if (d < r && d < bd) { best = c; bd = d; } }
    return best;
  };

  /* ---------- sunset (NOAA approximation, good to a couple of minutes) ---------- */
  function sunset(d, lat, lng) {
    const doy = Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 0)) / 864e5);
    const g = 2 * Math.PI / 365 * (doy - 1 + 0.5);
    const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
    const de = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
    const la = lat * Math.PI / 180;
    const ha = Math.acos(Math.cos(90.833 * Math.PI / 180) / (Math.cos(la) * Math.cos(de)) - Math.tan(la) * Math.tan(de)) * 180 / Math.PI;
    return 720 - 4 * (lng - ha) - eq + 540; // minutes after midnight, Korea time
  }

  /* ---------- data ---------- */
  let E = [], CN = {}, CR = [], CRS = null, CL = [], TD = null, H = new Map(), PH = null, PHH = new Set(), WC = null, WCH = new Set();
  const isHol = (d) => H.has(iso(d));
  const JUNK = /모집|신청|접수|온라인|교실|수업|강좌|강의|독서|도서관|세미나|워크숍|워크샵|ZOOM|Zoom|설명회|공모|교육|아카데미|특강|참가자|수강|북큐레이션|청소년|초등|중·고등/;
  const junk = (o) => o.src === 'seoul' && (o.cat === 'Class / hands-on' || o.cat === 'Other' || JUNK.test((o.title_ko || '') + ' ' + (o.place_ko || '')));
  const SHOW = ['Concert', 'Classical', 'Theatre', 'Musical / opera', 'Dance', 'Korean traditional music', 'Circus / magic', 'Recital'];
  const EMO = { Lights: '💡', Festival: '🎉', Market: '🛍️', Exhibition: '🖼️', Winter: '❄️', Film: '🎬' };
  const emo = (o) => EMO[o.cat] || (SHOW.includes(o.cat) ? '🎭' : '📍');
  const title = (o) => String(o.title || o.title_ko || '').replace(/^\s*\[[^\]]{1,30}\]\s*/, '');

  /* ---------- where the visitor is ---------- */
  const chips = [...$('areas').querySelectorAll('button')];
  const AREA = Object.fromEntries(chips.map((b) => [b.dataset.a, { a: b.dataset.a, name: b.textContent, lat: +b.dataset.lat, lng: +b.dataset.lng }]));
  let here = null, sample = false, gpsNote = '';

  function setHere(h, save) {
    h = { ...h }; here = h; sample = !save && !h.saved && !h.chosen;
    for (const b of chips) {
      b.setAttribute('aria-pressed', String(b.dataset.a === h.a));
      if (b.dataset.a === h.a) { const box = $('areas'); box.scrollLeft = Math.max(0, b.offsetLeft - box.offsetLeft - (box.clientWidth - b.offsetWidth) / 2); }
    }
    if (save) { LS.set('nt_kw_here', { a: h.a, nb: h.nb || null, name: h.name, lat: +h.lat.toFixed(4), lng: +h.lng.toFixed(4), t: Date.now() }); here.saved = true; }
    if (h.a === 'll') { /* keep the shared #ll= link */ } else if (h.a && h.a !== 'gps' && !sample) history.replaceState(null, '', '#a=' + h.a); else if (location.hash) history.replaceState(null, '', location.pathname);
    render();
  }
  chips.forEach((b) => b.addEventListener('click', () => { gpsNote = ''; setHere(AREA[b.dataset.a], true); track('area'); }));
  $('gps').addEventListener('click', () => {
    if (!navigator.geolocation) { gpsNote = 'This browser cannot share your location. Pick an area instead.'; render(); return; }
    $('gps').textContent = '📍 Finding you…';
    navigator.geolocation.getCurrentPosition((pos) => {
      $('gps').textContent = '📍 Use my location';
      const p = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      if (!inKorea(p)) { gpsNote = 'You seem to be outside Korea right now. Pick an area below to see what it looks like there.'; render(); return; }
      let near = null, nd = 1.6;
      for (const a of Object.values(AREA)) { const d = km(p, a); if (d < nd) { near = a; nd = d; } }
      gpsNote = '';
      setHere({ a: 'gps', nb: near ? near.a : null, name: near ? `You, near ${near.name}` : 'Your location', lat: p.lat, lng: p.lng }, true);
      track('gps');
    }, () => {
      $('gps').textContent = '📍 Use my location';
      gpsNote = 'Location is blocked or not available. Pick the area you are in instead.'; render();
    }, { enableHighAccuracy: false, timeout: 12000, maximumAge: 120000 });
  });
  $('forget').addEventListener('click', () => { LS.del('nt_kw_here'); gpsNote = ''; setHere(AREA.myeongdong, false); });
  const track = (m) => { try { window.gtag && window.gtag('event', 'near_me_now', { method: m }); } catch (e) { /* no analytics */ } };

  /* ---------- status strip ---------- */
  function statusStrip(now, city) {
    const out = [`<span>🕐 <b>${DAYS[now.getDay()].slice(0, 3)} ${hm(now.getHours() * 60 + now.getMinutes())}</b> Korea time</span>`];
    const hol = H.get(iso(now));
    if (hol) out.push(`<span>🎌 <b>${esc(hol)}</b>: public holiday, sights busier, banks shut</span>`);
    const m = now.getMonth(), KC = typeof KCLIMATE !== 'undefined' ? KCLIMATE : null, K = KC && KC[city === 'other' ? 'seoul' : city];
    const w = TD && TD.weather;
    if (city === 'seoul' && w && w.high !== undefined && TD.day === iso(now).replace(/-/g, '')) {
      out.push(`<span>${w.rain_chance >= 60 ? '🌧️' : w.low <= 0 ? '🧊' : '⛅'} <b>${Math.round(w.high)}° / ${Math.round(w.low)}°</b> rain ${w.rain_chance}%</span>`);
      const a = TD.air || {}, gr = a.pm25_grade || a.pm10_grade;
      if (gr) out.push(`<span>${/bad/i.test(gr) ? '😷' : '🌫️'} Fine dust <b>${esc(gr)}</b></span>`);
    } else if (K) out.push(`<span>🌡️ Usually <b>${K.hi[m]}° / ${K.lo[m]}°</b> in ${MONTHS[m][0].toUpperCase() + MONTHS[m].slice(1, 3)}</span>`);
    const ss = sunset(now, here.lat, here.lng), t = now.getHours() * 60 + now.getMinutes();
    if (!isNaN(ss)) out.push(`<span>🌇 Sunset <b>${hm(ss)}</b>${t < ss && ss - t < 120 ? ` (in ${Math.round(ss - t)} min)` : ''}</span>`);
    return out.join('');
  }

  /* ---------- events on today ---------- */
  function events(now) {
    const today = iso(now), t = now.getHours() * 60 + now.getMinutes(), dark = t >= sunset(now, here.lat, here.lng) - 20 || t < 360;
    // the same event often comes from two sources (English and Korean listing): keep one per spot and dates
    const rank = (o) => (o.src === 'curated' ? 4 : 0) + (/[가-힣]/.test(o.title || '') ? 0 : 2) + (o.link ? 1 : 0);
    const seen = new Map();
    for (const o of E) {
      if (!o.lat || !o.lng || o.start > today || today > o.end || junk(o)) continue;
      const k = `${o.lat.toFixed(3)},${o.lng.toFixed(3)}`, prev = seen.get(k + o.start) || seen.get(k + o.end);
      if (prev && rank(prev) >= rank(o)) continue;
      if (prev) { seen.delete(k + prev.start); seen.delete(k + prev.end); }
      seen.set(k + o.start, o); seen.set(k + o.end, o);
    }
    const byName = new Map();
    for (const o of new Set(seen.values())) {
      const n = title(o).replace(/\([^)]*\)/g, '').toLowerCase().replace(/[^a-z가-힣0-9]/g, '').replace(/20\d\d/g, '').slice(0, 22);
      const prev = byName.get(n);
      if (prev && km(prev, o) < 1.5) { if (rank(o) > rank(prev)) byName.set(n, o); continue; }
      byName.set(prev ? n + o.id : n, o);
    }
    const on = [...byName.values()].map((o) => ({ o, d: km(here, o) }));
    let r = 0, list = [];
    for (r of [1.5, 3, 6, 12, 25]) { list = on.filter((x) => x.d <= r); if (list.length >= 4) break; }
    const late = t >= 1200 || t < 360, lit = (o) => o.night || o.cat === 'Lights';
    list.sort((a, b) => (late ? lit(b.o) - lit(a.o) : 0) || a.d - b.d);
    $('evN').textContent = list.length ? `${list.length} within ${r} km` : '';
    $('evMap').href = `./#near=${here.lat.toFixed(4)},${here.lng.toFixed(4)}`;
    if (!list.length) return `<li class="empty">Nothing on our list is on today within 25 km. Try the <a href="./">full map</a> or <a href="trip-planner.html">plan another day</a>.</li>`;
    return list.slice(0, 8).map(({ o, d }) => {
      const tags = [];
      const shut = late && !lit(o);
      if (o.end === today) tags.push(`<span class="tg2 now">${shut ? 'Last day, likely shut by now' : 'Last day'}</span>`);
      else if (shut) tags.push('<span class="tg2">Usually shut by now: go tomorrow</span>');
      else if (o.start === today) tags.push('<span class="tg2">Starts today</span>');
      if (o.free === true) tags.push('<span class="tg2 free">Free</span>');
      if (o.night) tags.push(`<span class="tg2">${dark ? '🌙 Best now, after dark' : '🌙 Best after dark'}</span>`);
      if (o.book === 'naver' || o.book === 'app') tags.push('<span class="tg2">Book ahead</span>');
      const nm = esc(title(o)), place = esc(o.place || o.place_ko || '');
      const head = o.link ? `<a href="${esc(o.link)}" target="_blank" rel="noopener">${nm}</a>` : nm;
      return `<li><span class="ic" aria-hidden="true">${emo(o)}</span><span class="tx"><b>${head}</b>` +
        `<small><span class="dist">${dTxt(d)}</span> · ${walk(d)}${place ? ' · ' + place : ''}</small>${tags.join('')}</span>` +
        `<a class="go" href="${naver(o.place_ko || o.place || title(o), o.lat, o.lng)}" target="_blank" rel="noopener">Map</a></li>`;
    }).join('');
  }

  /* ---------- crowds ---------- */
  const LV = ['', 'Relaxed', 'Normal', 'Getting busy', 'Crowded'];
  const FL = (v) => (v <= 20 ? [1, 'Very quiet'] : v <= 40 ? [1, 'Quiet'] : v <= 60 ? [2, 'Moderate'] : v <= 80 ? [3, 'Busy'] : [4, 'Very busy']);
  const pT = (s) => { const m = /(\d{4})-(\d\d)-(\d\d) (\d\d):(\d\d)/.exec(s || ''); return m ? new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5]) : null; };
  function crowds(now) {
    const byId = Object.fromEntries(CR.map((p) => [p.id, p]));
    const di = CRS ? Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - CRS) / 864e5) : -1;
    const rows = [];
    for (const [id, c] of Object.entries(CN)) {
      const p = byId[id], t = pT(c.t); if (!p || !p.lat || !t || now - t > 3 * 36e5 || !c.lvl) continue;
      const d = km(here, p); if (d > 5) continue;
      const fc = (c.fc || []).map(([s, l]) => [pT(s), l]).filter(([s]) => s && s > now - 36e5).slice(0, 6);
      let calm = null; if (c.lvl >= 3) { const q = fc.find(([s, l]) => s > now && l <= 2); if (q) calm = q[0]; }
      rows.push({ id, d, live: true, html:
        `<li><span class="ic" aria-hidden="true">👥</span><span class="tx"><b>${esc(p.en)} <span class="lv lv${c.lvl}">${LV[c.lvl]} now</span></b>` +
        `<small><span class="dist">${dTxt(d)}</span> · ${walk(d)}${calm ? ` · calmer from ${hm(calm.getHours() * 60)}` : c.lvl <= 2 ? ' · a good time to go' : ''}</small>` +
        (fc.length ? `<div class="hr6" aria-label="Next hours">${fc.map(([s, l]) => `<span class="fq${l}" title="${LV[l]}"><i></i>${p2(s.getHours())}</span>`).join('')}</div>` : '') +
        '</span></li>' });
    }
    const liveIds = new Set(rows.map((r) => r.id));
    const city = cityOf(here), rad = city === 'seoul' ? 4 : 15;
    if (di >= 0) {
      for (const p of CR) {
        if (!p.lat || !p.f || liveIds.has(p.id)) continue;
        const v = p.f[di]; if (v === undefined || v === null) continue;
        const d = km(here, p); if (!(d <= rad)) continue;
        const [l, lab] = FL(v);
        let best = null; for (let k = 1; k <= 6 && p.f[di + k] !== undefined; k++) if (p.f[di + k] <= v - 15 && (!best || p.f[di + k] < best.v)) best = { v: p.f[di + k], k };
        const bd = best ? add(now, best.k) : null;
        rows.push({ d, live: false, html:
          `<li><span class="ic" aria-hidden="true">📈</span><span class="tx"><b>${esc(p.en)} <span class="lv lv${l}">${lab} today</span></b>` +
          `<small><span class="dist">${dTxt(d)}</span> · ${walk(d)} · ${bd ? `quieter on ${DAYS[bd.getDay()]}` : 'today is one of the calmer days this week'}</small></span></li>` });
      }
    }
    rows.sort((a, b) => (b.live - a.live) || a.d - b.d);
    const nLive = rows.filter((r) => r.live).length;
    $('crN').textContent = nLive ? `${nLive} live now` : rows.length ? 'forecast for today' : '';
    return rows.slice(0, 6).map((r) => r.html).join('') ||
      `<li class="empty">No sight we track is close by. <a href="quiet-days.html">See quiet days for each sight</a>.</li>`;
  }

  /* ---------- pharmacies and toilets open now (Seoul) ---------- */
  const mins = (s) => parseInt(s.slice(0, 2), 10) * 60 + parseInt(s.slice(2), 10);
  const fmt = (s) => s.slice(0, 2) + ':' + s.slice(2);
  const phIdx = (d) => (PHH.has(iso(d)) ? 7 : (d.getDay() + 6) % 7);
  function phOpen(p, now) {
    const t = now.getHours() * 60 + now.getMinutes(), h = p.h[phIdx(now)];
    if (h) { const a = mins(h[0]), b = mins(h[1]); if (b > a ? (t >= a && t < b) : (t >= a || t < b)) return fmt(h[1]); }
    const y = new Date(now.getTime() - 864e5), hy = p.h[phIdx(y)];
    if (hy) { const a = mins(hy[0]), b = mins(hy[1]); if (b <= a && t < b) return fmt(hy[1]); }
    return null;
  }
  const wDay = (d) => (d.getDay() + 6) % 7;
  function wcSpan(t, d) {
    const h = t[9], wd = wDay(d), hol = WCH.has(iso(d));
    if (t[11] && ((t[11] >> wd) & 1 || (hol && (t[11] >> 7) & 1))) return null;
    if (h === 1) return [0, 1440];
    if (!Array.isArray(h)) return undefined;
    const we = wd >= 5 || hol;
    if (h.length === 3) return we ? null : [h[0], h[1]];
    if (h.length === 4) return we ? [h[2], h[3]] : [h[0], h[1]];
    return [h[0], h[1]];
  }
  function wcState(t, now) {
    const m = now.getHours() * 60 + now.getMinutes(), today = wcSpan(t, now), yest = wcSpan(t, new Date(now.getTime() - 864e5));
    if (t[9] === 1 && today) return [2, 'Open 24 hours'];
    if (yest && yest[1] > 1440 && m < yest[1] - 1440) return [2, `Open until ${hm(yest[1])}`];
    if (today === undefined) {
      if (t[9] === 'b' && t[8] === 'metro') return m >= 330 ? [2, 'Open while the subway runs'] : [0, ''];
      return t[9] === 'b' ? [1, 'Open in building hours'] : [0, ''];
    }
    if (today && m >= today[0] && m < today[1]) return [2, today[0] === 0 && today[1] >= 1440 ? 'Open 24 hours' : `Open until ${hm(today[1])}`];
    return [0, ''];
  }
  const WCK = { metro: '🚇', park: '🌳', toilet: '🚻', pub: '🏛️', shop: '🏬', gas: '⛽', cult: '🎨' };
  function openNow(now) {
    if (!inSeoul(here)) {
      const L = here, msg = (q, w) => `<li><span class="ic" aria-hidden="true">🔎</span><span class="tx"><b>Search Naver Map near you</b><small>Our open-now list covers Seoul. Naver shows ${w} with today's hours.</small></span><a class="go" href="${naver(q, L.lat, L.lng)}" target="_blank" rel="noopener">${q}</a></li>`;
      $('ph').innerHTML = msg('약국', 'pharmacies') + (now.getHours() >= 21 || now.getHours() < 7 ? msg('심야약국', 'late-night pharmacies') : '');
      $('wc').innerHTML = msg('화장실', 'public toilets') + '<li><span class="ic" aria-hidden="true">💡</span><span class="tx"><small>Subway stations, department stores, convenience-store buildings and beaches all have free toilets.</small></span></li>';
      return;
    }
    if (!PH) { $('ph').innerHTML = '<li class="empty">Loading pharmacies…</li>'; J('data/pharmacies.json').then((d) => { PH = (d && d.pharmacies) || []; PHH = new Set((d && d.holidays) || []); render(); }); }
    if (!WC) { $('wc').innerHTML = '<li class="empty">Loading toilets…</li>'; J('data/toilets.json').then((d) => { WC = (d && d.toilets) || []; WCH = new Set((d && d.holidays) || []); render(); }); }
    if (PH) {
      const near = PH.map((p) => ({ p, d: km(here, p) })).filter((x) => x.d < 4).sort((a, b) => a.d - b.d);
      const open = []; for (const x of near) { const u = phOpen(x.p, now); if (u) { open.push({ ...x, u }); if (open.length >= 3) break; } }
      $('ph').innerHTML = open.map(({ p, d, u }) => `<li><span class="ic" aria-hidden="true">💊</span><span class="tx"><b>${esc(p.n)}</b>` +
        `<small><span class="dist">${dTxt(d)}</span> · ${walk(d)} · <span class="ok">open until ${u}</span></small></span>` +
        `<span class="gos">${p.t ? `<a class="go" href="tel:${esc(p.t.replace(/[^\d+]/g, ''))}">Call</a>` : ''}<a class="go" href="${naver(p.n, p.lat, p.lng)}" target="_blank" rel="noopener">Map</a></span></li>`).join('') ||
        `<li class="empty">No pharmacy within 4 km is open right now.</li><li><span class="ic" aria-hidden="true">🔎</span><span class="tx"><small>Convenience stores sell basic medicine (painkillers, cold and stomach remedies) 24 hours.</small></span><a class="go" href="${naver('심야약국', here.lat, here.lng)}" target="_blank" rel="noopener">Late-night</a></li>`;
      if (open.length) $('ph').innerHTML += `<li class="more"><a href="pharmacies.html">All open pharmacies on a map →</a></li>`;
    }
    if (WC) {
      const near = WC.map((t) => ({ t, d: km(here, { lat: t[1], lng: t[2] }) })).filter((x) => x.d < 2).sort((a, b) => a.d - b.d);
      const pick = []; for (const x of near) { const [s, lab] = wcState(x.t, now); if (s) { pick.push({ ...x, s, lab }); if (pick.filter((y) => y.s === 2).length >= 3 || pick.length >= 5) break; } }
      pick.sort((a, b) => (b.s - a.s) || a.d - b.d);
      $('wc').innerHTML = pick.slice(0, 3).map(({ t, d, lab }) => `<li><span class="ic" aria-hidden="true">${WCK[t[8]] || '🚻'}</span><span class="tx"><b>${esc(t[4] || t[3])}</b>` +
        `<small><span class="dist">${dTxt(d)}</span> · ${walk(d)} · <span class="ok">${lab.toLowerCase()}</span></small></span>` +
        `<a class="go" href="${naver(t[3], t[1], t[2])}" target="_blank" rel="noopener">Map</a></li>`).join('') ||
        '<li class="empty">No open toilet on the city list within 2 km.</li>';
      $('wc').innerHTML += `<li class="more"><a href="toilets.html?lat=${here.lat.toFixed(5)}&amp;lng=${here.lng.toFixed(5)}">More toilets, accessible and baby changing →</a></li>`;
    }
  }

  /* ---------- closed today and tomorrow ---------- */
  function closedOn(c, d) {
    if (!c.closed || !c.closed.length || isHol(d)) return false;
    if (c.closed.includes(d.getDay())) return true;
    let y = add(d, -1); while (isHol(y)) { if (c.closed.includes(y.getDay())) return true; y = add(y, -1); }
    return false;
  }
  function closures(now) {
    const tom = add(now, 1), rad = cityOf(here) === 'seoul' ? 30 : 40;
    const near = CL.filter((c) => c.lat && km(here, c) <= rad).map((c) => ({ c, d: km(here, c) })).sort((a, b) => a.d - b.d);
    const td = near.filter((x) => closedOn(x.c, now)), tm = near.filter((x) => closedOn(x.c, tom)).map((x) => x.c.name);
    let h = td.slice(0, 6).map(({ c, d }) => `<li><span class="ic" aria-hidden="true">⛔</span><span class="tx"><b>${esc(c.name)}</b>` +
      `<small><span class="dist">${dTxt(d)}</span> · closed every ${c.closed.map((n) => DAYS[n]).join(' and ')}${c.closed.includes(now.getDay()) ? '' : ' (moved here after the holiday)'}</small></span>` +
      (c.link ? `<a class="go" href="${esc(c.link)}" target="_blank" rel="noopener">Hours</a>` : '') + '</li>').join('');
    if (!near.length) h = `<li class="empty">Our closing-day list covers Seoul's palaces and big museums. Elsewhere, check the sight's own page before you go${now.getDay() === 1 ? ': Monday is the usual closing day for museums' : ''}.</li>`;
    else if (!td.length) h = `<li><span class="ic" aria-hidden="true">✅</span><span class="tx"><b>Everything on our list nearby is open today</b><small>${isHol(now) ? 'Palaces and national museums stay open on public holidays.' : 'Regular closing days only; special closures are rare but possible.'}</small></span></li>`;
    if (tm.length) h += `<li><span class="ic" aria-hidden="true">🗓</span><span class="tx"><small><b>Closed tomorrow:</b> ${esc(tm.slice(0, 5).join(', '))}${tm.length > 5 ? ` and ${tm.length - 5} more` : ''}. Go today if it's on your list.</small></span></li>`;
    return h;
  }

  /* ---------- page ---------- */
  function render() {
    if (!here) return;
    const now = kst(), city = cityOf(here), t = now.getHours();
    $('hereName').textContent = sample ? `Showing ${here.name} as an example` : here.name;
    $('hereSaved').hidden = !here.saved;
    const ab = AREA[here.a] ? here.a : here.nb && AREA[here.nb] ? here.nb : null;
    $('hereAbout').hidden = !ab;
    if (ab) { $('hereAbout').href = `${ab}.html`; $('hereAbout').textContent = `About ${AREA[ab].name.replace(/^Busan: /, '')} →`; }
    $('stat').innerHTML = (gpsNote ? `<span class="warn">⚠️ ${esc(gpsNote)}</span>` : '') + statusStrip(now, city);
    $('ev').innerHTML = events(now);
    $('cr').innerHTML = crowds(now);
    openNow(now);
    $('cl').innerHTML = closures(now);
    const late = $('late');
    late.hidden = !(t >= 22 || t < 5);
    if (city === 'jeju') late.textContent = '🚕 Late at night in Jeju: buses stop around 22:00 and there is no subway. Use a taxi (Kakao T works with a foreign card).';
    else if (city === 'busan') late.textContent = '🚇 Late at night: Busan subway\'s last trains leave around 23:30 to midnight, depending on the line. After that, take a taxi.';
    const tom = iso(add(now, 1)), c = city === 'busan' ? 'b' : city === 'jeju' ? 'j' : 's';
    $('tomorrow').href = `trip-planner.html#a=${tom}&b=${tom}&c=${c}`;
    $('month').href = `${MONTHS[now.getMonth()]}.html`;
    $('month').textContent = `📆 ${MONTHS[now.getMonth()][0].toUpperCase() + MONTHS[now.getMonth()].slice(1)} in Korea`;
  }

  // start: shared link (#a=area) beats the saved place, which beats the example area
  const ha = /[#&]a=([a-z]+)/.exec(location.hash), sv = LS.get('nt_kw_here', null);
  const hl = /[#&]ll=(3[3-8]\.\d+),(12[4-9]\.\d+|13[01]\.\d+)/.exec(location.hash), hn = /[#&]n=([^&]+)/.exec(location.hash);
  if (hl) setHere({ a: 'll', name: hn ? decodeURIComponent(hn[1]).slice(0, 40) : 'This spot', lat: +hl[1], lng: +hl[2], chosen: true }, false);
  else if (ha && AREA[ha[1]]) setHere({ ...AREA[ha[1]], chosen: true, saved: !!(sv && sv.a === ha[1]) }, false);
  else if (sv && typeof sv.lat === 'number' && inKorea(sv)) setHere({ ...sv, saved: true }, false);
  else setHere(AREA.myeongdong, false);

  Promise.all([J('data/events.json'), J('data/crowd-now.json'), J('data/crowd.json'), J('data/closures.json'), J('data/today.json'), J('../assets/holidays/kr.json')])
    .then(([ev, cn, cr, cl, td, kr]) => {
      E = (ev && ev.events) || [];
      CN = (cn && cn.places) || {};
      CR = (cr && cr.places) || [];
      if (cr && cr.start) { const [y, m, d] = cr.start.split('-').map(Number); CRS = new Date(y, m - 1, d); }
      CL = (cl && cl.places) || [];
      TD = td;
      if (kr && kr.years) for (const ys of Object.values(kr.years)) for (const [d, en] of ys) H.set(d, en);
      render();
    });
  setInterval(render, 60000);
})();
