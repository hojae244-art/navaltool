/* Types of naval ships: 15 types drawn to one scale, with role, size, hull codes, example classes and a photo.
   Figures are rounded public values (full load displacement; submerged for submarines) and differ from ship to ship.
   Silhouettes are our own simplified drawings, in metres: x from the stern, y up from the waterline (keel for submarines).
   Photos are not stored here: the page asks Wikipedia for the lead picture of the example class and shows it with
   the author and licence that Wikimedia Commons reports for that file. */
(function () {
  const { ko, $, f } = NT;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // role groups: id -> [en, ko, colour]
  const GROUPS = {
    air: ['Carriers and amphibious ships', '항공모함·상륙함', '#1d4e89'],
    surf: ['Surface combatants', '수상 전투함', '#0e9aa7'],
    coast: ['Patrol and coastal craft', '초계·연안 함정', '#c2410c'],
    sub: ['Submarines', '잠수함', '#7c3aed'],
    sup: ['Support ships', '지원함', '#15803d'],
    usv: ['Unmanned vessels', '무인 함정', '#be185d'],
    old: ['Historic', '역사 속 함종', '#475569']
  };

  // examples: [en, ko, navy en, navy ko, length m, displacement t, English Wikipedia title]
  const TYPES = [
    { id: 'carrier', g: 'air', en: 'Aircraft carrier', ko: '항공모함', code: ['CV', 'CVN', 'CVL'], alias: 'flattop supercarrier 항모 캐리어',
      L: [250, 337], D: [40000, 100000], crew: [1600, 4500], kn: 30,
      role: ['A floating airbase. It carries, launches and recovers fighters, early-warning aircraft and helicopters, so a fleet can fly combat missions far from any land runway.', '바다 위의 비행장입니다. 전투기, 조기경보기, 헬기를 싣고 띄우고 받아서, 육상 활주로가 없는 먼바다에서도 함대가 항공 작전을 할 수 있게 합니다.'],
      spot: ['A flat deck from bow to stern with a small tower (the island) on the right-hand side.', '함수에서 함미까지 평평한 갑판, 오른쪽 가장자리에 작은 탑(아일랜드)이 하나 있습니다.'],
      arms: ['40 to 75 aircraft; only short-range missiles and guns for self-defence.', '함재기 40~75대. 자체 무장은 근접 방어용 미사일과 기관포 정도입니다.'],
      ex: [['Gerald R. Ford class', '제럴드 R. 포드급', 'United States', '미국', 337, 100000, 'Gerald R. Ford-class aircraft carrier'],
        ['Queen Elizabeth class', '퀸 엘리자베스급', 'United Kingdom', '영국', 284, 80600, 'Queen Elizabeth-class aircraft carrier'],
        ['Charles de Gaulle', '샤를 드골', 'France', '프랑스', 262, 42500, 'French aircraft carrier Charles de Gaulle']],
      sil: [[0, 0, 2, 9, 0, 13, 0, 20, 337, 20, 333, 14, 318, 0], [62, 20, 62, 34, 64, 38, 80, 38, 82, 34, 84, 20], [70, 38, 71, 60, 73, 60, 74, 38], [76, 38, 76, 43, 80, 43, 80, 38],
        [150, 20, 152, 23, 164, 23, 166, 20], [190, 20, 192, 23, 204, 23, 206, 20], [230, 20, 232, 23, 244, 23, 246, 20]] },
    { id: 'lhd', g: 'air', en: 'Amphibious assault ship', ko: '강습상륙함', code: ['LHD', 'LHA', 'LPH'], alias: 'helicopter helicarrier landing helicopter dock 헬기 항모 상륙함 대형수송함',
      L: [199, 260], D: [19000, 46000], crew: [260, 1100], kn: 22,
      role: ['Puts marines ashore by helicopter and landing craft. It looks like a small aircraft carrier, and some also fly short take-off jets such as the F-35B.', '헬기와 상륙정으로 해병대를 해안에 올리는 배입니다. 작은 항공모함처럼 생겼고, 일부는 F-35B 같은 단거리 이착륙 전투기도 띄웁니다.'],
      spot: ['A flat deck like a carrier but shorter and taller, with a long island and a door in the stern for landing craft.', '항공모함처럼 갑판이 평평하지만 더 짧고 높으며, 아일랜드가 길고 함미에 상륙정이 드나드는 문이 있습니다.'],
      arms: ['Helicopters, tilt-rotors, landing craft and 500 to 1,900 marines; missiles and guns for self-defence.', '헬기, 틸트로터기, 상륙정과 해병대 500~1,900명. 자체 무장은 방어용 미사일과 기관포입니다.'],
      ex: [['America class', '아메리카급', 'United States', '미국', 257, 45000, 'America-class amphibious assault ship'],
        ['Juan Carlos I', '후안 카를로스 1세', 'Spain', '스페인', 231, 27000, 'Spanish ship Juan Carlos I'],
        ['Dokdo class', '독도급', 'South Korea', '대한민국', 199, 19500, 'Dokdo-class amphibious assault ship']],
      sil: [[0, 0, 0, 20, 257, 20, 254, 13, 243, 0], [100, 20, 100, 32, 104, 36, 150, 36, 156, 32, 160, 20], [112, 36, 113, 56, 116, 56, 117, 36], [140, 36, 141, 50, 144, 50, 145, 36], [124, 36, 124, 42, 132, 42, 132, 36],
        [40, 20, 42, 23, 52, 23, 54, 20], [190, 20, 192, 23, 202, 23, 204, 20]] },
    { id: 'lpd', g: 'air', en: 'Landing ship (LPD, LSD, LST)', ko: '상륙함 (LPD·LSD·LST)', code: ['LPD', 'LSD', 'LST'], alias: 'amphibious transport dock landing platform dock tank landing ship 수송상륙함 상륙함',
      L: [120, 210], D: [5000, 25000], crew: [120, 400], kn: 22,
      role: ['Carries troops, vehicles and landing craft and delivers them to a beach or a small port. A flooding dock in the stern lets landing craft float in and out.', '병력과 차량, 상륙정을 싣고 가서 해안이나 작은 항구에 내려놓습니다. 함미의 침수식 도크로 상륙정이 물에 떠서 드나듭니다.'],
      spot: ['A tall, boxy hull, a large flight deck aft and a stern gate at the waterline.', '높고 상자 같은 선체, 뒤쪽의 넓은 비행갑판, 수면 높이의 함미 문이 특징입니다.'],
      arms: ['400 to 800 troops, vehicles and two or more landing craft; light guns and short-range missiles.', '병력 400~800명, 차량, 상륙정 2척 이상. 무장은 소구경 함포와 단거리 미사일입니다.'],
      ex: [['San Antonio class', '샌안토니오급', 'United States', '미국', 208, 25000, 'San Antonio-class amphibious transport dock'],
        ['Type 071', '071형', 'China', '중국', 210, 25000, 'Type 071 amphibious transport dock'],
        ['Cheon Wang Bong class', '천왕봉급', 'South Korea', '대한민국', 127, 7100, 'Cheon Wang Bong-class tank landing ship']],
      sil: [[0, 0, 0, 11, 62, 11, 62, 14, 190, 14, 208, 15, 199, 0], [62, 14, 62, 24, 150, 24, 158, 14], [120, 24, 120, 30, 146, 30, 150, 24], [84, 24, 86, 44, 92, 44, 94, 24], [128, 30, 130, 48, 136, 48, 138, 30], [172, 14, 172, 17, 178, 17, 178, 14]] },
    { id: 'cruiser', g: 'surf', en: 'Cruiser', ko: '순양함', code: ['CG', 'CGN'], alias: 'guided missile cruiser 미사일 순양함',
      L: [173, 186], D: [9800, 13000], crew: [300, 500], kn: 32,
      role: ['The largest surface fighting ship in service today. It carries the most missiles in the fleet and often directs the air defence of a whole carrier group.', '오늘날 현역 수상 전투함 가운데 가장 큰 함종입니다. 함대에서 미사일을 가장 많이 싣고, 항모 전단 전체의 방공을 지휘하기도 합니다.'],
      spot: ['Like a destroyer but longer, with two large superstructure blocks and missile cells both forward and aft.', '구축함과 비슷하지만 더 길고, 큰 상부 구조물이 두 덩어리이며 앞뒤에 모두 미사일 발사관이 있습니다.'],
      arms: ['110 to 130 vertical launch cells for air-defence, cruise and anti-submarine missiles, one or two guns, two helicopters.', '수직발사관 110~130셀(대공·순항·대잠 미사일), 함포 1~2문, 헬기 2대.'],
      ex: [['Ticonderoga class', '타이콘데로가급', 'United States', '미국', 173, 9800, 'Ticonderoga-class cruiser'],
        ['Type 055 (its navy calls it a destroyer)', '055형 (중국 해군은 구축함으로 분류)', 'China', '중국', 180, 12500, 'Type 055 destroyer'],
        ['Slava class', '슬라바급', 'Russia', '러시아', 186, 11500, 'Slava-class cruiser']],
      sil: [[0, 0, 0, 7, 30, 7, 30, 10, 150, 10, 173, 13, 160, 0], [100, 10, 100, 24, 104, 27, 122, 27, 126, 22, 130, 10], [38, 10, 38, 22, 60, 22, 62, 10], [66, 10, 66, 25, 76, 25, 76, 10], [84, 10, 84, 25, 94, 25, 94, 10],
        [108, 27, 109, 45, 111, 45, 112, 27], [48, 22, 49, 40, 51, 40, 52, 22], [140, 10.4, 140, 13.4, 146, 13.4, 146, 10.8], [146, 11.9, 156, 13, 156, 12.4, 146, 11.4], [14, 7, 14, 10, 20, 10, 20, 7], [6, 8.4, 14, 8.4, 14, 9, 6, 9]] },
    { id: 'destroyer', g: 'surf', en: 'Destroyer', ko: '구축함', code: ['DD', 'DDG', 'DDH'], alias: 'guided missile destroyer aegis 이지스함 이지스 충무공이순신',
      L: [140, 170], D: [6000, 12000], crew: [190, 330], kn: 30,
      role: ['The fast, heavily armed escort that does a bit of everything: shoots down aircraft and missiles, hunts submarines and strikes ships and land targets.', '빠르고 무장이 강한 호위 전투함으로, 대공·대잠·대함·대지 임무를 두루 맡습니다. 항공기와 미사일을 요격하고 잠수함을 쫓고 함정과 지상 표적을 타격합니다.'],
      spot: ['One gun on the bow, a tall mast above flat radar panels, one or two funnels and a helicopter deck at the stern.', '함수에 함포 1문, 평판 레이더 위로 솟은 높은 마스트, 연돌 1~2개, 함미에 헬기 갑판이 있습니다.'],
      arms: ['50 to 130 vertical launch cells, one 127 mm gun, torpedoes, close-in guns, one or two helicopters.', '수직발사관 50~130셀, 127 mm 함포 1문, 어뢰, 근접방어무기, 헬기 1~2대.'],
      ex: [['Arleigh Burke class (Flight IIA)', '알레이 버크급 (플라이트 IIA)', 'United States', '미국', 155, 9700, 'Arleigh Burke-class destroyer'],
        ['Sejong the Great class', '세종대왕급', 'South Korea', '대한민국', 166, 10000, 'Sejong the Great-class destroyer'],
        ['Type 45', '45형', 'United Kingdom', '영국', 152, 8500, 'Type 45 destroyer']],
      sil: [[0, 0, 0, 6, 36, 6, 36, 9, 120, 9, 155, 13, 143, 0], [92, 9, 92, 22, 96, 25, 108, 25, 114, 18, 118, 9], [99, 25, 96, 46, 99, 46, 104, 25], [70, 9, 70, 22, 82, 22, 84, 9], [44, 9, 44, 20, 56, 20, 58, 9], [36, 9, 36, 16, 44, 16, 44, 9],
        [126, 9.7, 126, 13, 131, 13, 131, 10.3], [131, 11.6, 141, 12.8, 141, 12.2, 131, 11.1]] },
    { id: 'frigate', g: 'surf', en: 'Frigate', ko: '호위함', code: ['FF', 'FFG', 'FFH'], alias: 'guided missile frigate 프리깃 인천급',
      L: [110, 150], D: [3000, 7000], crew: [120, 200], kn: 28,
      role: ['The workhorse escort. Smaller and cheaper than a destroyer, it protects convoys and task groups, usually with a focus on hunting submarines.', '함대의 일꾼 격인 호위 전투함입니다. 구축함보다 작고 값이 싸며, 선단과 전단을 지키고 주로 대잠전에 무게를 둡니다.'],
      spot: ['A destroyer in miniature: one gun, one main mast, one funnel and a hangar with a helicopter deck aft.', '구축함의 축소판입니다. 함포 1문, 주 마스트 1개, 연돌 1개, 뒤쪽에 격납고와 헬기 갑판이 있습니다.'],
      arms: ['16 to 32 vertical launch cells, a 76 or 127 mm gun, anti-ship missiles, torpedoes, a towed sonar and one helicopter.', '수직발사관 16~32셀, 76 mm 또는 127 mm 함포, 대함 미사일, 어뢰, 예인 소나, 헬기 1대.'],
      ex: [['FREMM', 'FREMM', 'Italy and France', '이탈리아·프랑스', 144, 6700, 'FREMM multipurpose frigate'],
        ['Daegu class', '대구급', 'South Korea', '대한민국', 122, 3600, 'Daegu-class frigate'],
        ['Type 23', '23형', 'United Kingdom', '영국', 133, 4900, 'Type 23 frigate']],
      sil: [[0, 0, 0, 6, 34, 6, 34, 9, 112, 9, 144, 12, 133, 0], [86, 9, 86, 19, 90, 22, 100, 22, 104, 16, 108, 9], [92, 22, 94, 40, 97, 40, 99, 22], [58, 9, 58, 20, 68, 20, 70, 9], [34, 9, 34, 16, 52, 16, 54, 9], [44, 16, 45, 26, 47, 26, 48, 16],
        [116, 9.4, 116, 12.4, 121, 12.4, 121, 9.9], [121, 11, 129, 12, 129, 11.5, 121, 10.5]] },
    { id: 'corvette', g: 'surf', en: 'Corvette', ko: '초계함', code: ['K', 'FS', 'PCC'], alias: 'light frigate 코르벳',
      L: [60, 100], D: [500, 2500], crew: [40, 100], kn: 27,
      role: ['The smallest ship that still counts as a proper warship. It guards coasts and nearby seas and suits navies that cannot afford many frigates.', '제대로 된 전투함으로 치는 가장 작은 함종입니다. 연안과 가까운 바다를 지키며, 호위함을 많이 갖기 어려운 해군에 알맞습니다.'],
      spot: ['A short hull with one gun, a compact bridge and mast, and at most a small helicopter deck.', '짧은 선체에 함포 1문, 작은 함교와 마스트가 있고, 헬기 갑판은 없거나 작습니다.'],
      arms: ['A 57 or 76 mm gun, 4 to 16 anti-ship missiles, short-range air-defence missiles and torpedoes.', '57 mm 또는 76 mm 함포, 대함 미사일 4~16발, 단거리 대공 미사일, 어뢰.'],
      ex: [["Sa'ar 6 class", '사르 6급', 'Israel', '이스라엘', 90, 1900, "Sa'ar 6-class corvette"],
        ['Visby class', '비스뷔급', 'Sweden', '스웨덴', 73, 640, 'Visby-class corvette'],
        ['Pohang class', '포항급', 'South Korea', '대한민국', 88, 1220, 'Pohang-class corvette']],
      sil: [[0, 0, 0, 4.5, 22, 4.5, 22, 6.5, 70, 6.5, 90, 9, 83, 0], [50, 6.5, 50, 14, 53, 16, 62, 16, 65, 12, 67, 6.5], [55, 16, 56, 30, 59, 30, 60, 16], [34, 6.5, 34, 13, 42, 13, 43, 6.5],
        [72, 6.8, 72, 9.4, 76, 9.4, 76, 7.3], [76, 8.4, 82, 9.2, 82, 8.8, 76, 8]] },
    { id: 'opv', g: 'coast', en: 'Offshore patrol vessel', ko: '원해 경비함', code: ['OPV', 'PSO', 'WMSL'], alias: 'patrol ship cutter coast guard 경비함 초계함 해경함',
      L: [60, 110], D: [1000, 3800], crew: [30, 100], kn: 22,
      role: ['A lightly armed ship for long patrols: fishery protection, anti-piracy, search and rescue and showing the flag. Built for endurance, not for battle.', '무장이 가벼운 장기 순찰용 함정입니다. 어업 보호, 해적 대응, 수색 구조, 해양 주권 과시가 임무이고, 전투보다 오래 머무는 능력에 맞춰 만듭니다.'],
      spot: ['A high bow, a single small gun, a big open deck aft for a helicopter or boats, and often a crane.', '높은 함수, 작은 함포 1문, 헬기나 보트를 싣는 넓은 뒤 갑판, 그리고 흔히 크레인이 보입니다.'],
      arms: ['One 30 to 76 mm gun and machine guns; fast boats and a helicopter deck instead of missiles.', '30~76 mm 함포 1문과 기관총. 미사일 대신 고속 단정과 헬기 갑판을 갖춥니다.'],
      ex: [['River class (Batch 2)', '리버급 (배치 2)', 'United Kingdom', '영국', 90.5, 2000, 'River-class patrol vessel'],
        ['Holland class', '홀란트급', 'Netherlands', '네덜란드', 108, 3750, 'Holland-class patrol vessel']],
      sil: [[0, 0, 0, 5, 34, 5, 34, 7.5, 68, 7.5, 90.5, 11, 84, 0], [50, 7.5, 50, 16, 53, 18, 64, 18, 66, 14, 68, 7.5], [56, 18, 57, 29, 59, 29, 60, 18], [38, 7.5, 38, 15, 46, 15, 47, 7.5],
        [30, 5, 31, 13, 32, 13, 32.5, 5], [32, 13, 22, 11, 22, 10.4, 32, 12], [74, 8.4, 74, 10.4, 77, 10.4, 77, 8.9], [77, 9.8, 81, 10.4, 81, 10.1, 77, 9.5]] },
    { id: 'fac', g: 'coast', en: 'Fast attack craft (missile boat)', ko: '고속정·미사일 고속함', code: ['FAC', 'PGG', 'PKG'], alias: 'missile boat patrol killer 유도탄 고속함 참수리',
      L: [35, 65], D: [150, 600], crew: [15, 45], kn: 40,
      role: ['A small, very fast boat that carries anti-ship missiles big enough to cripple a much larger ship. It fights close to its own coast.', '작고 매우 빠른 배에 훨씬 큰 함정도 무력화할 대함 미사일을 싣습니다. 자국 연안 가까이에서 싸웁니다.'],
      spot: ['A low hull, a gun forward, a small bridge and missile launch boxes on the aft deck.', '낮은 선체, 앞쪽의 함포, 작은 함교, 뒤 갑판의 미사일 발사 상자가 특징입니다.'],
      arms: ['4 to 8 anti-ship missiles and a 57 or 76 mm gun; top speed 35 to 45 knots or more.', '대함 미사일 4~8발, 57 mm 또는 76 mm 함포. 최고 속력 35~45노트 이상.'],
      ex: [['Hamina class', '하미나급', 'Finland', '핀란드', 51, 250, 'Hamina-class missile boat'],
        ['Yoon Youngha class', '윤영하급', 'South Korea', '대한민국', 63, 570, 'Yoon Youngha-class patrol vessel'],
        ['Skjold class', '셸드급', 'Norway', '노르웨이', 47.5, 274, 'Skjold-class corvette']],
      sil: [[0, 0, 0, 3, 38, 3, 51, 4.6, 47, 0], [24, 3, 24, 7, 26, 8.5, 32, 8.5, 34, 6, 35, 3], [27, 8.5, 27.6, 17, 29, 17, 29.6, 8.5], [38, 3.3, 38, 5.4, 41, 5.4, 41, 3.7], [41, 4.8, 46, 5.4, 46, 5.1, 41, 4.5],
        [6, 3, 6, 5.5, 14, 6.5, 14, 3], [15, 3, 15, 5.5, 22, 6.5, 22, 3]] },
    { id: 'mcm', g: 'coast', en: 'Mine countermeasures vessel', ko: '소해함·기뢰탐색함', code: ['MCM', 'MHC', 'MSH'], alias: 'minehunter minesweeper 소해정 기뢰 양양급',
      L: [45, 70], D: [450, 1400], crew: [35, 85], kn: 14,
      role: ['Finds and destroys sea mines so that other ships can use a harbour or strait. Its hull is wood, glass fibre or non-magnetic steel so that it does not set off the mines itself.', '기뢰를 찾아 없애서 다른 배들이 항구와 해협을 쓸 수 있게 합니다. 스스로 기뢰를 터뜨리지 않도록 선체를 목재, 유리섬유 강화 플라스틱, 비자성 강재로 만듭니다.'],
      spot: ['A small, slow ship with a high forward section, a working deck aft and cranes for underwater drones.', '작고 느린 배로, 앞쪽이 높고 뒤에 작업 갑판과 수중 드론용 크레인이 있습니다.'],
      arms: ['Mine-hunting sonar, remotely operated underwater vehicles and sweep gear; only light guns.', '기뢰 탐색 소나, 원격 조종 수중 로봇, 소해 장비. 무장은 소구경 기관포뿐입니다.'],
      ex: [['Avenger class', '어벤저급', 'United States', '미국', 68, 1300, 'Avenger-class mine countermeasures ship'],
        ['Tripartite class', '트리파르티트급', 'France, Belgium, Netherlands', '프랑스·벨기에·네덜란드', 51.5, 600, 'Tripartite-class minehunter']],
      sil: [[0, 0, 0, 3.5, 30, 3.5, 30, 6.5, 54, 6.5, 68, 8, 63, 0], [38, 6.5, 38, 12, 40, 13.5, 50, 13.5, 52, 10, 53, 6.5], [42, 13.5, 42.6, 24, 44.4, 24, 45, 13.5], [31, 6.5, 31, 13, 36, 13, 36.5, 6.5],
        [8, 3.5, 8.6, 11, 10, 11, 10.4, 3.5], [9.5, 11, 20, 9, 20, 8.4, 9.5, 10]] },
    { id: 'ssbn', g: 'sub', sub: 1, en: 'Ballistic missile submarine', ko: '전략원잠 (탄도미사일 잠수함)', code: ['SSBN'], alias: 'boomer nuclear submarine strategic 핵잠수함 전략 잠수함',
      L: [138, 175], D: [14000, 24000], crew: [105, 160], kn: 25,
      role: ['A nuclear-powered submarine that hides at sea for months carrying long-range nuclear missiles. Its only job is deterrence: to make sure a country can always strike back.', '원자력으로 움직이며 장거리 핵미사일을 싣고 몇 달씩 바닷속에 숨어 있는 잠수함입니다. 임무는 억제 하나로, 어떤 경우에도 보복할 수 있음을 보장합니다.'],
      spot: ['A very long, thick hull with a flat missile deck behind the sail. It is rarely seen on the surface.', '매우 길고 굵은 선체, 함교탑(세일) 뒤로 이어지는 평평한 미사일 갑판이 특징입니다. 수면에서 보기는 드뭅니다.'],
      arms: ['12 to 24 submarine-launched ballistic missiles, plus torpedoes for self-defence.', '잠수함발사탄도미사일 12~24발과 자체 방어용 어뢰.'],
      ex: [['Ohio class', '오하이오급', 'United States', '미국', 170, 18750, 'Ohio-class submarine'],
        ['Borei class', '보레이급', 'Russia', '러시아', 170, 24000, 'Borei-class submarine'],
        ['Vanguard class', '뱅가드급', 'United Kingdom', '영국', 150, 15900, 'Vanguard-class submarine']],
      sil: [[0, 6.4, 6, 2.5, 20, 0.3, 150, 0, 163, 2, 170, 6.4, 163, 10.8, 150, 12.8, 20, 12.5, 6, 10.3], [118, 12.8, 119, 21, 130, 21, 132, 12.8], [124, 21, 124, 26, 125, 26, 125, 21], [122, 17, 116, 17.6, 116, 18.2, 122, 18.2],
        [40, 12.6, 44, 14, 114, 14, 117, 12.8], [2, 6.4, 0, 14, 5, 14, 8, 9]] },
    { id: 'ssn', g: 'sub', sub: 1, en: 'Attack submarine', ko: '공격 잠수함', code: ['SSN', 'SSK', 'SSP'], alias: 'hunter killer diesel electric aip 디젤 잠수함 원자력 잠수함 장보고',
      L: [56, 120], D: [1800, 9000], crew: [27, 135], kn: 25,
      role: ['Hunts ships and other submarines, gathers intelligence and launches cruise missiles. Nuclear boats (SSN) are large and fast; diesel-electric and AIP boats (SSK) are smaller and very quiet.', '수상함과 다른 잠수함을 사냥하고, 정보를 모으고, 순항 미사일을 쏩니다. 원자력 추진(SSN)은 크고 빠르며, 디젤-전기·AIP 추진(SSK)은 작고 매우 조용합니다.'],
      spot: ['A smooth cigar-shaped hull with a sail and no missile deck; much shorter than a ballistic missile submarine.', '매끈한 시가 모양 선체에 함교탑만 있고 미사일 갑판이 없습니다. 전략원잠보다 훨씬 짧습니다.'],
      arms: ['Heavyweight torpedoes, anti-ship and cruise missiles and mines; some have vertical launch tubes.', '중어뢰, 대함·순항 미사일, 기뢰. 일부는 수직발사관을 갖춥니다.'],
      ex: [['Virginia class', '버지니아급', 'United States', '미국', 115, 7900, 'Virginia-class submarine'],
        ['Dosan Ahn Changho class', '도산안창호급', 'South Korea', '대한민국', 83.5, 3750, 'Dosan Ahn Changho-class submarine'],
        ['Type 212A', '212A형', 'Germany and Italy', '독일·이탈리아', 56, 1830, 'Type 212A submarine']],
      sil: [[0, 5.2, 5, 2, 16, 0.2, 98, 0, 110, 1.8, 115, 5.2, 110, 8.6, 98, 10.4, 16, 10.2, 5, 8.4], [72, 10.4, 73.5, 17, 82, 17, 84, 10.4], [77, 17, 77, 21, 78, 21, 78, 17], [1.5, 5.2, 0, 11.5, 4, 11.5, 7, 7.5]] },
    { id: 'aor', g: 'sup', en: 'Replenishment ship', ko: '군수지원함', code: ['AOR', 'AOE', 'AO'], alias: 'fleet oiler tanker supply ship auxiliary 보급함 급유함 소양함',
      L: [130, 230], D: [9000, 50000], crew: [60, 170], kn: 20,
      role: ['The fleet\'s floating petrol station and warehouse. It passes fuel, food and ammunition to warships while both are under way, so they can stay at sea for months.', '함대의 떠다니는 주유소이자 창고입니다. 항해하면서 전투함에 연료, 식량, 탄약을 넘겨주어 몇 달씩 바다에 머물 수 있게 합니다.'],
      spot: ['A big tanker-like hull with tall posts along the deck that hold the fuel hoses, and a helicopter deck aft.', '유조선 같은 큰 선체에 급유 호스를 거는 높은 기둥이 갑판에 줄지어 있고, 뒤쪽에 헬기 갑판이 있습니다.'],
      arms: ['Fuel, stores and ammunition for other ships; little or no armament of its own.', '다른 함정에 줄 연료·보급품·탄약을 싣습니다. 자체 무장은 거의 없습니다.'],
      ex: [['Supply class', '서플라이급', 'United States', '미국', 230, 49600, 'Supply-class fast combat support ship'],
        ['Tide class', '타이드급', 'United Kingdom', '영국', 201, 39000, 'Tide-class tanker'],
        ['Henry J. Kaiser class', '헨리 J. 카이저급', 'United States', '미국', 206, 42000, 'Henry J. Kaiser-class replenishment oiler']],
      sil: [[0, 0, 0, 12, 205, 12, 230, 15, 218, 0], [150, 12, 150, 28, 154, 31, 172, 31, 176, 26, 178, 12], [18, 12, 18, 26, 60, 26, 62, 12], [40, 26, 40, 36, 52, 36, 54, 26], [160, 31, 161, 42, 163, 42, 164, 31],
        [78, 12, 79, 34, 82, 34, 83, 12], [74, 31, 87, 31, 87, 32.5, 74, 32.5], [104, 12, 105, 34, 108, 34, 109, 12], [100, 31, 113, 31, 113, 32.5, 100, 32.5], [128, 12, 129, 34, 132, 34, 133, 12], [124, 31, 137, 31, 137, 32.5, 124, 32.5]] },
    { id: 'usv', g: 'usv', en: 'Unmanned surface vessel', ko: '무인 수상정', code: ['USV', 'MUSV', 'LUSV'], alias: 'drone boat autonomous uncrewed 무인정 무인함 드론 보트 자율운항',
      L: [7, 60], D: [3, 700], Dtxt: ['a few tonnes to several hundred tonnes', '수 톤에서 수백 톤'], crew: [0, 0], kn: 27,
      role: ['A vessel with no crew on board, steered by remote control or by its own autonomy. Navies use them to scout, hunt mines and submarines, and increasingly to carry sensors and weapons.', '사람이 타지 않고 원격 조종이나 자율 운항으로 움직이는 함정입니다. 정찰, 기뢰·잠수함 탐색에 쓰고, 센서와 무장을 싣는 쪽으로 쓰임이 넓어지고 있습니다.'],
      spot: ['No bridge windows and no people on deck; a slim hull, sometimes with outriggers, topped by antennas and sensors.', '함교 창문도 갑판 위 사람도 없습니다. 가느다란 선체에 때로 보조 선체가 붙고, 위에는 안테나와 센서가 얹혀 있습니다.'],
      arms: ['Mostly sensors today; some carry guns, missiles or an explosive charge.', '지금은 주로 센서를 싣고, 일부는 기관포나 미사일, 폭약을 싣습니다.'],
      ex: [['Sea Hunter', '시 헌터', 'United States', '미국', 40, 145, 'Sea Hunter']],
      sil: [[0, 0, 0, 1.6, 30, 1.6, 40, 2.4, 37, 0], [14, 1.6, 14, 3.6, 16, 4.4, 22, 4.4, 24, 3, 25, 1.6], [18, 4.4, 18.3, 8, 19.2, 8, 19.5, 4.4]] },
    { id: 'battleship', g: 'old', en: 'Battleship (historic)', ko: '전함 (역사 속 함종)', code: ['BB'], alias: 'dreadnought battlewagon 거함거포',
      L: [215, 270], D: [35000, 73000], crew: [1500, 2800], kn: 30,
      role: ['The big-gun capital ship of the first half of the 20th century, with thick armour and guns up to 460 mm. Aircraft and missiles made it obsolete; none is in service today.', '20세기 전반의 주력함으로, 두꺼운 장갑과 최대 460 mm 함포를 갖췄습니다. 항공기와 미사일에 밀려 사라졌고, 지금 현역인 전함은 없습니다.'],
      spot: ['Huge gun turrets fore and aft, a tall armoured tower and a broad, heavy hull.', '앞뒤의 거대한 포탑, 높은 장갑 함교탑, 넓고 육중한 선체가 특징입니다.'],
      arms: ['8 to 12 guns of 356 to 460 mm in turrets, dozens of smaller guns, armour up to 400 mm thick.', '356~460 mm 주포 8~12문, 부포와 대공포 수십 문, 최대 400 mm 두께의 장갑.'],
      ex: [['Iowa class', '아이오와급', 'United States', '미국', 270, 58500, 'Iowa-class battleship'],
        ['Yamato class', '야마토급', 'Japan', '일본', 263, 72800, 'Yamato-class battleship'],
        ['Bismarck class', '비스마르크급', 'Germany', '독일', 251, 50300, 'Bismarck-class battleship']],
      sil: [[0, 0, 0, 7, 60, 7, 60, 9, 200, 9, 270, 13, 256, 0], [110, 9, 110, 30, 116, 36, 150, 36, 156, 28, 172, 9], [136, 36, 137, 52, 146, 52, 148, 36], [141, 52, 141.5, 62, 143, 62, 143.5, 52],
        [118, 36, 118, 44, 128, 44, 129, 36], [96, 9, 96, 38, 108, 38, 110, 9], [84, 9, 84, 26, 94, 26, 96, 9],
        [196, 10.4, 196, 14.5, 210, 14.5, 210, 11], [210, 13, 232, 14.4, 232, 13.6, 210, 12.2], [176, 9, 176, 18.5, 190, 18.5, 190, 9], [190, 16.8, 212, 18.2, 212, 17.4, 190, 16],
        [66, 9, 66, 14, 80, 14, 80, 9], [44, 13.4, 66, 12.4, 66, 11.6, 44, 12.6]] }
  ];
  const BY = {}; TYPES.forEach((t) => { BY[t.id] = t; t.n = ko ? t.ko : t.en; t.rep = t.ex[0][4]; t.h = Math.max(...t.sil.map((p) => Math.max(...p.filter((_, i) => i % 2)))); });

  const T = ko ? {
    len: '길이', disp: '배수량', dispSub: '수중 배수량', crew: '승조원', code: '함종 기호', speed: '최고 속력', role: '하는 일', spot: '알아보는 법', arms: '대표 무장·탑재',
    ex: '대표 함급', exHint: '함급을 누르면 사진이 바뀝니다.', none: '맞는 함종이 없어요. 구축함, DDG, ㄱㅊㅎ처럼 입력해 보세요.', cmp: '비교할 함종', cmpNone: '비교 안 함',
    about: '약', t: '톤', kn: '노트', unmanned: '무인', photoBy: '사진', via: '위키미디어 공용', wiki: '위키백과(영어)에서 더 보기', noPhoto: '이 함급은 쓸 수 있는 사진을 불러오지 못했습니다.',
    loading: '사진을 불러오는 중…', scale: '같은 축척', vs: '대', build: 'Warship Builder에서 직접 설계해 보기', size: '상선과 크기 비교하기',
    longer: (a, b, x) => `길이는 ${a} 쪽이 약 ${x}배,`, heavier: (a, b, x) => `배수량은 약 ${x}배입니다.`, tapHint: '그림을 누르면 자세히 볼 수 있어요.',
    tiles: ['가장 긴 함종', '가장 작은 유인 전투함', '초대형 항공모함 한 척의 배수량'], ten: (n) => `구축함 약 ${n}척`
  } : {
    len: 'Length', disp: 'Displacement', dispSub: 'Submerged displacement', crew: 'Crew', code: 'Hull codes', speed: 'Top speed', role: 'What it does', spot: 'How to spot one', arms: 'Typical weapons and load',
    ex: 'Example classes', exHint: 'Tap a class to change the photo.', none: 'No ship type matches. Try destroyer, DDG or carrier.', cmp: 'Compare with', cmpNone: 'No comparison',
    about: 'about', t: 't', kn: 'knots', unmanned: 'none on board', photoBy: 'Photo', via: 'Wikimedia Commons', wiki: 'Read more on Wikipedia', noPhoto: 'No reusable photo could be loaded for this class.',
    loading: 'Loading photo…', scale: 'Same scale', vs: 'vs', build: 'Design your own in Warship Builder', size: 'Compare sizes with merchant ships',
    longer: (a, b, x) => `${a} is about ${x} times as long as ${b}.`, heavier: (a, b, x) => `It displaces about ${x} times as much.`, tapHint: 'Tap a drawing for details.',
    tiles: ['Longest type', 'Smallest crewed warship', 'One supercarrier displaces as much as'], ten: (n) => `about ${n} destroyers`
  };
  const ft = (m) => (ko ? '' : ` (${f(m * 3.28084)} ft)`);
  const unit = (u) => (u ? (ko && u === T.t ? '' : ' ') + u : '');
  const rng = (a, u) => (a[0] === a[1] ? f(a[0]) : f(a[0]) + (ko ? '~' : ' to ') + f(a[1])) + unit(u);
  const col = (t) => GROUPS[t.g][2];

  // ---- drawing ----
  function shape(t, k, x0, base, fill) {
    return t.sil.map((p) => { let d = ''; for (let i = 0; i < p.length; i += 2) d += (i ? 'L' : 'M') + (x0 + p[i] * k).toFixed(1) + ' ' + (base - p[i + 1] * k).toFixed(1); return `<path d="${d}Z"/>`; }).join('').replace(/^/, `<g fill="${fill}">`) + '</g>';
  }
  const sea = (x, y, w) => `<path d="M${x} ${y}H${x + w}" stroke="#9fc3d8" stroke-width="2" stroke-linecap="round"/>`;
  // one or two types on the same scale, for the detail panel
  const width = (el) => Math.max(280, Math.min(900, Math.round((el && el.clientWidth) || 640)));
  function duo(a, b) {
    const W = width($('ntOut')), pad = 8, list = b ? [a, b] : [a], k = (W - pad * 2) / Math.max(...list.map((t) => t.rep));
    let y = 6, h = '';
    list.forEach((t) => {
      const hh = Math.max(t.h * k, 14); y += hh;
      h += sea(pad, y + 1, W - pad * 2) + shape(t, k, pad, y, col(t));
      h += `<text x="${pad}" y="${y + 17}" font-size="13" fill="#5a6a80">${esc(ko ? t.ex[0][1] : t.ex[0][0])} · ${f(t.rep, t.rep % 1 ? 1 : 0)} m</text>`;
      y += 28;
    });
    return `<svg viewBox="0 0 ${W} ${y}" role="img" aria-label="${esc(list.map((t) => t.n).join(' ' + T.vs + ' '))}" class="nt-duo">${h}</svg>`;
  }
  // every type on one scale
  function lineup(sel) {
    const W = width($('ntScale')), pad = 8, list = TYPES.slice().sort((x, y) => y.rep - x.rep), k = (W - pad * 2) / list[0].rep;
    let y = 4, h = '';
    list.forEach((t) => {
      const hh = Math.max(t.h * k, 10), top = y; y += 22 + hh;
      h += `<g class="nt-row${t.id === sel ? ' on' : ''}" data-id="${t.id}" tabindex="0" role="button" aria-label="${esc(t.n)}">`
        + `<rect x="0" y="${top}" width="${W}" height="${hh + 30}" rx="8" fill="none" pointer-events="all" class="nt-hit"/>`
        + `<text x="${pad}" y="${top + 15}" font-size="14" font-weight="700" fill="#152238">${esc(t.n)}</text>`
        + `<text x="${W - pad}" y="${top + 15}" font-size="13" fill="#5a6a80" text-anchor="end">${f(t.rep, t.rep % 1 ? 1 : 0)} m</text>`
        + sea(pad, y + 1, W - pad * 2) + shape(t, k, pad, y, col(t)) + '</g>';
      y += 12;
    });
    return `<svg viewBox="0 0 ${W} ${y}" class="nt-lineup" role="group" aria-label="${T.scale}">${h}</svg>`;
  }

  // ---- state ----
  let cur = 'destroyer', cmp = '', exi = 0;
  { const p = new URLSearchParams(location.hash.slice(1)); if (BY[p.get('t')]) cur = p.get('t'); if (BY[p.get('c')] && p.get('c') !== cur) cmp = p.get('c'); exi = Math.max(0, Math.min(+p.get('e') || 0, BY[cur].ex.length - 1)); }
  function save() { const p = new URLSearchParams(); p.set('t', cur); if (cmp) p.set('c', cmp); if (exi) p.set('e', exi); history.replaceState(null, '', '#' + p.toString()); }

  // ---- photo: lead picture of the example's English Wikipedia article, with the credit Commons reports ----
  const API = 'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&origin=*&action=query&';
  const PH = {}; // wiki title -> promise of {src,w,h,artist,lic,page} or null
  const plain = (html) => { const d = document.createElement('div'); d.innerHTML = String(html || ''); return (d.textContent || '').replace(/\s+/g, ' ').trim(); };
  function photo(title) {
    if (PH[title]) return PH[title];
    return (PH[title] = fetch(API + 'redirects=1&prop=pageimages&piprop=name|thumbnail&pithumbsize=960&pilicense=free&titles=' + encodeURIComponent(title)).then((r) => r.json()).then((j) => {
      const pg = j && j.query && j.query.pages && j.query.pages[0];
      if (!pg || !pg.thumbnail || !pg.pageimage) return null;
      return fetch(API + 'prop=imageinfo&iiprop=extmetadata|url&iiextmetadatafilter=Artist|LicenseShortName&titles=' + encodeURIComponent('File:' + pg.pageimage)).then((r) => r.json()).then((k) => {
        const fp = k && k.query && k.query.pages && k.query.pages[0], ii = fp && fp.imageinfo && fp.imageinfo[0], m = ii && ii.extmetadata;
        if (!ii || !m || fp.imagerepository !== 'shared' || !m.LicenseShortName) return null; // only files hosted on Commons with a stated licence
        const artist = plain((m.Artist && m.Artist.value) || '').slice(0, 90);
        return { src: pg.thumbnail.source, w: pg.thumbnail.width, h: pg.thumbnail.height, artist, lic: plain(m.LicenseShortName.value), page: ii.descriptionurl };
      });
    }).catch(() => null));
  }
  function showPhoto() {
    const t = BY[cur], e = t.ex[exi], box = $('ntPhoto'), key = cur + ':' + exi; if (!box) return;
    box.innerHTML = `<p class="hint">${T.loading}</p>`;
    photo(e[6]).then((p) => {
      if (key !== cur + ':' + exi || !$('ntPhoto')) return;
      if (!p || !/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(p.src)) { box.innerHTML = `<p class="hint">${T.noPhoto}</p>`; return; }
      box.innerHTML = `<figure class="nt-fig"><img src="${esc(p.src)}" width="${+p.w || 960}" height="${+p.h || 640}" alt="${esc((ko ? e[1] : e[0]) + ' · ' + t.n)}" loading="lazy" decoding="async">`
        + `<figcaption>${T.photoBy}: ${p.artist ? esc(p.artist) + ' · ' : ''}${esc(p.lic)} · <a href="${esc(p.page)}" target="_blank" rel="noopener">${T.via}</a></figcaption></figure>`;
      const img = box.querySelector('img'); img.addEventListener('error', () => { box.innerHTML = `<p class="hint">${T.noPhoto}</p>`; });
    });
  }

  // ---- render ----
  const stat = (v, l) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`;
  const dispTxt = (t) => (t.Dtxt ? t.Dtxt[ko ? 1 : 0] : rng(t.D, T.t));
  function render() {
    const t = BY[cur], c = cmp && BY[cmp];
    exi = Math.min(exi, t.ex.length - 1);
    $('ntName').innerHTML = `<span class="nt-dot" style="background:${col(t)}"></span>${esc(t.n)}` + (c ? ` <span class="hint">${T.vs}</span> <span class="nt-dot" style="background:${col(c)}"></span>${esc(c.n)}` : '');
    let h = duo(t, c);
    if (c) {
      const a = t.rep >= c.rep ? t : c, b = a === t ? c : t, xl = a.rep / b.rep, xd = a.ex[0][5] / b.ex[0][5];
      const row = (l, fn) => `<tr><th>${l}</th><td>${fn(t)}</td><td>${fn(c)}</td></tr>`;
      h += `<p class="nt-say">${T.longer(esc(a.n), esc(b.n), f(xl, 1))} ${T.heavier(esc(a.n), esc(b.n), f(xd, xd < 10 ? 1 : 0))}</p>`
        + `<div class="tablewrap"><table class="nt-tab"><thead><tr><th></th><th>${esc(t.n)}</th><th>${esc(c.n)}</th></tr></thead><tbody>`
        + row(T.len, (x) => rng(x.L, 'm')) + row(T.disp, (x) => dispTxt(x)) + row(T.crew, (x) => (x.crew[1] ? rng(x.crew) : T.unmanned))
        + row(T.speed, (x) => T.about + ' ' + x.kn + ' ' + T.kn) + row(T.code, (x) => x.code.join(', ')) + row(T.role, (x) => esc(x.role[ko ? 1 : 0]))
        + '</tbody></table></div>';
    } else {
      h += `<div class="grid nt-stats">` + stat(rng(t.L, 'm'), T.len) + stat(dispTxt(t), t.sub ? T.dispSub : T.disp) + stat(t.crew[1] ? rng(t.crew) : T.unmanned, T.crew) + stat(t.code.join(' · '), T.code) + '</div>'
        + `<dl class="nt-dl"><dt>${T.role}</dt><dd>${esc(t.role[ko ? 1 : 0])}</dd><dt>${T.spot}</dt><dd>${esc(t.spot[ko ? 1 : 0])}</dd><dt>${T.arms}</dt><dd>${esc(t.arms[ko ? 1 : 0])}</dd></dl>`;
    }
    h += `<h3 class="nt-h3">${T.ex}: ${esc(t.n)}</h3><div class="nt-ex" role="group" aria-label="${T.ex}">`
      + t.ex.map((e, i) => `<button type="button" data-e="${i}" class="${i === exi ? 'on' : ''}"><b>${esc(ko ? e[1] : e[0])}</b><span>${esc(ko ? e[3] : e[2])} · ${f(e[4], e[4] % 1 ? 1 : 0)} m${ft(e[4])} · ${T.about} ${f(e[5])}${unit(T.t)}</span></button>`).join('') + '</div>'
      + (t.ex.length > 1 ? `<p class="hint">${T.exHint}</p>` : '') + '<div id="ntPhoto"></div>'
      + `<p class="nt-links"><a href="https://en.wikipedia.org/wiki/${encodeURIComponent(t.ex[exi][6].replace(/ /g, '_'))}" target="_blank" rel="noopener">${T.wiki}</a> · <a href="../warship-builder/">${T.build}</a> · <a href="../ship-size-comparison/#s=cvn,ddg,ffg,titanic">${T.size}</a></p>`;
    $('ntOut').innerHTML = h;
    $('ntScale').innerHTML = lineup(cur);
    document.querySelectorAll('#ntPick button').forEach((b) => b.classList.toggle('on', b.dataset.id === cur));
    { const row = $('ntPick'), on = row.querySelector('button.on'); if (on && row.scrollWidth > row.clientWidth) row.scrollLeft = on.offsetLeft - row.offsetLeft - (row.clientWidth - on.offsetWidth) / 2; } // phones: keep the chosen chip in view
    $('ntCmp').value = cmp;
    save(); showPhoto();
  }
  function pick(id, keepCmp) { if (!BY[id]) return; cur = id; exi = 0; if (!keepCmp || cmp === id) cmp = cmp === id ? '' : cmp; render(); }

  // ---- pickers ----
  $('ntPick').innerHTML = Object.keys(GROUPS).map((g) => `<div class="pick-g"><span class="hint"><i class="nt-dot" style="background:${GROUPS[g][2]}"></i>${GROUPS[g][ko ? 1 : 0]}</span><div class="chips">`
    + TYPES.filter((t) => t.g === g).map((t) => `<button type="button" data-id="${t.id}" style="--c:${GROUPS[g][2]}">${esc(t.n)}</button>`).join('') + '</div></div>').join('');
  $('ntPick').addEventListener('click', (e) => { const b = e.target.closest('button[data-id]'); if (b) { pick(b.dataset.id, true); toResult(); } });
  $('ntCmp').innerHTML = `<option value="">${T.cmpNone}</option>` + TYPES.map((t) => `<option value="${t.id}">${esc(t.n)}</option>`).join('');
  $('ntCmp').addEventListener('change', (e) => { cmp = e.target.value === cur ? '' : e.target.value; render(); });
  $('ntOut').addEventListener('click', (e) => { const b = e.target.closest('button[data-e]'); if (!b) return; exi = +b.dataset.e; $('ntOut').querySelectorAll('button[data-e]').forEach((x) => x.classList.toggle('on', x === b)); save(); showPhoto(); });
  const rowPick = (e) => { const g = e.target.closest('.nt-row'); if (g) { pick(g.dataset.id, true); toResult(); } };
  $('ntScale').addEventListener('click', rowPick);
  $('ntScale').addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); rowPick(e); } });
  function toResult() { const o = $('ntName'); if (o && o.getBoundingClientRect && (o.getBoundingClientRect().top < 0 || o.getBoundingClientRect().top > innerHeight * 0.6)) o.scrollIntoView({ behavior: 'smooth', block: 'start' }); }

  // ---- search: English and Korean names, hull codes, class names, Korean initial consonants ----
  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const cho = (s) => [...s].map((ch) => { const c = ch.charCodeAt(0) - 0xac00; return c >= 0 && c <= 11171 ? CHO[Math.floor(c / 588)] : ch; }).join('');
  const norm = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').toLowerCase().replace(/[^a-z0-9\u3131-\u314e\uac00-\ud7a3]+/g, ' ').trim();
  const IDX = [];
  TYPES.forEach((t) => {
    IDX.push({ id: t.id, label: t.n, sub: t.code.join(' · '), keys: [t.en, t.ko, ...t.code, ...t.alias.split(' ')].map(norm) });
    t.ex.forEach((e, i) => IDX.push({ id: t.id, e: i, label: ko ? e[1] : e[0], sub: t.n, keys: [e[0], e[1]].map(norm) }));
  });
  IDX.forEach((x) => { x.cho = x.keys.map((k) => cho(k).replace(/ /g, '')); });
  function find(q) {
    const n = norm(q), nc = n.replace(/ /g, ''); if (!n) return [];
    const onlyCho = /^[\u3131-\u314e]+$/.test(nc);
    return IDX.map((x) => {
      let s = 0;
      x.keys.forEach((k, i) => {
        if (onlyCho) { const c = x.cho[i]; if (c.startsWith(nc)) s = Math.max(s, 60); else if (c.includes(nc)) s = Math.max(s, 40); return; }
        const name = i < 2 ? 6 : 0; // the first two keys are the English and Korean names
        if (k === n) s = Math.max(s, 100 + name); else if (k.startsWith(n)) s = Math.max(s, 80 + name); else if (k.split(' ').some((w) => w.startsWith(n))) s = Math.max(s, 70 + name); else if (k.includes(n)) s = Math.max(s, 50 + name);
      });
      return { x, s };
    }).filter((r) => r.s > 0).sort((a, b) => b.s - a.s || (a.x.e === undefined ? 0 : 1) - (b.x.e === undefined ? 0 : 1)).slice(0, 7).map((r) => r.x);
  }
  const q = $('ntQ'), sg = $('ntSugg'); let hits = [], act = -1;
  function drawSugg() {
    sg.innerHTML = hits.length ? hits.map((x, i) => `<button type="button" role="option" id="ntS${i}" data-i="${i}" class="${i === act ? 'on' : ''}" aria-selected="${i === act}"><i class="nt-dot" style="background:${col(BY[x.id])}"></i>${esc(x.label)} <span class="hint">${esc(x.sub)}</span></button>`).join('')
      : `<div class="hint nt-none">${T.none}</div>`;
    sg.hidden = !q.value.trim(); q.setAttribute('aria-expanded', String(!sg.hidden));
    if (act >= 0) q.setAttribute('aria-activedescendant', 'ntS' + act); else q.removeAttribute('aria-activedescendant');
  }
  function choose(x) { if (!x) return; cur = x.id; exi = x.e || 0; if (cmp === cur) cmp = ''; q.value = ''; sg.hidden = true; q.setAttribute('aria-expanded', 'false'); render(); toResult(); }
  q.addEventListener('input', () => { hits = find(q.value); act = hits.length ? 0 : -1; drawSugg(); });
  q.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { if (!hits.length) return; e.preventDefault(); act = (act + (e.key === 'ArrowDown' ? 1 : hits.length - 1)) % hits.length; drawSugg(); }
    else if (e.key === 'Enter') { e.preventDefault(); choose(hits[Math.max(act, 0)]); }
    else if (e.key === 'Escape') { sg.hidden = true; q.setAttribute('aria-expanded', 'false'); }
  });
  sg.addEventListener('click', (e) => { const b = e.target.closest('button[data-i]'); if (b) choose(hits[+b.dataset.i]); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.nt-find')) { sg.hidden = true; q.setAttribute('aria-expanded', 'false'); } });

  // ---- summary tiles ----
  { const longest = TYPES.slice().sort((a, b) => b.rep - a.rep)[0], crewed = TYPES.filter((t) => t.crew[1] && !t.sub).sort((a, b) => a.rep - b.rep)[0], d = Math.round(BY.carrier.ex[0][5] / BY.destroyer.ex[0][5]);
    $('ntTiles').innerHTML = stat(`${esc(longest.n)} · ${f(longest.rep)} m`, T.tiles[0]) + stat(`${esc(crewed.n)} · ${f(crewed.rep)} m`, T.tiles[1])
      + stat(T.ten(d), T.tiles[2]); }

  NT.share($('share'));
  { let rt, w0 = width($('ntScale')); window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { const w = width($('ntScale')); if (w !== w0) { w0 = w; render(); } }, 200); }); }
  window.addEventListener('hashchange', () => { const p = new URLSearchParams(location.hash.slice(1)); if (BY[p.get('t')] && (p.get('t') !== cur || (p.get('c') || '') !== cmp)) { cur = p.get('t'); cmp = BY[p.get('c')] && p.get('c') !== cur ? p.get('c') : ''; exi = 0; render(); } });
  render();
  window.__navalTypes = { TYPES, find }; // for the build-time table and tests
})();
