/* US port tide window: NOAA CO-OPS tide predictions (6-minute, MLLW) and the latest observed water level, read straight
   from the visitor's browser. Tide needed = draft + required UKC + other allowance - depth at MLLW; the page lists every
   window when the predicted tide is at or above it, long enough for the passage and, if wanted, in daylight. */
(function () {
  const { ko, $, f, stat } = NT;
  const P = document.querySelector('script[src*="us-tides.js"]').getAttribute('src').replace(/assets\/js\/us-tides\.js.*$/, '') + (ko ? 'ko/' : '');
  const API = 'https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?datum=MLLW&time_zone=gmt&units=metric&format=json&application=navaltool&station=';
  const E = 'America/New_York', C = 'America/Chicago', W = 'America/Los_Angeles', A = 'America/Anchorage', FT = 0.3048, MIN = 6e4;
  // NOAA station id, port (en, ko), other search words, state, lat, lon, time zone, station name
  const S = [
    ['8418150', 'Portland, Maine', '포틀랜드 (메인)', 'maine', 'ME', 43.66, -70.24, E, 'Portland'], ['8443970', 'Boston', '보스턴', 'massachusetts', 'MA', 42.35, -71.05, E, 'Boston'],
    ['8454000', 'Providence', '프로비던스', 'rhode island', 'RI', 41.81, -71.40, E, 'Providence, State Pier no. 1'], ['8461490', 'New London', '뉴런던', 'connecticut groton', 'CT', 41.37, -72.10, E, 'New London, State Pier'],
    ['8465705', 'New Haven', '뉴헤이븐', 'connecticut', 'CT', 41.28, -72.91, E, 'New Haven Reach'], ['8518750', 'New York (The Battery)', '뉴욕 (배터리)', 'manhattan new york harbor ny nj', 'NY', 40.70, -74.01, E, 'The Battery'],
    ['8519483', 'Newark / Elizabeth (Bergen Point)', '뉴어크·엘리자베스 (버건 포인트)', 'new jersey new york nj ny kill van kull bayonne', 'NJ', 40.64, -74.15, E, 'Bergen Point'], ['8531680', 'Sandy Hook (New York entrance)', '샌디훅 (뉴욕 입구)', 'ambrose new york new jersey', 'NJ', 40.47, -74.01, E, 'Sandy Hook'],
    ['8545240', 'Philadelphia', '필라델피아', 'pennsylvania camden delaware river', 'PA', 39.93, -75.14, E, 'Philadelphia'], ['8551910', 'Reedy Point (Delaware River)', '리디 포인트 (델라웨어강)', 'delaware wilmington c&d canal', 'DE', 39.56, -75.57, E, 'Reedy Point'],
    ['8574680', 'Baltimore', '볼티모어', 'maryland chesapeake', 'MD', 39.27, -76.58, E, 'Fort McHenry'], ['8638610', 'Norfolk / Hampton Roads', '노퍽·햄프턴로즈', 'virginia sewells point newport news', 'VA', 36.94, -76.33, E, 'Sewells Point'],
    ['8638863', 'Chesapeake Bay entrance', '체서피크만 입구', 'virginia bay bridge tunnel cape henry', 'VA', 36.97, -76.11, E, 'Chesapeake Bay Bridge Tunnel'], ['8656483', 'Morehead City / Beaufort', '모어헤드시티·보퍼트', 'north carolina', 'NC', 34.72, -76.67, E, 'Beaufort, Duke Marine Lab'],
    ['8658120', 'Wilmington, NC', '윌밍턴 (노스캐롤라이나)', 'north carolina cape fear', 'NC', 34.23, -77.95, E, 'Wilmington'], ['8665530', 'Charleston', '찰스턴', 'south carolina', 'SC', 32.78, -79.92, E, 'Customhouse Wharf'],
    ['8670870', 'Savannah (Fort Pulaski)', '서배너 (포트 풀라스키)', 'georgia savannah river 사바나', 'GA', 32.03, -80.90, E, 'Fort Pulaski'], ['8720218', 'Jacksonville (Mayport)', '잭슨빌 (메이포트)', 'florida st johns river', 'FL', 30.40, -81.43, E, 'Mayport, Bar Pilots Dock'],
    ['8721604', 'Port Canaveral', '포트 커내버럴', 'florida cruise', 'FL', 28.42, -80.59, E, 'Trident Pier'], ['8723178', 'Miami (Government Cut)', '마이애미', 'florida cruise', 'FL', 25.76, -80.13, E, 'Miami Harbor Entrance'],
    ['8724580', 'Key West', '키웨스트', 'florida', 'FL', 24.56, -81.81, E, 'Key West'], ['8726674', 'Tampa (East Bay)', '탬파', 'florida', 'FL', 27.92, -82.42, E, 'East Bay, Tampa Bay'],
    ['8729840', 'Pensacola', '펜서콜라', 'florida', 'FL', 30.40, -87.21, C, 'Pensacola'], ['8737048', 'Mobile', '모빌', 'alabama', 'AL', 30.70, -88.04, C, 'Mobile State Docks'],
    ['8741533', 'Pascagoula', '패스커굴라', 'mississippi', 'MS', 30.37, -88.56, C, 'Pascagoula NOAA Lab'], ['8760922', 'Mississippi River (SW Pass)', '미시시피강 입구 (사우스웨스트 패스)', 'louisiana new orleans pilots 뉴올리언스', 'LA', 28.93, -89.41, C, 'Pilots Station East, SW Pass'],
    ['8768094', 'Calcasieu Pass (Lake Charles)', '캘커슈 패스 (레이크찰스)', 'louisiana lng cameron', 'LA', 29.77, -93.34, C, 'Calcasieu Pass'], ['8770570', 'Sabine Pass (Port Arthur, Beaumont)', '새빈 패스 (포트아서·보몬트)', 'texas lng', 'TX', 29.73, -93.87, C, 'Sabine Pass'],
    ['8771450', 'Galveston', '갤버스턴', 'texas', 'TX', 29.31, -94.79, C, 'Galveston Channel'], ['8770613', 'Houston (Barbours Cut)', '휴스턴 (바버스컷)', 'texas bayport morgans point', 'TX', 29.68, -94.99, C, 'Morgans Point, Barbours Cut'],
    ['8770777', 'Houston Ship Channel (Manchester)', '휴스턴 수로 (맨체스터)', 'texas', 'TX', 29.73, -95.27, C, 'Manchester'], ['8772447', 'Freeport, Texas', '프리포트 (텍사스)', 'texas lng', 'TX', 28.94, -95.30, C, 'USCG Freeport'],
    ['8775241', 'Corpus Christi (Aransas Pass)', '코퍼스크리스티 (애런서스 패스)', 'texas port aransas ingleside', 'TX', 27.84, -97.04, C, 'Aransas Pass'], ['9410170', 'San Diego', '샌디에이고', 'california', 'CA', 32.72, -117.18, W, 'San Diego, Broadway'],
    ['9410660', 'Los Angeles', '로스앤젤레스', 'california san pedro la 엘에이', 'CA', 33.72, -118.27, W, 'Los Angeles, Outer Harbor'], ['9410680', 'Long Beach', '롱비치', 'california', 'CA', 33.75, -118.23, W, 'Long Beach, Terminal Island'],
    ['9414290', 'San Francisco (Golden Gate)', '샌프란시스코 (금문교)', 'california', 'CA', 37.81, -122.47, W, 'San Francisco'], ['9414750', 'Oakland (Alameda)', '오클랜드 (앨러미다)', 'california', 'CA', 37.77, -122.30, W, 'Alameda'],
    ['9415102', 'Martinez (Carquinez Strait)', '마티네즈', 'california suisun carquinez richmond benicia', 'CA', 38.03, -122.13, W, 'Martinez-Amorco Pier'], ['9439040', 'Astoria (Columbia River)', '애스토리아 (컬럼비아강)', 'oregon portland kalama longview', 'OR', 46.21, -123.77, W, 'Tongue Point'],
    ['9441102', 'Grays Harbor (Westport)', '그레이스하버', 'washington aberdeen', 'WA', 46.90, -124.11, W, 'Westport'], ['9447130', 'Seattle', '시애틀', 'washington puget sound', 'WA', 47.60, -122.34, W, 'Seattle, Elliott Bay'],
    ['9446484', 'Tacoma', '터코마', 'washington puget sound 타코마', 'WA', 47.27, -122.41, W, 'Tacoma, Commencement Bay'], ['9449424', 'Cherry Point', '체리 포인트', 'washington bellingham ferndale', 'WA', 48.86, -122.76, W, 'Cherry Point'],
    ['9454240', 'Valdez', '밸디즈', 'alaska', 'AK', 61.13, -146.36, A, 'Valdez'], ['9455920', 'Anchorage', '앵커리지', 'alaska cook inlet', 'AK', 61.24, -149.89, A, 'Anchorage'],
    ['9462620', 'Dutch Harbor (Unalaska)', '더치하버', 'alaska', 'AK', 53.88, -166.54, A, 'Unalaska'], ['1612340', 'Honolulu', '호놀룰루', 'hawaii', 'HI', 21.30, -157.86, 'Pacific/Honolulu', 'Honolulu'],
    ['9755371', 'San Juan', '산후안', 'puerto rico 푸에르토리코', 'PR', 18.46, -66.12, 'America/Puerto_Rico', 'San Juan']
  ].map((r) => ({ k: r[0], en: r[1], ko: r[2], alt: [r[3]], st: r[4], cc: 'US', la: r[5], lo: r[6], tz: r[7], name: r[8], sub: r[4] }));
  const T = ko ? {
    none: '목록에 없는 항구예요. 미국 항구 이름을 영어나 한국어로 찾아보세요.', pick: '항구를 고르세요.', load: 'NOAA에서 물때를 가져오는 중…', err: 'NOAA 자료를 가져오지 못했어요. 잠시 뒤 다시 시도해 주세요.', retry: '다시 시도', bad: '수심과 흘수를 확인하세요.',
    need: '필요한 조고', needS: (d) => `${d} 기준면 위`, next: '다음 통과 시간', nextNone: '없음', nextS: (l) => `늦어도 ${l}에는 출발`, tot: '통과할 수 있는 시간', totS: (n, d) => `${d}일 동안 ${n}번`, live: '지금 실제 물높이', liveS: (d, t) => `예보보다 ${d}, ${t} 관측`, hi: '높음', lo: '낮음', same: '같음',
    chart: '물때와 통과 가능 시간', x: '항구 현지 시각', tide: '예보 조고', needL: '필요 조고', note: '초록 띠가 통과할 수 있는 시간이에요.', night: ' 회색 띠는 밤이에요.', list: '통과할 수 있는 시간', day: '날짜', win: '시간대', len: '길이', latest: '늦어도 출발', top: '최고 조고',
    noneT: '이 기간에는 필요한 조고까지 물이 차지 않아요.', max: (h) => `가장 높은 예보는 ${h}예요. 흘수를 줄이거나 날짜를 바꿔 보세요.`, always: '이 기간 내내 필요한 조고보다 물이 높아요.', short: '물은 차지만 통과 시간보다 짧거나 밤이라 맞는 시간이 없어요.', hh: '시간', mm: '분',
    ukc: '이 물때를 UKC 계산기로 보내기', ics: '캘린더에 담기 (.ics)', adjB: (d) => `지금 차이 ${d} 반영하기`, table: '고조와 저조', H: '고조', L: '저조', passing: '수로 통과', stn: (n, i) => `NOAA 관측소: ${n} (${i})`, now: '지금'
  } : {
    none: 'Not on the list. Search for a US port by name or state.', pick: 'Choose a port.', load: 'Getting the tides from NOAA…', err: 'Could not get the data from NOAA. Please try again in a moment.', retry: 'Try again', bad: 'Check the depth and draft.',
    need: 'Tide needed', needS: (d) => `above ${d}`, next: 'Next window', nextNone: 'None', nextS: (l) => `start by ${l} at the latest`, tot: 'Time you can pass', totS: (n, d) => `${n} window${n === 1 ? '' : 's'} in ${d} day${d === 1 ? '' : 's'}`, live: 'Water level now', liveS: (d, t) => `${d} the prediction, observed ${t}`, hi: 'above', lo: 'below', same: 'the same as',
    chart: 'Tide and passing windows', x: 'Local time at the port', tide: 'Predicted tide', needL: 'Tide needed', note: 'Green bands are the times you can pass.', night: ' Grey bands are night.', list: 'When you can pass', day: 'Day', win: 'Window', len: 'Length', latest: 'Latest start', top: 'Highest tide',
    noneT: 'The tide never gets high enough in this period.', max: (h) => `The highest predicted tide is ${h}. Reduce the draft or try other dates.`, always: 'The tide stays above the height you need for the whole period.', short: 'The tide gets high enough, but every window is shorter than your passage or falls at night.', hh: 'h', mm: 'm',
    ukc: 'Send this tide to the UKC calculator', ics: 'Add to my calendar (.ics)', adjB: (d) => `Apply the current difference of ${d}`, table: 'High and low water', H: 'High', L: 'Low', passing: 'Channel passage', stn: (n, i) => `NOAA station: ${n} (${i})`, now: 'now'
  };
  const LEN = ['depth', 'draft', 'ukc', 'oth', 'adj', 'need'];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ft = () => $('unit').value === 'ft', U = () => (ft() ? 'ft' : 'm');
  const len = (m) => (m < -0.005 ? '−' : '') + f(Math.abs(ft() ? m / FT : m), ft() ? 1 : 2) + ' ' + U(), sg = (m) => (m > 0 ? '+' : '') + len(m);
  const v = (id) => { const x = NT.num(id); return isFinite(x) ? (ft() ? x * FT : x) : 0; };
  const D = (ms, o) => new Date(ms).toLocaleString(ko ? 'ko-KR' : 'en-GB', Object.assign({ timeZone: port.tz, hourCycle: 'h23' }, o));
  const hm = (ms) => D(ms, { hour: '2-digit', minute: '2-digit' }), dd = (ms) => D(ms, { weekday: 'short', day: 'numeric', month: 'short' }), dh = (ms) => dd(ms) + ' ' + hm(ms);
  const dur = (ms) => { const m = Math.round(ms / MIN); return (m >= 60 ? Math.floor(m / 60) + T.hh + ' ' : '') + String(m % 60).padStart(m >= 60 ? 2 : 1, '0') + T.mm; };
  const today = () => NTTz.wall(Date.now(), port.tz).slice(0, 10);
  const st = NT.state($('form')), out = $('out');
  let port = null, pts = null, live = null, wins = [], t0 = 0, t1 = 0, seq = 0;

  // sunrise and sunset (NOAA solar equations, sun centre 0.833 degrees below the horizon); true = daylight
  function sunUp(ms, la, lo) {
    const r = Math.PI / 180, n = ms / 864e5 + 2440587.5 - 2451545, g = (357.529 + 0.98560028 * n) * r, q = 280.459 + 0.98564736 * n;
    const L = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * r, e = (23.439 - 3.6e-7 * n) * r;
    const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)), dec = Math.asin(Math.sin(e) * Math.sin(L));
    const ha = ((18.697374558 + 24.06570982441908 * n) * 15 + lo) * r - ra;
    return Math.asin(Math.sin(la * r) * Math.sin(dec) + Math.cos(la * r) * Math.cos(dec) * Math.cos(ha)) / r > -0.833;
  }
  const stamp = (ms) => new Date(ms).toISOString().slice(0, 16).replace(/-/g, '').replace('T', ' ');
  const P2 = (s) => Date.parse(s.replace(' ', 'T') + 'Z');
  async function get(q) { const c = new AbortController(), t = setTimeout(() => c.abort(), 20000); try { const r = await fetch(API + port.k + q, { signal: c.signal }); if (!r.ok) throw new Error(r.status); return await r.json(); } finally { clearTimeout(t); } }

  async function run() {
    if (!port) { out.innerHTML = `<div class="msg">${T.pick}</div>`; return; }
    if (!$('from').value) $('from').value = today();
    st.save(); const id = ++seq; pts = null; live = null;
    out.innerHTML = `<div class="pr-load" role="status">${T.load}</div>`;
    const n = +$('days').value; t0 = NTTz.ms($('from').value, port.tz); t1 = NTTz.ms(new Date(Date.parse($('from').value) + n * 864e5).toISOString().slice(0, 10), port.tz);
    try {
      const j = await get(`&product=predictions&interval=6&begin_date=${encodeURIComponent(stamp(t0))}&end_date=${encodeURIComponent(stamp(t1))}`);
      if (!j.predictions) throw new Error('no data');
      if (id !== seq) return;
      pts = j.predictions.map((x) => [P2(x.t), +x.v]);
    } catch (e) { if (id === seq) { out.innerHTML = `<div class="msg">${T.err}<br><button type="button" class="small-btn" id="again">${T.retry}</button></div>`; $('again').onclick = run; } return; }
    draw();
    // observed level against the prediction for the same minute; some stations have none, then nothing is shown
    try {
      const o = await get('&product=water_level&date=latest'), x = o.data && o.data[0]; if (!x || x.v === '') return;
      const t = P2(x.t); if (Date.now() - t > 3 * 3600e3) return;
      const j = await get(`&product=predictions&interval=6&begin_date=${encodeURIComponent(stamp(t))}&range=1`);
      const pr = (j.predictions || []).find((q) => P2(q.t) === t); if (!pr || id !== seq) return;
      live = { t, v: +x.v, d: +x.v - +pr.v }; draw();
    } catch (e) {}
  }

  function draw() {
    if (!pts) return; st.save();
    const know = $('mode').value === 'need'; $('calcBox').hidden = know; $('needBox').hidden = !know;
    if (!know && !(v('depth') > 0 && v('draft') > 0)) { out.innerHTML = `<div class="msg">${T.bad}</div>`; return; }
    const need = know ? v('need') : v('draft') + v('ukc') + v('oth') - v('depth'), adj = v('adj'), pass = Math.max(0, NT.num('pass') || 0) * 3600e3, dayOnly = $('light').checked;
    const X = pts.map(([t, h]) => [t, h + adj, sunUp(t, port.la, port.lo)]);
    const raw = []; let c = null;
    X.forEach(([t, h, s], i) => {
      const on = h >= need && (!dayOnly || s);
      if (on && !c) { c = { a: t, b: t, top: h }; if (i && h >= need && X[i - 1][1] < need) c.a = X[i - 1][0] + (need - X[i - 1][1]) / (h - X[i - 1][1]) * (t - X[i - 1][0]); raw.push(c); }
      if (on) { c.b = t; c.top = Math.max(c.top, h); }
      if (!on && c) { if (h < need) c.b = X[i - 1][0] + (X[i - 1][1] - need) / (X[i - 1][1] - h) * (t - X[i - 1][0]); c = null; }
    });
    wins = raw.filter((w) => w.b - w.a >= Math.max(pass, MIN)).map((w) => Object.assign(w, { last: w.b - pass }));
    const now = Date.now(), nx = wins.find((w) => w.last > now), days = Math.round((t1 - t0) / 864e5), open = raw.length === 1 && raw[0].a <= t0 && raw[0].b >= t1 - 6 * MIN;
    let h = `<p class="pr-title"><b>${esc(ko ? port.ko : port.en)}</b> <span class="hint">${T.stn(esc(port.name), port.k)}</span></p><div class="grid kpis">` +
      stat(nx ? `${hm(Math.max(nx.a, t0))}–${hm(nx.b)}` : T.nextNone, `${T.next}${nx ? ` · ${dd(nx.a)}${pass ? ', ' + T.nextS(hm(nx.last)) : ''}` : ''}`, true) +
      stat(sg(need), `${T.need} · ${T.needS('MLLW')}`) + stat(dur(wins.reduce((s, w) => s + w.b - w.a, 0)), `${T.tot} · ${T.totS(wins.length, days)}`) +
      (live ? stat(sg(live.v), `${T.live} · ${T.liveS(Math.abs(live.d) < 0.01 ? T.same : ko ? len(Math.abs(live.d)) + ' ' + (live.d > 0 ? T.hi : T.lo) : len(Math.abs(live.d)) + ' ' + (live.d > 0 ? T.hi : T.lo), hm(live.t))}`) : '') + '</div>';
    if (live && Math.abs(live.d - adj) >= 0.03) h += `<button type="button" class="ghost small-btn" id="useAdj">${T.adjB(sg(live.d))}</button>`;
    if (!wins.length) h += `<div class="msg" style="margin-top:12px">${raw.length ? T.short : `${T.noneT} ${T.max(sg(Math.max(...X.map((p) => p[1]))))}`}</div>`;
    else if (open) h += `<div class="callout">✅ ${T.always}</div>`;
    h += `<h3>${T.chart}</h3><div id="tdChart"></div><p class="hint">${T.note}${dayOnly ? T.night : ''}</p>`;
    if (wins.length) h += `<h3>${T.list}</h3><div class="tablewrap"><table class="pr-tab"><tr><th>${T.day}</th><th>${T.win}</th><th class="num mh">${T.len}</th>${pass ? `<th>${T.latest}</th>` : ''}<th class="num">${T.top}</th></tr>` + wins.map((w) => `<tr class="${w.last < now ? 'past' : ''}"><td><span class="nw">${D(w.a, { weekday: 'short', day: 'numeric' })}</span></td><td><b class="nw">${hm(w.a)}–${hm(w.b)}</b>${D(w.a, { day: 'numeric' }) !== D(w.b, { day: 'numeric' }) ? ` <span class="hint nw">→ ${D(w.b, { weekday: 'short', day: 'numeric' })}</span>` : ''}</td><td class="num mh">${dur(w.b - w.a)}</td>${pass ? `<td>${hm(w.last)}</td>` : ''}<td class="num">${sg(w.top)}</td></tr>`).join('') + `</table></div><div class="actions"><button type="button" id="toUkc">${T.ukc}</button><button type="button" class="ghost" id="ics">${T.ics}</button></div>`;
    const ex = hilo(); h += `<details class="adv"><summary>${T.table}</summary><div class="body"><div class="tablewrap"><table class="pr-tab">${ex.map((e) => `<tr><td>${dd(e.t)}</td><td>${hm(e.t)}</td><td>${e.hi ? T.H : T.L}</td><td class="num">${sg(e.v)}</td></tr>`).join('')}</table></div></div></details>`;
    out.innerHTML = h;
    const hr = (t) => (t - t0) / 3600e3, end = hr(t1), k = ft() ? 1 / FT : 1, step = days > 4 ? 2 : 1, xb = wins.map((w) => ({ x0: hr(w.a), x1: hr(w.b), color: '#2e9d57' }));
    if (dayOnly) { let n = null; X.forEach(([t, , s], i) => { if (!s && n == null) n = t; if (n != null && (s || i === X.length - 1)) { xb.push({ x0: hr(n), x1: hr(t), color: '#5b6b7f' }); n = null; } }); }
    const every = days === 1 ? 3 : days === 3 ? 12 : 24, ticks = []; for (let i = 0; i <= end; i += every) ticks.push(i);
    NTChart.line($('tdChart'), { series: [{ name: T.tide, color: NTChart.C[0], points: X.filter((_, i) => i % step === 0).map((p) => [hr(p[0]), p[1] * k]) }, { name: `${T.needL} ${len(need)}`, color: '#d64545', dash: true, points: [[0, need * k], [end, need * k]] }],
      xMin: 0, xMax: end, xTicks: ticks, xFmt: (x) => { const t = t0 + x * 3600e3; return days === 1 ? hm(t) : x % 24 ? hm(t) : D(t, days === 7 && innerWidth < 700 ? { weekday: 'short' } : { weekday: 'short', day: 'numeric' }); }, yFmt: (y) => f(y, 1), xLabel: T.x, yLabel: `${T.tide} (${U()}, MLLW)`, xbands: xb, markers: now > t0 && now < t1 ? [{ x: hr(now) }] : [], title: T.chart });
    if ($('useAdj')) $('useAdj').onclick = () => { $('adj').value = +(live.d / (ft() ? FT : 1)).toFixed(2); $('more').open = true; draw(); };
    if ($('ics')) $('ics').onclick = ics;
    if ($('toUkc')) $('toUkc').onclick = () => toUkc(ex, nx || wins[0], need);
  }
  function hilo() {
    const L = [];
    for (let i = 1; i < pts.length - 1; i++) {
      const [a, b, c] = [pts[i - 1][1], pts[i][1], pts[i + 1][1]], hi = b > a && b >= c, lo = b < a && b <= c; if (!hi && !lo) continue;
      const p = L[L.length - 1];
      if (p && p.hi === hi) { if (hi ? b > p.v : b < p.v) Object.assign(p, { t: pts[i][0], v: b }); } else if (!p || Math.abs(p.v - b) > 0.02) L.push({ t: pts[i][0], v: b, hi });
    }
    return L;
  }
  function toUkc(ex, w, need) {
    let q; try { q = new URLSearchParams((localStorage.getItem('nt_last_ukc-squat-calculator') || '').replace(/^#/, '')); } catch (e) { q = new URLSearchParams(); }
    // the high water inside the chosen window and the nearest low water; the lowest tide of the window is what must be enough
    const adj = v('adj'), mid = (w.a + w.b) / 2, near = (hi) => ex.filter((e) => e.hi === hi).sort((a, b) => Math.abs(a.t - mid) - Math.abs(b.t - mid))[0], H = near(true), Lw = H && ex.filter((e) => !e.hi).sort((a, b) => Math.abs(a.t - H.t) - Math.abs(b.t - H.t))[0];
    q.set('tide', Math.max(need, Math.min(...pts.filter((p) => p[0] >= w.a && p[0] <= w.b).map((p) => p[1] + adj))).toFixed(2));
    if ($('mode').value !== 'need') { q.set('depth', v('depth').toFixed(2)); q.set('tf', v('draft').toFixed(2)); q.set('ta', v('draft').toFixed(2)); }
    if (H && Lw) { q.set('hwt', hm(H.t)); q.set('hwh', (H.v + adj).toFixed(2)); q.set('lwt', hm(Lw.t)); q.set('lwh', (Lw.v + adj).toFixed(2)); }
    q.set('tw', '1'); location.href = P + 'ukc-squat-calculator/#' + q;
  }
  function ics() {
    const z = (t) => new Date(t).toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z', n = ko ? port.ko : port.en;
    const s = 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//NavalTool//US Port Tides//EN\r\n' + wins.map((w) => `BEGIN:VEVENT\r\nUID:${port.k}-${z(w.a)}@navaltool.com\r\nDTSTAMP:${z(Date.now())}\r\nDTSTART:${z(w.a)}\r\nDTEND:${z(w.b)}\r\nSUMMARY:${T.passing} ${n.replace(/,/g, '\\,')}\r\nDESCRIPTION:NOAA ${port.k} MLLW ${sg(w.top)}\r\nEND:VEVENT\r\n`).join('') + 'END:VCALENDAR\r\n';
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([s], { type: 'text/calendar' })); a.download = `tide-${port.k}-${$('from').value}.ics`; a.click();
  }

  st.load();
  const go = (x) => { port = x; $('port').value = x.k; if ($('from').value < today()) $('from').value = today(); run(); if (window.ntTrack) window.ntTrack('us_tides', { port: x.k }); };
  const pk = NTPick($('portQ'), { items: S, none: T.none, onPick: go });
  port = pk.set($('port').value) || pk.set('8670870'); $('port').value = port.k;
  if (!$('from').value || $('from').value < today()) $('from').value = today();
  let last = $('unit').value;
  const labels = () => document.querySelectorAll('.u').forEach((e) => (e.textContent = U()));
  $('unit').addEventListener('change', () => { const now = $('unit').value; if (now === last) return; const k = now === 'ft' ? 1 / FT : FT; LEN.forEach((i) => { const x = NT.num(i); if (isFinite(x)) $(i).value = +(x * k).toFixed(now === 'ft' ? 1 : 2); }); last = now; labels(); draw(); });
  labels();
  $('pop').innerHTML = ['8670870', '8518750', '8770613', '9410680', '8638610', '9447130'].map((k) => S.find((x) => x.k === k)).map((x) => `<button type="button" data-k="${x.k}">${esc((ko ? x.ko : x.en).replace(/ \(.*/, ''))}</button>`).join('');
  $('pop').addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (b) go(pk.set(b.dataset.k)); });
  ['from', 'days'].forEach((i) => $(i).addEventListener('change', run));
  $('form').addEventListener('input', (ev) => { if (LEN.concat('pass').includes(ev.target.id)) draw(); });
  ['mode', 'light'].forEach((i) => $(i).addEventListener('change', draw));
  $('calcBox').hidden = $('mode').value === 'need'; $('needBox').hidden = !$('calcBox').hidden;
  NT.share($('share'));
  run();
})();
