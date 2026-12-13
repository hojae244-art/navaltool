/* Live part of the Korea neighborhood pages (korea/<area>.html): events on in the next 7 days near the area,
   crowd levels now (Seoul real-time data) or today's forecast, and what is closed today or tomorrow.
   Data: data/events.json, crowd-now.json, crowd.json, closures.json, ../assets/holidays/kr.json. */
(() => {
  const $ = (id) => document.getElementById(id);
  const box = $('live'); if (!box) return;
  const here = { lat: +box.dataset.lat, lng: +box.dataset.lng }, R = +box.dataset.r || 1.5, city = box.dataset.city;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const kst = () => new Date(Date.now() + (new Date().getTimezoneOffset() + 540) * 6e4);
  const p2 = (n) => String(n).padStart(2, '0');
  const iso = (d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, d.getHours(), d.getMinutes());
  const D = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const J = (u) => fetch(u, { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
  const km = (a, b) => Math.hypot((b.lng - a.lng) * 111.32 * Math.cos(a.lat * Math.PI / 180), (b.lat - a.lat) * 110.57);
  const dTxt = (d) => (d < 1 ? `${Math.max(50, Math.round(d * 20) * 50)} m` : `${d.toFixed(1)} km`);
  const fmt = (d) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  const naver = (q, lat, lng) => `https://map.naver.com/p/search/${encodeURIComponent(q)}?c=${lng},${lat},15,0,0,0,dh`;
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const JUNK = /모집|신청|접수|온라인|교실|수업|강좌|강의|독서|도서관|세미나|워크숍|워크샵|ZOOM|Zoom|설명회|공모|교육|아카데미|특강|참가자|수강|북큐레이션|청소년|초등|중·고등/;
  const junk = (o) => o.src === 'seoul' && (o.cat === 'Class / hands-on' || o.cat === 'Other' || JUNK.test((o.title_ko || '') + ' ' + (o.place_ko || '')));
  const SHOW = ['Concert', 'Classical', 'Theatre', 'Musical / opera', 'Dance', 'Korean traditional music', 'Circus / magic', 'Recital'];
  const EMO = { Lights: '💡', Festival: '🎉', Market: '🛍️', Exhibition: '🖼️', Winter: '❄️', Film: '🎬' };
  const emo = (o) => EMO[o.cat] || (SHOW.includes(o.cat) ? '🎭' : '📍');
  const title = (o) => String(o.title || o.title_ko || '').replace(/^\s*\[[^\]]{1,30}\]\s*/, '');
  const rank = (o) => (o.src === 'curated' ? 4 : 0) + (/[가-힣]/.test(o.title || '') ? 0 : 2) + (o.link ? 1 : 0);

  function events(E, now) {
    const t0 = iso(now), t6 = iso(add(now, 6));
    const byName = new Map();
    for (const o of E) {
      if (!o.lat || !o.lng || o.start > t6 || o.end < t0 || junk(o)) continue;
      const d = km(here, o); if (d > R) continue;
      const n = title(o).replace(/\([^)]*\)/g, '').toLowerCase().replace(/[^a-z가-힣0-9]/g, '').replace(/20\d\d/g, '').slice(0, 22);
      const prev = byName.get(n);
      if (prev && km(prev.o, o) < 1.5) { if (rank(o) > rank(prev.o)) byName.set(n, { o, d }); continue; }
      byName.set(prev ? n + o.id : n, { o, d });
    }
    const list = [...byName.values()].sort((a, b) => ((a.o.start <= t0) === (b.o.start <= t0) ? 0 : a.o.start <= t0 ? -1 : 1) || a.d - b.d);
    $('wkN').textContent = list.length ? `${list.length} within ${R} km` : '';
    if (!list.length) return `<li class="empty">Nothing on our list within ${R} km this week. See <a href="./">the full map</a> or the <a href="months.html">month guide</a>.</li>`;
    return list.slice(0, 8).map(({ o, d }) => {
      const when = o.start > t0 ? `From ${fmt(D(o.start))}` : o.end === t0 ? 'Last day today' : o.end <= t6 ? `Until ${fmt(D(o.end))}` : 'On all week';
      const tags = [`<span class="tg2${o.end === t0 ? ' now' : ''}">${when}</span>`];
      if (o.free === true) tags.push('<span class="tg2 free">Free</span>');
      if (o.night) tags.push('<span class="tg2">🌙 Best after dark</span>');
      const nm = esc(title(o)), head = o.link ? `<a href="${esc(o.link)}" target="_blank" rel="noopener">${nm}</a>` : nm;
      return `<li><span class="ic" aria-hidden="true">${emo(o)}</span><span class="tx"><b>${head}</b><small><span class="dist">${dTxt(d)}</span>` +
        `${o.place || o.place_ko ? ' · ' + esc(o.place || o.place_ko) : ''}</small>${tags.join('')}</span>` +
        `<a class="go" href="${naver(o.place_ko || o.place || title(o), o.lat, o.lng)}" target="_blank" rel="noopener">Map</a></li>`;
    }).join('');
  }

  const LV = ['', 'Relaxed', 'Normal', 'Getting busy', 'Crowded'];
  const FL = (v) => (v <= 20 ? [1, 'Very quiet'] : v <= 40 ? [1, 'Quiet'] : v <= 60 ? [2, 'Moderate'] : v <= 80 ? [3, 'Busy'] : [4, 'Very busy']);
  const pT = (s) => { const m = /(\d{4})-(\d\d)-(\d\d) (\d\d):(\d\d)/.exec(s || ''); return m ? new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5]) : null; };
  function rightNow(CN, cr, CL, H, now) {
    const out = [], CR = (cr && cr.places) || [], rr = Math.max(R, 2.2);
    const di = cr && cr.start ? Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - D(cr.start)) / 864e5) : -1;
    const near = CR.filter((p) => p.lat && km(here, p) <= rr).map((p) => ({ p, d: km(here, p) })).sort((a, b) => a.d - b.d);
    for (const { p, d } of near.slice(0, 4)) {
      const c = CN[p.id], t = c && pT(c.t);
      if (c && c.lvl && t && now - t < 3 * 36e5) {
        const q = (c.fc || []).map(([s, l]) => [pT(s), l]).find(([s, l]) => s && s > now && l <= 2);
        out.push(`<li><span class="ic" aria-hidden="true">👥</span><span class="tx"><b>${esc(p.en)} <span class="lv lv${c.lvl}">${LV[c.lvl]} now</span></b>` +
          `<small><span class="dist">${dTxt(d)}</span>${c.lvl >= 3 && q ? ` · calmer from ${p2(q[0].getHours())}:00` : c.lvl <= 2 ? ' · a good time to go' : ''}</small></span></li>`);
      } else if (di >= 0 && p.f && p.f[di] != null) {
        const [l, lab] = FL(p.f[di]);
        out.push(`<li><span class="ic" aria-hidden="true">📈</span><span class="tx"><b>${esc(p.en)} <span class="lv lv${l}">${lab} today</span></b>` +
          `<small><span class="dist">${dTxt(d)}</span> · <a href="quiet-days.html#p=${p.id}">quiet days</a></small></span></li>`);
      }
    }
    const isHol = (d) => H.has(iso(d));
    const closedOn = (c, d) => {
      if (!c.closed || !c.closed.length || isHol(d)) return false;
      if (c.closed.includes(d.getDay())) return true;
      let y = add(d, -1); while (isHol(y)) { if (c.closed.includes(y.getDay())) return true; y = add(y, -1); }
      return false;
    };
    const cl = CL.filter((c) => c.lat && km(here, c) <= 2.5);
    const td = cl.filter((c) => closedOn(c, now)).map((c) => c.name), tm = cl.filter((c) => closedOn(c, add(now, 1))).map((c) => c.name);
    if (td.length) out.push(`<li><span class="ic" aria-hidden="true">⛔</span><span class="tx"><b>Closed today: ${esc(td.join(', '))}</b><small>Regular closing day.</small></span></li>`);
    if (tm.length) out.push(`<li><span class="ic" aria-hidden="true">🗓</span><span class="tx"><small><b>Closed tomorrow (${DAYS[add(now, 1).getDay()]}):</b> ${esc(tm.join(', '))}</small></span></li>`);
    const hol = H.get(iso(now));
    if (hol) out.unshift(`<li><span class="ic" aria-hidden="true">🎌</span><span class="tx"><b>${esc(hol)}</b><small>Public holiday: expect more people than usual.</small></span></li>`);
    return out.join('') || `<li class="empty">No live crowd data for this area. ${city === 'seoul' ? '' : 'Crowd data is best in Seoul.'}</li>`;
  }

  Promise.all([J('data/events.json'), J('data/crowd-now.json'), J('data/crowd.json'), J('data/closures.json'), J('../assets/holidays/kr.json')]).then(([ev, cn, cr, cl, kr]) => {
    const now = kst(), H = new Map();
    if (kr && kr.years) for (const ys of Object.values(kr.years)) for (const [d, en] of ys) H.set(d, en);
    $('wk').innerHTML = events((ev && ev.events) || [], now);
    $('rn').innerHTML = rightNow((cn && cn.places) || {}, cr, (cl && cl.places) || [], H, now);
  });
})();
