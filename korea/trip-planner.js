/* Korea trip planner: every day of a trip on one page, with public holidays, closed sights, the crowd forecast
   (each wanted sight goes on its quietest open day), events on that day, typical weather, tips and cost.
   Data: data/events.json, data/crowd.json, data/closures.json, data/today.json, ../assets/holidays/kr.json, kclimate.js.
   Saved in localStorage nt_kw_trip; trip length, travellers and style are shared with the budget page (nt_kw_budget). */
(function () {
  const $ = (id) => document.getElementById(id);
  const LS = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const D = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const fmt = (d, o) => d.toLocaleDateString('en-GB', o || { weekday: 'short', day: 'numeric', month: 'short' });
  const deg = (n) => (n < 0 ? '−' + Math.abs(n) : String(n)) + '°';
  const won = (n) => '₩' + Math.round(n).toLocaleString('en-US');
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const CITY = { seoul: 'Seoul', busan: 'Busan', jeju: 'Jeju' }, CK = { s: 'seoul', b: 'busan', j: 'jeju' };
  const REG = { seoul: [[37.40, 126.75], [37.72, 127.20]], busan: [[34.95, 128.75], [35.40, 129.35]], jeju: [[33.1, 126.1], [33.6, 127.0]] };
  const inReg = (o, c) => { const b = REG[c]; return o.lat >= b[0][0] && o.lat <= b[1][0] && o.lng >= b[0][1] && o.lng <= b[1][1]; };
  // same daily costs as budget.html (per person per day, room per room per night)
  const DEF = [{ room: 38000, food: 30000, move: 6000, see: 8000, misc: 5000 }, { room: 150000, food: 60000, move: 9000, see: 20000, misc: 12000 }, { room: 330000, food: 120000, move: 25000, see: 45000, misc: 30000 }];
  const LV = ['', 'Very quiet', 'Quiet', 'Moderate', 'Busy', 'Very busy'];
  const lvl = (v) => (v <= 20 ? 1 : v <= 40 ? 2 : v <= 60 ? 3 : v <= 80 ? 4 : 5);
  const KL = {
    esim: 'https://affiliate.klook.com/redirect?aid=147824&aff_adid=1642486&k_site=https%3A%2F%2Fwww.klook.com%2Fsearch%2Fresult%2F%3Fquery%3Dkorea%2520esim%26search_scope%3Dmain_search',
    air: 'https://affiliate.klook.com/redirect?aid=147824&aff_adid=1642493&k_site=https%3A%2F%2Fwww.klook.com%2Fairport-transfers%2F',
    arex: 'https://affiliate.klook.com/redirect?aid=147824&aff_adid=1642496&k_site=https%3A%2F%2Fwww.klook.com%2Factivity%2F1163-airport-to-seoul-city-center-arex-train-incheon%2F%3Fspm%3DSearchResult.SearchResult_LIST%26clickId%3Db33e0a3426',
    tm: 'https://affiliate.klook.com/redirect?aid=147824&aff_adid=1642497&k_site=https%3A%2F%2Fwww.klook.com%2Factivity%2F18054-klook-t-money-card-seoul%2F%3Fspm%3DSearchResult.SearchResult_LIST%26clickId%3D3ebd045ea5',
    nami: 'https://affiliate.klook.com/redirect?aid=147824&aff_adid=1642501&k_site=https%3A%2F%2Fwww.klook.com%2Factivity%2F2528-nami-island-garden-morning-calm-seoul%2F%3Fspm%3DSearchResult.SearchResult_LIST%26clickId%3D34aff3bdb3',
  };
  const kl = (k, t) => `<a class="kl" href="${KL[k]}" target="_blank" rel="sponsored noopener">${t}</a>`;
  const DEFWANT = ['gyeongbokgung', 'changdeokgung', 'bukchon', 'gwangjang', 'namsan', 'hongdae', 'haeundae', 'gwangalli', 'gamcheon', 'seongsan'];

  /* ---------- state ---------- */
  const B = LS.get('nt_kw_budget', {});
  const fresh = () => ({ a: iso(add(today, 14)), b: iso(add(today, 19)), base: 'seoul', city: {}, ppl: B.ppl || 2, sty: B.sty ?? 1, want: DEFWANT.slice() });
  let S = Object.assign(fresh(), LS.get('nt_kw_trip', {}));
  if (!/^\d{4}-\d\d-\d\d$/.test(S.a) || !/^\d{4}-\d\d-\d\d$/.test(S.b) || D(S.b) < today) S = Object.assign(S, { a: fresh().a, b: fresh().b, city: {} });
  let shared = false;
  {
    const h = new URLSearchParams(location.hash.slice(1));
    if (/^\d{4}-\d\d-\d\d$/.test(h.get('a') || '') && /^\d{4}-\d\d-\d\d$/.test(h.get('b') || '')) {
      shared = true; S.a = h.get('a'); S.b = h.get('b'); S.city = {};
      const c = (h.get('c') || '').split(''), a = D(S.a);
      if (CK[c[0]]) S.base = CK[c[0]];
      c.forEach((x, i) => { if (CK[x] && CK[x] !== S.base) S.city[iso(add(a, i))] = CK[x]; });
      if (+h.get('p') > 0) S.ppl = Math.min(12, +h.get('p'));
      if (['0', '1', '2'].includes(h.get('y'))) S.sty = +h.get('y');
      if (h.get('w')) S.want = h.get('w').split(',');
    }
  }
  const days = () => { const a = D(S.a), b = D(S.b), out = []; for (let d = a; d <= b && out.length < 31; d = add(d, 1)) out.push(d); return out.length ? out : [a]; };
  const cityOf = (d) => S.city[iso(d)] || S.base;
  function save() {
    LS.set('nt_kw_trip', S);
    // keep the budget page in step with this trip
    const ds = days(), cs = new Set(ds.map(cityOf));
    const b = LS.get('nt_kw_budget', {});
    Object.assign(b, { days: Math.max(1, ds.length - 1), ppl: S.ppl, sty: S.sty, busan: cs.has('busan') && S.base !== 'busan', jeju: cs.has('jeju') && S.base !== 'jeju' });
    LS.set('nt_kw_budget', b);
    const c = ds.map((d) => cityOf(d)[0]).join('');
    history.replaceState(null, '', '#' + new URLSearchParams({ a: S.a, b: S.b, c, p: S.ppl, y: S.sty }).toString());
  }

  /* ---------- data ---------- */
  let E = [], P = [], byId = {}, F = null, CL = {}, CLL = [], H = new Map(), TD = null, evHorizon = null;
  const isHol = (d) => H.has(iso(d));
  function closedOn(name, d) {
    const c = CL[name]; if (!c || !c.closed || !c.closed.length || isHol(d)) return false;
    if (c.closed.includes(d.getDay())) return true;
    let y = add(d, -1); while (isHol(y)) { if (c.closed.includes(y.getDay())) return true; y = add(y, -1); }
    return false;
  }
  function typical(d) { if (isHol(d)) return 88; const w = d.getDay(); let v = [72, 40, 35, 35, 40, 55, 85][w]; if (isHol(add(d, 1)) && w !== 6) v += 10; return v; }
  function val(p, d) {
    if (F && F.start && p.f) { const i = Math.round((d - D(F.start)) / 864e5); if (i >= 0 && i < p.f.length && p.f[i] != null) return { v: p.f[i], typ: false }; }
    return { v: typical(d), typ: true };
  }
  const JUNK = /모집|신청|접수|온라인|교실|수업|강좌|강의|독서|도서관|세미나|워크숍|워크샵|ZOOM|Zoom|설명회|공모|교육|아카데미|특강|참가자|수강|북큐레이션|청소년|초등|중·고등/;
  const junk = (o) => o.src === 'seoul' && (o.cat === 'Class / hands-on' || o.cat === 'Other' || JUNK.test((o.title_ko || '') + ' ' + (o.place_ko || '')));
  const BIG = /DDP|동대문디자인플라자|세종문화회관|롯데월드|국립중앙박물관|국립현대미술관|예술의전당|서울시립미술관|리움|코엑스|광화문|청계천|서울숲|남산|경복궁|덕수궁|창덕궁|창경궁|명동|성수|한강|블루스퀘어|올림픽공원|서울광장|해운대|광안리|벡스코|BEXCO|영화의전당|성산|우도|동문시장|국립극장|LG아트센터|샤롯데|인사동|북촌|이태원|홍대|잠실/;
  const SHOW = ['Concert', 'Classical', 'Theatre', 'Musical / opera', 'Dance', 'Korean traditional music', 'Circus / magic', 'Recital'];
  const CW = { Festival: 30, Lights: 30, Market: 22, Winter: 24, Exhibition: 10, Film: 8 };
  function score(o) {
    let n = (o.src === 'curated' ? 45 : 0) + (CW[o.cat] ?? (SHOW.includes(o.cat) ? 12 : 0));
    if (o.src === 'kto') n += 10; if (BIG.test((o.place_ko || '') + (o.title_ko || '') + (o.place || ''))) n += 15;
    if (o.img) n += 6; if (o.free === true) n += 4; if (o.title) n += 3; if ((D(o.end) - D(o.start)) / 864e5 > 120) n -= 6;
    return n;
  }
  const EMO = { Lights: '💡', Festival: '🎉', Market: '🛍️', Exhibition: '🖼️', Winter: '❄️', Film: '🎬' };
  const emo = (o) => EMO[o.cat] || (SHOW.includes(o.cat) ? '🎭' : '📍');
  const title = (o) => String(o.title || o.title_ko || '').replace(/^\s*\[[^\]]{1,30}\]\s*/, '');

  /* ---------- weather and seasons ---------- */
  function weather(d, c) {
    const m = d.getMonth(), K = KCLIMATE[c];
    if (TD && TD.weather && c === 'seoul' && TD.day === iso(d).replace(/-/g, '') && TD.weather.high !== undefined) {
      const w = TD.weather; return { ic: w.rain_chance >= 60 ? '🌧️' : w.low <= 0 ? '🧊' : '⛅', t: `${deg(Math.round(w.high))} / ${deg(Math.round(w.low))}`, n: `forecast, rain ${w.rain_chance}%`, fc: true };
    }
    const ic = K.rain[m] >= 200 ? '🌧️' : K.hi[m] <= 5 ? '❄️' : K.hi[m] >= 28 ? '☀️' : K.lo[m] <= 3 ? '🧥' : '⛅';
    return { ic, t: `${deg(K.hi[m])} / ${deg(K.lo[m])}`, n: 'typical' };
  }
  const md = (d) => `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const inSeason = (s, d) => { const x = md(d); return s[2] <= s[3] ? x >= s[2] && x <= s[3] : x >= s[2] || x <= s[3]; };

  /* ---------- holidays ---------- */
  function holNote(h) {
    if (/Korean New Year|Chuseok/.test(h.en)) return 'Big family holiday: many small restaurants and shops close, trains and buses sell out weeks ahead, palaces stay open (often free) and Seoul is unusually calm.';
    if (/Alternative holiday/.test(h.en)) return 'Substitute holiday: offices and banks close, sights stay open and are busier.';
    return 'Public holiday: banks and offices close, shops and sights stay open and are busier than usual.';
  }

  /* ---------- the plan: each wanted sight on its quietest open day ---------- */
  function plan(ds) {
    const out = {}, cap = {};
    ds.forEach((d, i) => { const k = iso(d); out[k] = []; cap[k] = ds.length > 2 && (i === 0 || i === ds.length - 1) ? 1 : 3; });
    const cand = S.want.filter((id) => byId[id]).map((id) => byId[id])
      .map((p) => ({ p, ds: ds.filter((d) => cityOf(d) === p.reg && !closedOn(p.cl, d)) })).filter((x) => x.ds.length);
    cand.sort((x, y) => x.ds.length - y.ds.length);
    cand.forEach(({ p, ds: open }) => {
      const r = open.map((d) => ({ d, v: val(p, d) })).sort((a, b) => a.v.v - b.v.v || a.d - b.d);
      // spread the sights: each sight already on a day counts like 8 crowd points, so equal days share the load
      const free = r.filter((x) => out[iso(x.d)].length < cap[iso(x.d)]);
      const pick = (free.length ? free : r).slice().sort((a, b) => a.v.v + 8 * out[iso(a.d)].length - (b.v.v + 8 * out[iso(b.d)].length) || a.d - b.d)[0];
      out[iso(pick.d)].push({ p, v: pick.v });
    });
    return out;
  }

  /* ---------- render ---------- */
  let lastText = '', lastIcs = [];
  function render() {
    const ds = days(), cs = [...new Set(ds.map(cityOf))];
    $('a').value = S.a; $('b').value = S.b; $('b').min = S.a; $('ppl').value = S.ppl;
    [...$('base').children].forEach((b) => b.setAttribute('aria-pressed', b.dataset.c === S.base));
    [...$('sty').children].forEach((b) => b.setAttribute('aria-pressed', +b.dataset.v === S.sty));
    renderWant(cs);
    if (!F && !E.length) return;
    const pl = plan(ds), n = ds.length, nights = Math.max(1, n - 1);
    // budget (same model as the budget page)
    const c = DEF[S.sty], p = Math.max(1, S.ppl), rooms = S.sty === 0 ? p : Math.ceil(p / 2);
    let tot = c.room * rooms * nights + (c.food + c.move + c.see + c.misc) * p * n;
    if (cs.includes('busan') && S.base !== 'busan') tot += 120000 * p;
    if (cs.includes('jeju') && S.base !== 'jeju') tot += 160000 * p;
    const CUR = LS.get('nt_kw_cur', { c: 'USD', r: 1400 }), fx = (v) => (CUR.r > 0 ? ' · ' + (v / CUR.r).toLocaleString('en-US', { maximumFractionDigits: 0 }) + ' ' + CUR.c : '');
    const hols = ds.filter(isHol);
    const evAll = E.filter((o) => !junk(o) && ds.some((d) => inReg(o, cityOf(d)) && D(o.start) <= d && D(o.end) >= d));
    const cityCount = cs.map((x) => `${CITY[x]} ${ds.filter((d) => cityOf(d) === x).length}`).join(' · ');
    $('sum').innerHTML =
      `<div class="tile hl"><small>Your trip</small><b>${n} day${n > 1 ? 's' : ''}, ${nights} night${nights > 1 ? 's' : ''}</b><span>${esc(cityCount)}</span></div>` +
      `<div class="tile"><small>Rough cost, ${p} ${p > 1 ? 'people' : 'person'}</small><b>${won(tot)}</b><span>${won(tot / p)} each${fx(tot / p)} · <a href="budget.html">adjust</a></span></div>` +
      `<div class="tile"><small>Public holidays</small><b>${hols.length ? hols.length : 'None'}</b><span>${hols.length ? esc(hols.map((d) => `${H.get(iso(d)).en} (${fmt(d, { day: 'numeric', month: 'short' })})`).join(', ')) : 'Normal opening hours'}</span></div>` +
      `<div class="tile"><small>Events on during your trip</small><b>${evAll.length}</b><span><a href="./">see them on the map</a></span></div>`;
    // alerts
    const al = [];
    if (hols.some((d) => /Korean New Year|Chuseok/.test(H.get(iso(d)).en))) al.push(`🏮 <b>Your trip includes ${hols.some((d) => /Chuseok/.test(H.get(iso(d)).en)) ? 'Chuseok' : 'Seollal (Lunar New Year)'}.</b> Book trains and buses early and expect some restaurants to close for 2-3 days.`);
    const fEnd = F && F.start ? add(D(F.start), (F.days || 30) - 1) : null;
    if (fEnd && ds.some((d) => d > fEnd)) al.push(`📈 The crowd forecast covers days up to ${fmt(fEnd)}. Later days use the usual weekly pattern; come back closer to your trip for the real forecast.`);
    else if (!fEnd) al.push('📈 Crowd levels use the usual weekly pattern (weekends and holidays busiest).');
    if (evHorizon && ds.some((d) => d > evHorizon)) al.push(`🎟️ Events are listed about two months ahead, so days after ${fmt(evHorizon)} may show few events for now.`);
    const MNS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
    const ms = [...new Set(ds.map((d) => d.getMonth()))].slice(0, 2);
    al.push('📖 Month guide: ' + ms.map((m) => `<a href="${MNS[m]}.html">Korea in ${MNS[m][0].toUpperCase() + MNS[m].slice(1)}</a>`).join(' · ') + ' (festivals, what to pack, seasons).');
    $('warn').innerHTML = al.map((x) => `<p>${x}</p>`).join('');
    $('warn').hidden = !al.length;
    // day cards
    const shownEv = new Set(), SV = new Set(LS.get('nt_kw_saved', [])), seenSeason = new Set();
    lastIcs = []; const txt = [`My Korea trip ${fmt(ds[0])} to ${fmt(ds[n - 1])}`];
    $('days').innerHTML = ds.map((d, i) => {
      const k = iso(d), city = cityOf(d), w = weather(d, city), h = H.get(k), lines = [];
      let x = `<section class="day${h ? ' hol' : ''}" id="d-${k}"><header><b>Day ${i + 1} · ${fmt(d, { weekday: 'long', day: 'numeric', month: 'short' })}</b>` +
        `<select data-day="${k}" aria-label="City on day ${i + 1}">${Object.keys(CITY).map((c2) => `<option value="${c2}"${c2 === city ? ' selected' : ''}>${CITY[c2]}</option>`).join('')}</select>` +
        `<span class="wx" title="${w.fc ? 'Seoul forecast for today' : 'Typical high / low for this month'}">${w.ic} ${w.t} <small>${w.n}</small></span></header>`;
      if (k === iso(today)) x += '<p class="small">📍 In Korea today? <a href="now.html">See what is on and open near you right now →</a></p>';
      if (h) { x += `<p class="note hn">🎌 <b>${esc(h.en)}</b> <span lang="ko">${esc(h.ko || '')}</span>. ${holNote(h)}</p>`; lines.push(`Holiday: ${h.en}`); }
      KSEASONS.filter((s) => s[4].includes(city) && inSeason(s, d) && !seenSeason.has(s[0] + city)).forEach((s) => { seenSeason.add(s[0] + city); x += `<p class="note">${s[1]} ${esc(s[5])}</p>`; });
      if (i === 0) x += `<p class="note tip">✈️ <b>Arrival day.</b> Get a T-money card at the airport convenience store and top it up with cash. ${kl('arex', 'AREX train ticket')} · ${kl('air', 'airport transfer')} · ${kl('esim', 'eSIM')} · ${kl('tm', 'T-money card')} <small class="ad">affiliate links</small></p>`;
      if (i === n - 1 && n > 1) x += `<p class="note tip">🧳 <b>Leaving day.</b> Allow about 3 hours before an international flight from Incheon; AREX from Seoul Station takes about 45-60 minutes. Spend leftover T-money in convenience stores.</p>`;
      const pk = pl[k] || [];
      if (pk.length) {
        x += `<h4>Go today</h4><ul class="go">` + pk.map(({ p, v }) => `<li><a href="quiet-days.html#p=${p.id}&f=${p.id}&d=${k}">${esc(p.en)}</a> <span class="lv l${lvl(v.v)}">${LV[lvl(v.v)]}</span>${v.typ ? ' <small>usual pattern</small>' : ''}</li>`).join('') + '</ul>';
        lines.push('Go: ' + pk.map(({ p, v }) => `${p.en} (${LV[lvl(v.v)].toLowerCase()})`).join(', '));
      } else if (city === 'seoul' && i > 0 && i < n - 1) x += `<p class="note">🌿 <b>Free day.</b> Pick an event below, or take a day trip: ${kl('nami', 'Nami Island and Garden of Morning Calm')} <small class="ad">affiliate link</small></p>`;
      const pickIds = new Set(pk.map((q) => q.p.id));
      const avoid = S.want.map((id) => byId[id]).filter((p) => p && p.reg === city && !pickIds.has(p.id) && !closedOn(p.cl, d) && lvl(val(p, d).v) >= 4);
      if (avoid.length) x += `<p class="small">😮‍💨 <b>Busy today:</b> ${avoid.map((p) => esc(p.en)).join(', ')}</p>`;
      const closed = CLL.filter((c2) => inReg(c2, city) && closedOn(c2.name, d));
      if (closed.length) { x += `<p class="small">🔒 <b>Closed today:</b> ${closed.map((c2) => esc(c2.name)).join(', ')}</p>`; lines.push('Closed: ' + closed.map((c2) => c2.name).join(', ')); }
      // events: saved ones first, then up to 3 not already shown on an earlier day
      const on = E.filter((o) => inReg(o, city) && D(o.start) <= d && D(o.end) >= d);
      const sv = on.filter((o) => SV.has(o.id));
      const top = on.filter((o) => !SV.has(o.id) && !shownEv.has(o.id) && !junk(o)).sort((a, b) => score(b) - score(a)).slice(0, 3);
      top.forEach((o) => shownEv.add(o.id));
      const evs = sv.concat(top);
      if (evs.length) {
        x += `<h4>On today <small>${on.filter((o) => !junk(o)).length} events in ${CITY[city]}</small></h4><ul class="ev">` + evs.map((o) => {
          const t = title(o), href = /^https?:\/\//.test(o.link || '') ? o.link : `./#${city}`;
          return `<li>${SV.has(o.id) ? '<span class="sv" title="Saved on the map">♡</span>' : emo(o)} <a href="${esc(href)}" target="_blank" rel="noopener">${esc(t)}</a><small>${esc(o.place || o.place_ko || '')}${o.free === true ? ' · free' : ''}${o.night ? ' · evening' : ''}${D(o.end) - d < 864e5 * 1.5 ? ' · last day' : ''}</small></li>`;
        }).join('') + '</ul>';
        lines.push('On: ' + evs.map(title).join('; '));
      } else if (!evHorizon || d <= evHorizon) x += `<p class="small mut">No listed events in ${CITY[city]} on this day yet.</p>`;
      x += '</section>';
      txt.push(`\nDay ${i + 1}, ${fmt(d)} (${CITY[city]}, ${w.t})\n` + lines.map((l) => '- ' + l).join('\n'));
      lastIcs.push({ d, s: `Korea day ${i + 1}: ${CITY[city]}`, desc: lines.join('\\n') });
      return x;
    }).join('');
    lastText = txt.join('\n') + '\n\nMade with https://navaltool.com/korea/trip-planner.html';
    save();
  }
  function renderWant(cs) {
    const groups = cs.map((c) => [c, P.filter((p) => p.reg === c && p.top)]).filter((g) => g[1].length);
    $('wantN').textContent = `· ${S.want.filter((id) => byId[id] && cs.includes(byId[id].reg)).length} picked`;
    $('want').innerHTML = groups.map(([c, ps]) => `<div class="wg"><span class="mut">${CITY[c]}:</span>` + ps.map((p) => `<button type="button" class="b sm" data-id="${p.id}" aria-pressed="${S.want.includes(p.id)}">${esc(p.en.replace(/ \(.*\)/, ''))}</button>`).join('') + '</div>').join('') || '<p class="mut">Loading places…</p>';
  }

  /* ---------- events ---------- */
  $('a').addEventListener('change', () => { if (!$('a').value) return; S.a = $('a').value; if (S.b < S.a || (D(S.b) - D(S.a)) / 864e5 > 30) S.b = iso(add(D(S.a), 5)); render(); });
  $('b').addEventListener('change', () => { if (!$('b').value) return; S.b = $('b').value < S.a ? S.a : $('b').value; if ((D(S.b) - D(S.a)) / 864e5 > 30) S.b = iso(add(D(S.a), 30)); render(); });
  $('ppl').addEventListener('input', () => { S.ppl = Math.max(1, Math.min(12, +$('ppl').value || 1)); render(); });
  $('base').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; S.base = b.dataset.c; S.city = {}; render(); });
  $('sty').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; S.sty = +b.dataset.v; render(); });
  $('want').addEventListener('click', (e) => { const b = e.target.closest('button[data-id]'); if (!b) return; const id = b.dataset.id; S.want = S.want.includes(id) ? S.want.filter((x) => x !== id) : S.want.concat(id); render(); });
  $('days').addEventListener('change', (e) => { const s = e.target.closest('select[data-day]'); if (!s) return; if (s.value === S.base) delete S.city[s.dataset.day]; else S.city[s.dataset.day] = s.value; render(); if (window.ntTrack) window.ntTrack('trip_city', { city: s.value }); });
  $('ics').addEventListener('click', () => {
    const st8 = (d) => iso(d).replace(/-/g, ''), clean = (s) => s.replace(/[,;]/g, ' ');
    let ics = 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//NavalTool//Korea trip planner//EN\r\nCALSCALE:GREGORIAN\r\n';
    lastIcs.forEach((e) => { ics += `BEGIN:VEVENT\r\nUID:kt-${st8(e.d)}@navaltool.com\r\nDTSTAMP:${st8(today)}T000000Z\r\nDTSTART;VALUE=DATE:${st8(e.d)}\r\nDTEND;VALUE=DATE:${st8(add(e.d, 1))}\r\nSUMMARY:${clean(e.s)}\r\nDESCRIPTION:${clean(e.desc)}\r\nEND:VEVENT\r\n`; });
    ics += 'END:VCALENDAR\r\n';
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = `korea-trip-${S.a}.ics`; a.click();
    if (window.ntTrack) window.ntTrack('trip_ics', { days: lastIcs.length });
  });
  const flash = (b, t) => { const o = b.textContent; b.textContent = t; setTimeout(() => (b.textContent = o), 1800); };
  $('cp').addEventListener('click', () => { if (navigator.clipboard) navigator.clipboard.writeText(lastText); flash($('cp'), 'Copied ✓'); });
  $('share').addEventListener('click', () => {
    const u = new URL(location.href), h = new URLSearchParams(location.hash.slice(1)); h.set('w', S.want.join(',')); u.hash = h.toString();
    if (navigator.share) navigator.share({ title: 'My Korea trip', url: u.toString() }).catch(() => {}); else if (navigator.clipboard) { navigator.clipboard.writeText(u.toString()); flash($('share'), 'Link copied ✓'); }
  });

  /* ---------- load ---------- */
  const J = (u) => fetch(u, { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
  if (window.matchMedia && matchMedia('(min-width: 700px)').matches) $('wantD').open = true;
  render();
  Promise.all([J('data/events.json'), J('data/crowd.json'), J('data/closures.json'), J('data/today.json'), J('../assets/holidays/kr.json')]).then(([ev, cr, cl, td, kr]) => {
    E = (ev && ev.events) || [];
    if (ev && ev.updated) { const m = /^(\d{4}-\d\d-\d\d)/.exec(ev.updated); if (m) evHorizon = add(D(m[1]), 60); }
    F = cr; P = (cr && cr.places) || []; byId = {}; P.forEach((p) => (byId[p.id] = p));
    CLL = (cl && cl.places) || []; CL = {}; CLL.forEach((x) => (CL[x.name] = x));
    TD = td;
    H = new Map(); if (kr && kr.years) Object.values(kr.years).forEach((ys) => ys.forEach(([d, en, ko]) => H.set(d, { en, ko })));
    if (!E.length && !P.length) $('days').innerHTML = '<p class="warn">Could not load the trip data. Please refresh.</p>';
    render();
    if (shared && window.ntTrack) window.ntTrack('trip_open_shared', {});
  });
})();
