/* Which ship are you? A light-hearted 16-type personality quiz. Runs in the browser; answers are not sent anywhere. */
(function () {
  const ko = document.documentElement.lang === 'ko';
  const $ = (id) => document.getElementById(id);
  const root = $('sp'); if (!root) return;

  // Questions: [axis, text en, A en, B en, text ko, A ko, B ko]; A = first letter of the axis (E, S, T, J)
  const Q = [
    ['EI', 'Your ship docks in a new port for one night. You…', 'Head straight into town with the crew', 'Enjoy a quiet evening on the empty deck', '배가 처음 가는 항구에 하룻밤 정박했어요. 나는…', '선원들과 바로 시내로 나간다', '조용한 갑판에서 혼자 저녁을 즐긴다'],
    ['SN', 'The captain asks you to plan the route. You start with…', 'Charts, tides and last year\'s logbook', 'A hunch about a faster passage nobody has tried', '선장이 항로 계획을 맡겼어요. 나는 먼저…', '해도, 조석표, 작년 항해일지를 펼친다', '아무도 안 가 본 더 빠른 길이 떠오른다'],
    ['TF', 'Two crew members argue over a watch schedule. You…', 'Work out the fairest rota with numbers', 'Talk to each of them and find what they need', '두 선원이 당직표로 다퉈요. 나는…', '숫자로 가장 공평한 당직표를 짠다', '둘의 이야기를 듣고 서로 원하는 걸 찾는다'],
    ['JP', 'Departure is in two days. Your luggage is…', 'Already packed, with a checklist', 'Something for the last evening', '출항이 이틀 남았어요. 내 짐은…', '체크리스트대로 이미 다 쌌다', '마지막 날 저녁에 싸면 된다'],
    ['EI', 'After a long voyage you recharge by…', 'A big crew dinner with lots of stories', 'A book, headphones and your own cabin', '긴 항해 뒤 나는 이렇게 쉬어요…', '선원들과 왁자지껄한 저녁 식사', '내 선실에서 책과 음악'],
    ['SN', 'On night watch, your mind drifts to…', 'Checking the radar and the engine noises', 'What lies beyond the horizon', '밤 당직 중 내 머릿속은…', '레이더와 엔진 소리를 꼼꼼히 확인', '수평선 너머엔 뭐가 있을지 상상'],
    ['TF', 'A storm forces a choice: arrive late or take a rough shortcut. You decide by…', 'Fuel, risk and the delay cost', 'How the passengers and crew will feel', '폭풍이 와서 늦게 도착할지, 거친 지름길로 갈지 정해야 해요. 나는…', '연료, 위험, 지연 비용을 따진다', '승객과 선원들이 어떤 기분일지 생각한다'],
    ['JP', 'An unexpected island appears on the route. You…', 'Stick to the schedule and log it for later', 'Drop anchor and go exploring', '항로에 예정에 없던 섬이 보여요. 나는…', '일정대로 가고 기록만 해 둔다', '닻을 내리고 탐험하러 간다'],
    ['EI', 'In the ship\'s group chat you are…', 'The one who starts most conversations', 'The one who reads everything and replies once', '배 단톡방에서 나는…', '대화를 제일 많이 시작하는 사람', '다 읽고 가끔 한 번 답하는 사람'],
    ['SN', 'You learn a new piece of equipment by…', 'Following the manual step by step', 'Trying it out and figuring out how it thinks', '새 장비를 배울 때 나는…', '설명서대로 한 단계씩 따라 한다', '일단 만져 보며 원리를 알아낸다'],
    ['TF', 'A friend shows you a boat they built. You first…', 'Spot what could make it faster', 'Tell them how proud they should be', '친구가 직접 만든 보트를 보여 줘요. 나는 먼저…', '더 빨라질 수 있는 점을 찾는다', '정말 대단하다고 칭찬한다'],
    ['JP', 'Your ideal voyage plan is…', 'Every port and arrival time fixed', 'A rough direction and plenty of freedom', '내가 꿈꾸는 항해 계획은…', '모든 항구와 도착 시간이 정해진 계획', '대략적인 방향과 넉넉한 자유']
  ];

  // type: [emoji, colour, en{name, tag, desc, good[3], watch}, ko{...}, fact en, fact ko]
  const S = {
    ISTJ: ['🚢', '#a16207', ['Bulk Carrier', 'The one the world quietly runs on', 'Steady, dependable and thorough. You carry heavy loads without complaint and arrive exactly when you said you would.', ['Reliable', 'Patient', 'Detail-minded'], 'Can resist a change of course even when it is the better way'],
      ['벌크선', '세상이 조용히 기대는 존재', '꾸준하고 믿음직하며 꼼꼼해요. 무거운 짐도 불평 없이 싣고, 말한 시간에 정확히 도착해요.', ['믿음직함', '인내심', '꼼꼼함'], '더 나은 길이 있어도 항로 바꾸기를 망설일 수 있어요'],
      'The biggest bulk carriers are too large for the Panama Canal, so they sail around the Cape of Good Hope.', '가장 큰 벌크선은 파나마 운하를 지나지 못해 희망봉을 돌아서 다녀요.'],
    ISFJ: ['⚓', '#ea580c', ['Harbour Tug', 'Small hull, huge heart', 'Quietly strong and always there when someone needs help getting home safely. Big ships trust you with their most delicate moments.', ['Caring', 'Loyal', 'Strong under pressure'], 'Forgets to ask for help yourself'],
      ['항만 예인선', '작은 몸집, 큰 마음', '조용히 강하고, 누군가 안전하게 들어와야 할 때 늘 곁에 있어요. 큰 배들이 가장 섬세한 순간을 맡기는 존재예요.', ['배려심', '의리', '위기에 강함'], '정작 내가 도움을 청하는 건 잊곤 해요'],
      'A harbour tug about 30 m long can push or pull with more than 70 tonnes of force.', '길이 30 m 남짓한 항만 예인선이 70톤이 넘는 힘으로 밀고 끌 수 있어요.'],
    INFJ: ['🏥', '#e11d48', ['Hospital Ship', 'Sails where it is needed most', 'Idealistic and deeply caring. You see what people need before they say it, and you go far to make things better.', ['Insightful', 'Compassionate', 'Purposeful'], 'Carries everyone else\'s worries on board'],
      ['병원선', '가장 필요한 곳으로 가는 배', '이상을 품고 깊이 배려해요. 말하기 전에 필요한 걸 알아채고, 세상을 낫게 하려고 멀리까지 가요.', ['통찰력', '공감', '뚜렷한 목적'], '다른 사람의 걱정까지 다 싣고 다녀요'],
      'Large hospital ships carry around 1,000 beds and full operating theatres.', '대형 병원선은 병상 약 1,000개와 수술실을 갖추고 있어요.'],
    INTJ: ['🌊', '#1e3a8a', ['Submarine', 'Deep, silent, always three moves ahead', 'Strategic and independent. You work best out of sight, think long term and surface only when the plan is ready.', ['Strategic', 'Independent', 'Focused'], 'Others may not know what you are thinking until you surface'],
      ['잠수함', '깊고 조용하게, 늘 세 수 앞을 본다', '전략적이고 독립적이에요. 눈에 띄지 않을 때 가장 잘하고, 멀리 내다보며, 계획이 다 서면 떠올라요.', ['전략가', '독립심', '집중력'], '떠오르기 전까지 주변은 내 생각을 알기 어려워요'],
      'Nuclear submarines can stay submerged for months; the real limit is food for the crew.', '핵잠수함은 몇 달씩 잠항할 수 있어요. 진짜 한계는 승조원 식량이에요.'],
    ISTP: ['🛟', '#f97316', ['Rescue Lifeboat', 'Calm when everything else is chaos', 'Practical and cool-headed. When something breaks or someone is in trouble, you are already on your way with the right tool.', ['Hands-on', 'Calm', 'Resourceful'], 'Gets restless when there is nothing to fix'],
      ['구조정', '모두가 허둥댈 때 가장 침착한', '실용적이고 냉정해요. 뭔가 고장 나거나 누군가 위험하면, 이미 맞는 도구를 들고 출발해 있어요.', ['손재주', '침착함', '임기응변'], '고칠 게 없으면 좀이 쑤셔요'],
      'Modern all-weather lifeboats turn themselves upright within seconds if they capsize.', '최신 전천후 구조정은 뒤집혀도 몇 초 만에 스스로 바로 서요.'],
    ISFP: ['⛵', '#0d9488', ['Sailing Yacht', 'Goes where the wind feels right', 'Gentle, artistic and free. You notice beauty others miss and move at your own pace, powered by what inspires you.', ['Creative', 'Gentle', 'Free-spirited'], 'May drift when there is no wind'],
      ['세일링 요트', '마음 가는 바람을 따라', '부드럽고 예술적이며 자유로워요. 남들이 놓치는 아름다움을 보고, 영감을 따라 내 속도로 나아가요.', ['창의성', '다정함', '자유로움'], '바람이 없으면 떠다니기만 할 수 있어요'],
      'A sailboat can sail towards the wind, up to about 45 degrees off it, by zig-zagging (tacking).', '돛단배는 지그재그로(태킹) 바람을 향해 약 45도까지 거슬러 갈 수 있어요.'],
    INFP: ['🧭', '#7c3aed', ['Tall Ship', 'A dreamer under full sail', 'Romantic, curious and true to your values. You carry big ideals and old-fashioned kindness across any ocean.', ['Idealistic', 'Imaginative', 'Kind'], 'Real-world schedules can feel like a storm'],
      ['범선', '돛을 활짝 편 몽상가', '낭만적이고 호기심 많으며 자기 가치에 충실해요. 큰 이상과 따뜻함을 싣고 어떤 바다든 건너요.', ['이상주의', '상상력', '다정함'], '현실의 일정은 폭풍처럼 느껴질 수 있어요'],
      'Large tall ships can spread more than 2,000 square metres of sail.', '대형 범선은 돛 면적이 2,000제곱미터가 넘기도 해요.'],
    INTP: ['🔬', '#0891b2', ['Research Vessel', 'Curious about everything below the surface', 'Analytical and inventive. You love questions more than answers and will happily spend months mapping the unknown.', ['Curious', 'Logical', 'Original'], 'Can forget the outside world while deep in a problem'],
      ['해양 조사선', '수면 아래 모든 게 궁금한', '분석적이고 창의적이에요. 답보다 질문을 좋아하고, 미지의 세계를 몇 달씩 기꺼이 탐사해요.', ['호기심', '논리력', '독창성'], '문제에 빠지면 바깥세상을 잊어요'],
      'About three quarters of the ocean floor has still not been mapped in high detail.', '바다 밑바닥의 약 4분의 3은 아직 정밀하게 지도화되지 않았어요.'],
    ESTP: ['🚤', '#dc2626', ['Fast Patrol Boat', 'First on the scene, full throttle', 'Bold, quick and action-loving. You read situations in a flash and enjoy a little spray in your face.', ['Bold', 'Quick-thinking', 'Energetic'], 'Fuel runs low if you never slow down'],
      ['고속 경비정', '가장 먼저 현장에, 전속력으로', '대담하고 빠르며 행동파예요. 상황을 순식간에 읽고, 얼굴에 튀는 물보라도 즐겨요.', ['대담함', '순발력', '에너지'], '속도를 안 줄이면 연료가 금방 바닥나요'],
      'Fast patrol boats can exceed 40 knots, about 75 km/h on water.', '고속 경비정은 40노트, 물 위에서 시속 약 75 km를 넘기도 해요.'],
    ESFP: ['🛳️', '#f59e0b', ['Cruise Ship', 'The party that never leaves port quietly', 'Warm, fun and full of life. You make every place feel like a celebration and everyone feels welcome on board.', ['Fun', 'Generous', 'Sociable'], 'May skip the boring safety drill'],
      ['크루즈선', '조용히 출항하는 법이 없는 파티', '따뜻하고 재미있고 에너지가 넘쳐요. 어디든 축제로 만들고, 누구나 환영받는 기분이 들게 해요.', ['유쾌함', '너그러움', '사교성'], '지루한 안전 훈련은 건너뛰고 싶어 해요'],
      'The largest cruise ships carry over 7,000 guests plus more than 2,000 crew.', '가장 큰 크루즈선은 승객 7,000명 이상과 승무원 2,000명 이상을 태워요.'],
    ENFP: ['⛴️', '#db2777', ['Island Ferry', 'Connects everyone to everyone', 'Enthusiastic, warm and full of ideas. You link people and places, and every trip with you feels like the start of an adventure.', ['Enthusiastic', 'Warm', 'Inspiring'], 'Too many routes, not enough timetable'],
      ['섬 연결 여객선', '모두를 모두와 이어 주는', '열정적이고 따뜻하며 아이디어가 넘쳐요. 사람과 장소를 잇고, 함께하는 모든 여정을 모험의 시작처럼 만들어요.', ['열정', '따뜻함', '영감'], '노선은 많은데 시간표가 부족해요'],
      'Ro-pax ferries can load hundreds of cars and trucks through bow and stern doors in about an hour.', '카페리는 선수·선미 문으로 차량 수백 대를 한 시간 남짓이면 실어요.'],
    ENTP: ['🛸', '#9333ea', ['Hovercraft', 'Who said boats need water?', 'Inventive, witty and unstoppable in a debate. You find routes others think are impossible and enjoy proving it.', ['Inventive', 'Witty', 'Adaptable'], 'Starts more projects than it finishes'],
      ['호버크라프트', '배가 꼭 물에만 있어야 해?', '발명가 기질에 재치 있고 토론에서 지지 않아요. 남들이 불가능하다는 길을 찾아내고 증명하는 걸 즐겨요.', ['창의력', '재치', '적응력'], '시작한 일보다 끝낸 일이 적어요'],
      'A hovercraft rides on a cushion of air, so it can cross water, sand, ice and mud.', '호버크라프트는 공기 쿠션 위를 달려서 물, 모래, 얼음, 갯벌을 모두 건너요.'],
    ESTJ: ['📦', '#0e9aa7', ['Container Ship', 'Runs on time, every time', 'Organised, efficient and decisive. You build systems that work and keep thousands of boxes moving on schedule.', ['Organised', 'Decisive', 'Efficient'], 'Can be impatient with slow ports'],
      ['컨테이너선', '언제나 정시 운항', '체계적이고 효율적이며 결단력 있어요. 잘 돌아가는 시스템을 만들고 수천 개의 상자를 일정대로 움직여요.', ['체계적', '결단력', '효율성'], '느린 항구에는 참을성이 부족해요'],
      'The largest container ships carry about 24,000 boxes (TEU); lined up end to end they would stretch about 146 km.', '가장 큰 컨테이너선은 상자 약 24,000개(TEU)를 싣는데, 한 줄로 세우면 약 146 km예요.'],
    ESFJ: ['🛢️', '#16a34a', ['Replenishment Ship', 'Keeps the whole fleet fed and happy', 'Helpful, sociable and organised. You notice who is running low and make sure everyone has what they need.', ['Supportive', 'Organised', 'Friendly'], 'Takes it personally when the fleet forgets to say thanks'],
      ['군수지원함', '함대 전체를 챙기는 든든함', '잘 돕고 사교적이며 체계적이에요. 누가 부족한지 먼저 알아채고 모두에게 필요한 걸 챙겨 줘요.', ['든든함', '체계성', '친화력'], '고맙다는 말을 못 들으면 서운해요'],
      'Replenishment ships refuel warships side by side while both sail at about 12 knots.', '군수지원함은 군함과 나란히 약 12노트로 항해하면서 연료를 넣어 줘요.'],
    ENFJ: ['🧊', '#2563eb', ['Icebreaker', 'Opens the way so others can follow', 'Inspiring, warm and determined. You go first through the hard parts and clear a path for everyone behind you.', ['Inspiring', 'Protective', 'Determined'], 'Pushes on even when you should rest'],
      ['쇄빙선', '길을 열어 모두가 따라오게', '영감을 주고 따뜻하며 끈기 있어요. 어려운 길을 먼저 뚫고 뒤따르는 모두를 위해 길을 터 줘요.', ['리더십', '보호 본능', '끈기'], '쉬어야 할 때도 계속 밀고 나가요'],
      'Heavy icebreakers ride up onto the ice and crush it with their own weight.', '대형 쇄빙선은 얼음 위로 올라타 자기 무게로 얼음을 깨요.'],
    ENTJ: ['✈️', '#334155', ['Aircraft Carrier', 'The commander of the fleet', 'Confident, strategic and born to lead. You see the big picture, set the course and get a whole fleet moving with you.', ['Visionary', 'Confident', 'Commanding'], 'May forget that not everyone runs at full speed'],
      ['항공모함', '함대의 사령관', '자신감 있고 전략적이며 타고난 리더예요. 큰 그림을 보고 방향을 정해 함대 전체를 움직여요.', ['비전', '자신감', '통솔력'], '모두가 전속력으로 달릴 수는 없다는 걸 잊곤 해요'],
      'A supercarrier\'s flight deck is about 1.8 hectares, and about 5,000 people live on board.', '초대형 항모의 비행갑판은 약 1.8헥타르이고, 약 5,000명이 함께 생활해요.']
  };
  const flip = { E: 'I', I: 'E', S: 'N', N: 'S', T: 'F', F: 'T', J: 'P', P: 'J' };
  const best = (t) => flip[t[0]] + t[1] + t[2] + flip[t[3]];
  const worst = (t) => t.split('').map((c) => flip[c]).join('');
  const nm = (t) => S[t][ko ? 3 : 2][0];
  const TX = ko ? { q: '질문', of: '/', back: '← 이전', res: '나는', you: '당신의 배는', good: '강점', watch: '조심할 점', bm: '찰떡궁합 배', wm: '정반대 배', fact: '진짜 배 이야기', save: '📷 결과 이미지 저장', share: '공유하기', again: '다시 하기', copied: '링크 복사됨 ✓', map: '내 배를 우리 동네 지도에 올려 보기 →', globe: '내 배로 세계 일주 항해하기 →', know: '내 유형을 이미 알아요', all: '16가지 배 모두 보기' }
    : { q: 'Question', of: 'of', back: '← Back', res: 'I am a', you: 'Your ship is', good: 'Strengths', watch: 'Watch out for', bm: 'Best match', wm: 'Opposite', fact: 'Real ship fact', save: '📷 Save result image', share: 'Share', again: 'Take it again', copied: 'Link copied ✓', map: 'Put your ship on a map of your street →', globe: 'Sail your ship around the world →', know: 'I already know my type', all: 'See all 16 ships' };
  const GLOBE_ID = { ISTJ: 'bulk', ISFJ: 'tug', INFJ: 'cruise', INTJ: 'frigate', ISTP: 'tug', ISFP: 'cruise', INFP: 'cruise', INTP: 'lng', ESTP: 'frigate', ESFP: 'cruise', ENFP: 'cruise', ENTP: 'lng', ESTJ: 'container', ESFJ: 'tanker', ENFJ: 'lng', ENTJ: 'carrier' };
  const MAP_ID = { ISTJ: 'vloc', ISFJ: 'tug', INFJ: 'cruise', INTJ: 'ddg', ISTP: 'tug', ISFP: 'yacht', INFP: 'titanic', INTP: 'yacht', ESTP: 'ddg', ESFP: 'cruise', ENFP: 'pctc', ENTP: 'yacht', ESTJ: 'ulcv', ESFJ: 'vlcc', ENFJ: 'qmax', ENTJ: 'cvn' };

  let i = 0, ans = [];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  function start() { i = 0; ans = []; history.replaceState(null, '', location.pathname); question(); }
  function question() {
    const q = Q[i], k = ko ? 4 : 1;
    root.innerHTML = `<div class="sp-card"><div class="sp-prog"><span style="width:${(i / Q.length) * 100}%"></span></div>
      <div class="sp-n">${TX.q} ${i + 1} ${TX.of} ${Q.length}</div><h2 class="sp-q">${esc(q[k])}</h2>
      <div class="sp-opts"><button type="button" data-a="0">${esc(q[k + 1])}</button><button type="button" data-a="1">${esc(q[k + 2])}</button></div>
      ${i ? `<button type="button" class="ghost sp-back">${TX.back}</button>` : `<button type="button" class="ghost sp-back sp-know">${TX.know}</button>`}</div>`;
    root.querySelectorAll('[data-a]').forEach((b) => b.addEventListener('click', () => {
      ans[i] = +b.dataset.a; if (i === 0 && window.ntTrack) window.ntTrack('quiz_start');
      if (++i < Q.length) question(); else result(score());
    }));
    const bk = root.querySelector('.sp-back');
    bk.addEventListener('click', () => { if (bk.classList.contains('sp-know')) picker(); else { i--; question(); } });
  }
  function score() {
    const n = { EI: 0, SN: 0, TF: 0, JP: 0 };
    Q.forEach((q, k) => { if (ans[k] === 0) n[q[0]]++; });
    return ['EI', 'SN', 'TF', 'JP'].map((a) => (n[a] >= 2 ? a[0] : a[1])).join('');
  }
  function picker() {
    root.innerHTML = `<div class="sp-card"><h2 class="sp-q">${TX.know}</h2><div class="sp-grid">${Object.keys(S).map((t) => `<button type="button" data-t="${t}"><b>${t}</b><span>${S[t][0]} ${esc(nm(t))}</span></button>`).join('')}</div>
      <button type="button" class="ghost sp-back">${TX.back}</button></div>`;
    root.querySelectorAll('[data-t]').forEach((b) => b.addEventListener('click', () => result(b.dataset.t, true)));
    root.querySelector('.sp-back').addEventListener('click', question);
  }
  function result(t, direct) {
    const s = S[t], d = s[ko ? 3 : 2], fact = s[ko ? 5 : 4];
    history.replaceState(null, '', '#t=' + t);
    if (window.ntTrack) window.ntTrack(direct ? 'quiz_pick_type' : 'quiz_complete', { type: t });
    root.innerHTML = `<div class="sp-card sp-res" style="--c:${s[1]}">
      <div class="sp-hero"><div class="sp-emo">${s[0]}</div><div class="sp-type">${t}</div><div class="sp-you">${TX.you}</div><h2>${esc(d[0])}</h2><p class="sp-tag">${esc(d[1])}</p></div>
      <p>${esc(d[2])}</p>
      <div class="sp-two"><div><h3>${TX.good}</h3><ul>${d[3].map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div><div><h3>${TX.watch}</h3><p>${esc(d[4])}</p></div></div>
      <div class="sp-match"><a href="#t=${best(t)}" data-t="${best(t)}"><span>${TX.bm}</span><b>${S[best(t)][0]} ${esc(nm(best(t)))}</b><i>${best(t)}</i></a><a href="#t=${worst(t)}" data-t="${worst(t)}"><span>${TX.wm}</span><b>${S[worst(t)][0]} ${esc(nm(worst(t)))}</b><i>${worst(t)}</i></a></div>
      <div class="sp-fact"><b>⚓ ${TX.fact}</b> ${esc(fact)}</div>
      <div class="actions"><button type="button" id="spSave">${TX.save}</button><button type="button" class="ghost" id="spShare">${TX.share}</button><button type="button" class="ghost" id="spAgain">${TX.again}</button></div>
      <a class="sp-map" href="${root.dataset.globe}#t=${GLOBE_ID[t]}&n=${encodeURIComponent(d[0])}">${TX.globe}</a>
      <a class="sp-map sp-map2" href="${root.dataset.map}#s=${MAP_ID[t]}">${TX.map}</a></div>`;
    root.querySelectorAll('.sp-match a').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); result(a.dataset.t, true); root.scrollIntoView({ behavior: 'smooth' }); }));
    $('spAgain').addEventListener('click', start);
    $('spSave').addEventListener('click', () => { const a = document.createElement('a'); a.href = card(t).toDataURL('image/png'); a.download = 'my-ship-' + t + '.png'; a.click(); if (window.ntTrack) window.ntTrack('export_png', { type: t }); });
    $('spShare').addEventListener('click', () => {
      const url = location.href, title = (ko ? '나는 ' : 'I am a ') + d[0] + ' (' + t + ')';
      if (navigator.share) navigator.share({ title, text: title + ' — ' + d[1], url }).catch(() => {});
      else if (navigator.clipboard) navigator.clipboard.writeText(title + ' ' + url).then(() => { const b = $('spShare'), o = b.textContent; b.textContent = TX.copied; setTimeout(() => (b.textContent = o), 1800); });
      if (window.ntTrack) window.ntTrack('share_link', { type: t });
    });
  }
  function wrap(g, text, x, y, maxW, lh) {
    const words = ko ? text.split('') : text.split(' '), sep = ko ? '' : ' ';
    let line = '';
    words.forEach((w) => { const test = line ? line + sep + w : w; if (g.measureText(test).width > maxW && line) { g.fillText(line, x, y); y += lh; line = w; } else line = test; });
    if (line) g.fillText(line, x, y);
    return y + lh;
  }
  function card(t) {
    const s = S[t], d = s[ko ? 3 : 2], W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'), font = (w, px) => `${w} ${px}px system-ui, -apple-system, "Segoe UI", "Malgun Gothic", sans-serif`;
    const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, s[1]); gr.addColorStop(1, '#0b2545'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,255,255,.08)'; for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(W * 0.85, H * 0.12, 120 + k * 90, 0, Math.PI * 2); g.fill(); }
    g.textAlign = 'center'; g.fillStyle = '#fff';
    g.font = font(400, 200); g.fillText(s[0], W / 2, 330);
    g.font = font(800, 54); g.fillStyle = 'rgba(255,255,255,.75)'; g.fillText(t, W / 2, 430);
    g.fillStyle = '#fff'; g.font = font(600, 40); g.fillText(TX.you, W / 2, 510);
    g.font = font(800, 104); g.fillText(d[0], W / 2, 630);
    g.font = font(500, 42); g.fillStyle = '#d6f5f7'; wrap(g, d[1], W / 2, 710, W - 160, 56);
    g.textAlign = 'left'; g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(80, 800, W - 160, 320);
    g.fillStyle = '#fff'; g.font = font(700, 34); g.fillText(TX.good, 120, 856);
    g.font = font(500, 38); let yy = wrap(g, d[3].map((x) => '✓ ' + x).join('   '), 120, 912, W - 240, 50);
    g.font = font(700, 34); g.fillText(TX.bm + ': ' + S[best(t)][0] + ' ' + nm(best(t)), 120, yy + 30);
    g.font = font(500, 32); g.fillStyle = '#d6f5f7'; g.fillText(TX.wm + ': ' + S[worst(t)][0] + ' ' + nm(worst(t)), 120, yy + 84);
    g.textAlign = 'center'; g.fillStyle = '#fff'; g.font = font(700, 44); g.fillText(ko ? '나는 어떤 배일까?' : 'Which ship are you?', W / 2, 1200);
    g.font = font(500, 36); g.fillStyle = '#7fdbe3'; g.fillText('navaltool.com' + (ko ? '/ko' : '') + '/ship-personality', W / 2, 1262);
    return c;
  }

  const m = location.hash.match(/t=([EI][SN][TF][JP])/);
  if (m && S[m[1]]) result(m[1], true); else start();
  // the all-types list below the quiz
  const list = $('spAll');
  if (list) {
    list.innerHTML = Object.keys(S).map((t) => `<a href="#t=${t}" data-t="${t}"><span>${S[t][0]}</span><b>${esc(nm(t))}</b><i>${t}</i></a>`).join('');
    list.addEventListener('click', (e) => { const a = e.target.closest('a[data-t]'); if (!a) return; e.preventDefault(); result(a.dataset.t, true); root.scrollIntoView({ behavior: 'smooth' }); });
  }
})();
