/* Paste a spec line ("LOA 229 m, 14.5 kn, 9,000 kW, 60,000 DWT") and every value is converted at once. */
(function () {
  const ko = document.documentElement.lang === 'ko', $ = (id) => document.getElementById(id);
  const box = $('specp'); if (!box) return;
  const n = (x, d) => x.toLocaleString(ko ? 'ko-KR' : 'en-US', { maximumFractionDigits: d == null ? (Math.abs(x) >= 100 ? 0 : Math.abs(x) >= 10 ? 1 : 2) : d });
  // unit regex -> [label, list of [to-label, factor or fn]]
  const U = [
    [/^(kn|kts?|knots?|노트)$/i, 'kn', [['km/h', 1.852], ['m/s', 0.514444], ['mph', 1.150779]]],
    [/^(km\/h|kph)$/i, 'km/h', [['kn', 1 / 1.852], ['mph', 0.621371]]],
    [/^(mph)$/i, 'mph', [['kn', 0.868976], ['km/h', 1.609344]]],
    [/^(nm|nmi|해리)$/i, 'nm', [['km', 1.852], ['mi', 1.150779]]],
    [/^(km)$/i, 'km', [['nm', 1 / 1.852], ['mi', 0.621371]]],
    [/^(m|미터)$/i, 'm', [['ft', 3.28084]]],
    [/^(ft|feet|foot|')$/i, 'ft', [['m', 0.3048]]],
    [/^(in|inch|inches|")$/i, 'in', [['mm', 25.4]]],
    [/^(mm)$/i, 'mm', [['in', 1 / 25.4]]],
    [/^(kw)$/i, 'kW', [['hp (metric)', 1.35962], ['bhp', 1.34102]]],
    [/^(mw)$/i, 'MW', [['hp (metric)', 1359.62], ['bhp', 1341.02]]],
    [/^(hp|bhp|ps|마력)$/i, 'hp', [['kW', 0.7457]]],
    [/^(t|tonnes?|mt|dwt|톤)$/i, 't', [['long tons', 0.984207], ['short tons', 1.102311], ['lb', 2204.62]]],
    [/^(lt|long ?tons?)$/i, 'long ton', [['t', 1.016047]]],
    [/^(kg)$/i, 'kg', [['lb', 2.20462]]],
    [/^(lb|lbs)$/i, 'lb', [['kg', 0.453592]]],
    [/^(m3|m³|cbm)$/i, 'm³', [['ft³', 35.3147], ['bbl', 6.28981]]],
    [/^(bbl|barrels?)$/i, 'bbl', [['m³', 0.158987], ['US gal', 42]]],
    [/^(l|litres?|liters?|리터)$/i, 'L', [['US gal', 0.264172]]],
    [/^(gal|gallons?)$/i, 'US gal', [['L', 3.78541]]],
    [/^(bar)$/i, 'bar', [['psi', 14.5038], ['MPa', 0.1]]],
    [/^(psi)$/i, 'psi', [['bar', 1 / 14.5038]]],
    [/^(°?c|℃)$/i, '°C', [['°F', (c) => c * 9 / 5 + 32]]],
    [/^(°?f|℉)$/i, '°F', [['°C', (f) => (f - 32) * 5 / 9]]],
    [/^(g\/kwh)$/i, 'g/kWh', [['g/hph', 0.7457]]],
    [/^(teu)$/i, 'TEU', [['FEU', 0.5]]]
  ];
  function run() {
    const s = box.value, out = [];
    const re = /(-?\d[\d,]*\.?\d*)\s*(°\s?[cf]|℃|℉|km\/h|g\/kwh|m³|m3|[a-z가-힣'"]+\.?)/gi; let m;
    while ((m = re.exec(s))) {
      const v = parseFloat(m[1].replace(/,/g, '')), u = m[2].replace(/\.$/, '').replace(/\s/g, '');
      const hit = U.find((x) => x[0].test(u)); if (!hit || !isFinite(v)) continue;
      const before = s.slice(Math.max(0, m.index - 14), m.index).replace(/.*[,;\n]/, '').trim();
      out.push(`<tr><td>${before ? `<span class="hint">${before.replace(/[<>&]/g, '')}</span> ` : ''}<b>${n(v)} ${hit[1]}</b></td><td>${hit[2].map(([l, k]) => `${n(typeof k === 'function' ? k(v) : v * k)} ${l}`).join(' · ')}</td></tr>`);
    }
    $('specout').innerHTML = out.length ? `<div class="tablewrap"><table>${out.join('')}</table></div>`
      : `<p class="hint">${ko ? '숫자와 단위를 찾지 못했어요. 예: 14.5 kn, 9,000 kW, 229 m' : 'No number with a unit found yet. Try: 14.5 kn, 9,000 kW, 229 m'}</p>`;
  }
  box.addEventListener('input', run);
  document.querySelectorAll('[data-spec]').forEach((b) => b.addEventListener('click', () => { box.value = b.dataset.spec; run(); }));
  run();
})();
