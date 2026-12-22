/* Shipping container dimensions and types: same-scale drawings, search, compare and a "will it fit" check.
   Inside sizes, door openings and weights are the example values Hapag-Lloyd publishes per container type
   (checked December 2026). Containers differ by manufacturer, so every value is typical, not guaranteed. */
(function () {
  const { ko, $, f } = NT;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const GROUPS = { dry: ['Dry (general purpose)', '일반(드라이)', '#1d4e89'], reefer: ['Refrigerated', '냉동·냉장', '#0e9aa7'], top: ['Open top and hardtop', '오픈탑·하드탑', '#c2410c'], flat: ['Flat rack', '플랫랙', '#7c3aed'] };

  // ext: outside length, width, height (m). ins: inside length, width, height (mm). door: width, height (mm). roof: opening width, length (mm).
  const TYPES = [
    { id: '20gp', g: 'dry', en: "20' standard", ko: '20피트 일반', iso: '22G1', load: '20GP', alias: 'gp dv 20ft 20 foot 20dv 20gp dry van general purpose teu 20피트 드라이 일반 컨테이너',
      ext: [6.058, 2.438, 2.591], ins: [5900, 2352, 2395], door: [2340, 2292], tare: 2350, pay: 28130, gross: 30480, cbm: 33.2,
      feat: ['A closed steel box with double doors at one end and lashing points inside. It is short, so dense cargo reaches the weight limit before the box is full.', '사방이 막힌 강철 상자로, 한쪽 끝에 양문이 있고 안쪽에 고박 고리가 있습니다. 길이가 짧아서 무거운 짐은 공간이 차기 전에 무게 한도에 먼저 닿습니다.'],
      use: ['Heavy, dense general cargo: metal parts, tiles, paper, canned goods, machinery on pallets.', '무겁고 밀도가 높은 일반 화물: 금속 부품, 타일, 종이, 통조림, 팔레트에 올린 기계.'],
      ship: ['Stows anywhere, in the hold or on deck. Two 20\' boxes fill one 40\' slot, but a 20\' can never sit on top of a 40\'.', '화물창이든 갑판이든 어디에나 실립니다. 20피트 두 개가 40피트 한 칸을 채우지만, 20피트를 40피트 위에 올릴 수는 없습니다.'] },
    { id: '40gp', g: 'dry', en: "40' standard", ko: '40피트 일반', iso: '42G1', load: '40GP', alias: 'gp dv 40ft 40 foot 40dv 40gp dry van general purpose feu 40피트 드라이 일반 컨테이너',
      ext: [12.192, 2.438, 2.591], ins: [12032, 2352, 2395], door: [2340, 2292], tare: 3750, pay: 28750, gross: 32500, cbm: 67.7,
      feat: ['Twice the floor of a 20\' but about the same weight allowance, so it suits lighter cargo. A recess under the front of the floor (gooseneck tunnel) lets it ride lower on a road trailer.', '바닥 넓이는 20피트의 두 배지만 실을 수 있는 무게는 비슷해서 가벼운 짐에 맞습니다. 앞쪽 바닥 아래 홈(구스넥 터널) 덕분에 트레일러에 더 낮게 얹힙니다.'],
      use: ['Cargo that fills the space before it reaches the weight limit: furniture, appliances, clothing, boxed consumer goods.', '무게보다 부피가 먼저 차는 짐: 가구, 가전, 의류, 상자 포장 소비재.'],
      ship: ['Takes one 40\' slot (2 TEU), in the hold or on deck. It can sit on two 20\' boxes if the ship allows mixed stowage.', '화물창이나 갑판의 40피트 한 칸(2 TEU)을 씁니다. 배가 허용하면 20피트 두 개 위에 올릴 수 있습니다.'] },
    { id: '40hc', g: 'dry', en: "40' high cube", ko: '40피트 하이큐브', iso: '45G1', load: '40HC', alias: 'hc hq 40hc 40hq 40ft high cube hicube hq hc 9 6 40피트 하이큐브 하이큐빅',
      ext: [12.192, 2.438, 2.896], ins: [12032, 2350, 2700], door: [2340, 2597], tare: 3900, pay: 28600, gross: 32500, cbm: 76.3,
      feat: ['One foot (30 cm) taller than a standard 40\': 2.70 m inside. Same floor, about 13% more volume.', '40피트 일반보다 1피트(30 cm) 높아 안쪽 높이가 2.70 m입니다. 바닥은 같고 부피는 약 13% 큽니다.'],
      use: ['Light, bulky cargo stacked high: furniture, mattresses, plastic goods, cartons of online-shop parcels.', '높이 쌓는 가볍고 부피 큰 짐: 가구, 매트리스, 플라스틱 제품, 온라인 쇼핑 상자.'],
      ship: ['The number of high cubes in one stack is limited: in the hold the hatch cover must still close, and on deck the stack must not block the view from the bridge.', '한 줄에 실을 수 있는 하이큐브 수는 제한됩니다. 화물창에서는 창구 덮개가 닫혀야 하고, 갑판에서는 선교의 시야를 가리면 안 되기 때문입니다.'] },
    { id: '45hc', g: 'dry', en: "45' high cube", ko: '45피트 하이큐브', iso: 'L5G1', load: '45HC', alias: 'hc hq 45ft 45 foot 45hc 45hq high cube 45피트 하이큐브',
      ext: [13.716, 2.438, 2.896], ins: [13556, 2352, 2700], door: [2340, 2597], tare: 4800, pay: 27700, gross: 32500, cbm: 86.0,
      feat: ['The longest box in this list: 1.5 m longer than a 40\' high cube, with 86 m³ inside. The extra length does not add weight allowance.', '이 표에서 가장 긴 컨테이너로, 40피트 하이큐브보다 1.5 m 길고 안쪽이 86 m³입니다. 길어져도 실을 수 있는 무게는 늘지 않습니다.'],
      use: ['Very light, high-volume cargo such as clothing, toys and packaging.', '의류, 장난감, 포장재처럼 아주 가볍고 부피가 큰 짐.'],
      ship: ['Most ships treat it as out of gauge: it is planned after the other boxes and usually placed on top of a stack, so space is limited. Ask the carrier whether the route takes 45\' boxes.', '대부분의 배는 규격 초과로 다룹니다. 다른 컨테이너를 배치한 뒤 주로 맨 위에 올리므로 자리가 한정됩니다. 그 항로에서 45피트를 받는지 선사에 확인하세요.'] },
    { id: '20rf', g: 'reefer', en: "20' reefer", ko: '20피트 냉동', iso: '22R1', load: '20RF', alias: 'rf 20rf 20ft reefer refrigerated container cold 냉동 냉장 리퍼 컨테이너 20피트',
      ext: [6.058, 2.438, 2.591], ins: [5450, 2280, 2159], door: [2290, 2264], tare: 2860, pay: 29140, gross: 32000, cbm: 28.1,
      feat: ['An insulated box with its own refrigeration unit at the front end. The unit and the insulation take room: inside it is about 45 cm shorter and 7 cm narrower than a dry 20\'. Carriers quote a range of about -35 °C to +30 °C. It needs electric power all the way.', '단열 상자 앞쪽 끝에 냉동기가 달려 있습니다. 냉동기와 단열재가 자리를 차지해 안쪽이 일반 20피트보다 약 45 cm 짧고 7 cm 좁습니다. 선사가 밝히는 온도 범위는 약 -35 °C에서 +30 °C입니다. 운송 내내 전원이 필요합니다.'],
      use: ['Frozen and chilled food, fruit, medicine and chemicals that must stay at a set temperature.', '냉동·냉장 식품, 과일, 의약품, 일정한 온도를 지켜야 하는 화학품.'],
      ship: ['Needs a power socket. A ship has sockets only at fixed positions, so reefers are planned first and their number is limited.', '전원 콘센트가 필요합니다. 배에는 콘센트가 정해진 자리에만 있어서 냉동 컨테이너를 가장 먼저 배치하고, 실을 수 있는 수가 한정됩니다.'] },
    { id: '40rh', g: 'reefer', en: "40' high cube reefer", ko: '40피트 하이큐브 냉동', iso: '45R1', load: '40RH', alias: 'rf rh 40rf 40rh 40ft reefer high cube refrigerated cold 냉동 냉장 리퍼 컨테이너 40피트',
      ext: [12.192, 2.438, 2.896], ins: [11599, 2290, 2425], door: [2290, 2557], tare: 4420, pay: 29580, gross: 34000, cbm: 67.7,
      feat: ['The larger reefer: an insulated high cube with the refrigeration unit at the front. Cargo must stay under the marked load line, about 10 cm below the ceiling, so cold air can flow over it.', '큰 냉동 컨테이너로, 단열한 하이큐브 앞쪽에 냉동기가 달려 있습니다. 찬 공기가 위로 흐르도록 천장 아래 약 10 cm에 표시된 적재 한계선 밑으로 실어야 합니다.'],
      use: ['Larger lots of frozen meat and fish, fruit and vegetables, dairy and medicine.', '물량이 많은 냉동 육류·수산물, 과일·채소, 유제품, 의약품.'],
      ship: ['Needs a power socket at one of the ship\'s fixed reefer positions, so slots are planned first and are limited.', '배의 정해진 냉동 자리에 있는 전원 콘센트가 필요해서, 가장 먼저 배치하고 자리가 한정됩니다.'] },
    { id: '20ot', g: 'top', en: "20' open top", ko: '20피트 오픈탑', iso: '22U1', alias: 'ot 20ot 20ft open top opentop tarpaulin 오픈탑 오픈톱 20피트',
      ext: [6.058, 2.438, 2.591], ins: [5895, 2350, 2340], door: [2338, 2280], roof: [2230, 5338], tare: 2450, pay: 30050, gross: 32500, cbm: 32.5,
      feat: ['No fixed roof: a removable tarpaulin on roof bows. Cargo is lowered in by crane from above or pushed in through the door, and may stand taller than the box.', '고정 지붕 대신 지붕 살 위에 방수포를 덮습니다. 크레인으로 위에서 내려 싣거나 문으로 밀어 넣고, 짐이 컨테이너보다 높아도 됩니다.'],
      use: ['Machinery and other tall or heavy pieces that have to be lifted in by crane.', '크레인으로 들어서 실어야 하는 기계류와 높거나 무거운 화물.'],
      ship: ['If the cargo sticks out of the top, nothing can be stacked on it. It goes on top of a stack and is planned last. Book it as out-of-gauge cargo in advance.', '짐이 위로 튀어나오면 그 위에 아무것도 쌓을 수 없어서 맨 위에 마지막으로 배치합니다. 규격 초과 화물로 미리 예약하세요.'] },
    { id: '40ot', g: 'top', en: "40' open top", ko: '40피트 오픈탑', iso: '42U1', alias: 'ot 40ot 40ft open top opentop tarpaulin 오픈탑 오픈톱 40피트',
      ext: [12.192, 2.438, 2.591], ins: [12029, 2350, 2344], door: [2340, 2276], roof: [2230, 11552], tare: 4050, pay: 28450, gross: 32500, cbm: 66.8,
      feat: ['The 40\' version with a tarpaulin roof. The roof opening is 11.55 m long, a little shorter than the floor, so the longest pieces go in at an angle or through the door.', '방수포 지붕을 덮는 40피트형입니다. 지붕 개구부 길이가 11.55 m로 바닥보다 조금 짧아서, 아주 긴 짐은 비스듬히 넣거나 문으로 넣습니다.'],
      use: ['Long, tall machinery, pipes and steel pieces loaded by crane.', '크레인으로 싣는 길고 높은 기계, 파이프, 철강재.'],
      ship: ['Over-height cargo must travel on top of a stack and blocks the slots above. It is planned last and space is limited.', '높이 초과 화물은 맨 위에 실어야 하고 그 위 칸을 못 쓰게 만듭니다. 마지막에 배치하며 자리가 한정됩니다.'] },
    { id: '20ht', g: 'top', en: "20' hardtop", ko: '20피트 하드탑', iso: '22U6', alias: 'ht 20ht 20ft hard top hardtop removable steel roof 하드탑 20피트',
      ext: [6.058, 2.438, 2.591], ins: [5886, 2342, 2313], door: [2336, 2276], roof: [2208, 5590], tare: 2700, pay: 27780, gross: 30480, cbm: 33.0,
      feat: ['Looks like a standard box, but the steel roof lifts off. Load by crane from above or by forklift through the door, then close it with a solid roof.', '겉은 일반 컨테이너 같지만 강철 지붕을 들어낼 수 있습니다. 크레인으로 위에서 싣거나 지게차로 문으로 싣고, 단단한 지붕으로 다시 닫습니다.'],
      use: ['Heavy pieces that need a crane and want better protection than a tarpaulin; tall loads with the roof left off.', '크레인이 필요하면서 방수포보다 든든한 보호가 필요한 무거운 화물, 지붕을 떼고 싣는 높은 화물.'],
      ship: ['With the roof on it stows like a standard box. With the roof off for over-height cargo it is out of gauge and goes on top.', '지붕을 덮으면 일반 컨테이너처럼 실립니다. 높이 초과 화물 때문에 지붕을 떼면 규격 초과가 되어 맨 위에 실립니다.'] },
    { id: '40hh', g: 'top', en: "40' high cube hardtop", ko: '40피트 하이큐브 하드탑', iso: '45U6', alias: 'ht 40ht 40ft hard top hardtop high cube removable steel roof 하드탑 40피트',
      ext: [12.192, 2.438, 2.896], ins: [12032, 2352, 2620], door: [2340, 2581], roof: [2212, 11724], tare: 5200, pay: 27300, gross: 32500, cbm: 76.3,
      feat: ['A high cube whose steel roof comes off in two sections. Built for crane loading of long, heavy and very tall cargo.', '강철 지붕이 두 조각으로 분리되는 하이큐브입니다. 길고 무겁고 아주 높은 화물을 크레인으로 싣도록 만들었습니다.'],
      use: ['Long, heavy machinery and tall loads that are lifted in from above.', '위에서 들어 싣는 길고 무거운 기계와 높은 화물.'],
      ship: ['Stows like a high cube with the roof on. Over-height cargo with the roof off goes on top of a stack.', '지붕을 덮으면 하이큐브처럼 실립니다. 지붕을 떼고 싣는 높이 초과 화물은 맨 위에 실립니다.'] },
    { id: '20fr', g: 'flat', en: "20' flat rack", ko: '20피트 플랫랙', iso: '22P3', alias: 'fr 20fr 20ft flat rack flatrack platform oog out of gauge 플랫랙 플랫 랙 20피트',
      ext: [6.058, 2.438, 2.591], ins: [5638, 2194, 2233], deckW: 2438, deckH: 370, tare: 2900, pay: 42100, gross: 45000,
      feat: ['A strong floor with a wall at each end and no sides or roof. The end walls fold down. It carries far more weight than a box: about 42 t here.', '튼튼한 바닥에 양 끝 벽만 있고 옆벽과 지붕이 없습니다. 끝벽은 접을 수 있습니다. 상자형보다 훨씬 무거운 짐을 실어, 이 예시는 약 42톤입니다.'],
      use: ['Heavy and oversized cargo: machinery, vehicles, boats and crates wider or taller than a box.', '무겁고 큰 화물: 기계, 차량, 보트, 컨테이너보다 넓거나 높은 포장 화물.'],
      ship: ['Cargo that overhangs the sides or top blocks the neighbouring slots, so it is planned last and placed on top of a stack. How much weight it may carry depends on how the load is spread.', '옆이나 위로 튀어나온 화물은 옆 칸과 위 칸을 막기 때문에 마지막에 배치해 맨 위에 싣습니다. 실을 수 있는 무게는 하중을 어떻게 나눠 놓느냐에 따라 달라집니다.'] },
    { id: '40fr', g: 'flat', en: "40' high cube flat rack", ko: '40피트 하이큐브 플랫랙', iso: '45P3', alias: 'fr 40fr 40ft flat rack flatrack platform oog out of gauge high cube 플랫랙 플랫 랙 40피트',
      ext: [12.192, 2.438, 2.896], ins: [11652, 2245, 2265], deckW: 2347, deckH: 648, tare: 5900, pay: 49100, gross: 55000,
      feat: ['The 40\' flat rack: a deep, strong frame with folding end walls. With the walls folded it becomes a flat platform. This example carries about 49 t.', '40피트 플랫랙으로, 두껍고 튼튼한 뼈대에 접이식 끝벽이 있습니다. 벽을 접으면 평평한 플랫폼이 됩니다. 이 예시는 약 49톤을 싣습니다.'],
      use: ['Long, heavy project cargo: large machines, transformers, construction equipment, yachts.', '길고 무거운 프로젝트 화물: 대형 기계, 변압기, 건설 장비, 요트.'],
      ship: ['Very heavy pieces must rest on the main side girders. Overhanging cargo goes on top of a stack and takes the neighbouring slots with it.', '아주 무거운 화물은 양옆의 주 거더 위에 얹어야 합니다. 튀어나온 화물은 맨 위에 실리고 옆 칸까지 차지합니다.'] }
  ];
  const BY = {}; TYPES.forEach((t) => { BY[t.id] = t; t.n = ko ? t.ko : t.en; });

  // What are you shipping? -> types to look at first
  const CARGO = [
    { en: 'Boxes or pallets', ko: '상자·팔레트', ids: ['20gp', '40gp', '40hc'], why: ['Heavy goods fit a 20\'; light, bulky goods fill a 40\' or a 40\' high cube.', '무거운 짐은 20피트, 가볍고 부피 큰 짐은 40피트나 40피트 하이큐브가 맞습니다.'] },
    { en: 'Frozen or chilled', ko: '냉동·냉장', ids: ['20rf', '40rh'], why: ['Needs a reefer and a power socket at every stage. Book early: reefer slots on a ship are limited.', '냉동 컨테이너와 구간마다 전원이 필요합니다. 배의 냉동 자리는 한정되니 일찍 예약하세요.'] },
    { en: 'Tall machine', ko: '키 큰 기계', ids: ['20ot', '40ot', '20ht', '40hh'], why: ['Lifted in from above. Open tops use a tarpaulin, hardtops a steel roof.', '위에서 들어 싣습니다. 오픈탑은 방수포, 하드탑은 강철 지붕을 씁니다.'] },
    { en: 'Heavy or wide', ko: '무겁거나 넓은 짐', ids: ['20fr', '40fr'], why: ['Flat racks take loads wider or heavier than any box.', '플랫랙은 상자형에 안 들어가는 넓거나 무거운 화물을 싣습니다.'] },
    { en: 'Household move', ko: '이삿짐', ids: ['20gp', '40hc'], why: ['A 20\' holds about 33 m³ and a 40\' high cube about 76 m³. Use the load calculator to count your boxes.', '20피트는 약 33 m³, 40피트 하이큐브는 약 76 m³입니다. 상자 수는 적재 계산기로 세어 보세요.'] },
    { en: 'Loose grain or liquid', ko: '곡물·액체', ids: ['20gp'], why: ['Dry bulk such as malt can travel in a standard box with a liner bag. Bulk liquids go in tank containers, which are sized in litres and not listed here.', '맥아 같은 건조 벌크는 일반 컨테이너에 라이너 백을 넣어 싣기도 합니다. 액체는 리터로 크기를 정하는 탱크 컨테이너를 쓰며 이 표에는 없습니다.'] }
  ];

  const T = ko ? {
    inside: '안쪽 크기 (길이 × 폭 × 높이)', door: '문 열림 (폭 × 높이)', cap: '용적', pay: '최대 적재 무게', tare: '자체 무게', gross: '최대 총중량', outside: '바깥 크기', iso: 'ISO 코드', roof: '지붕 열림 (폭 × 길이)',
    deck: '바닥 길이 × 끝벽 사이 폭', wallH: '끝벽 높이', deckH: '바닥 두께', feat: '특징', use: '많이 싣는 짐', ship: '배에 실을 때', none: '맞는 컨테이너가 없어요. 40피트, 하이큐브, 냉동, ㅍㄹㄹ처럼 입력해 보세요.',
    cmpNone: '비교 안 함', vs: '대', scale: '같은 축척', person: '사람 1.75 m', more: (a, b, x) => `${a} 쪽이 약 ${x} 더 큽니다.`, loadLink: '상자나 팔레트가 몇 개 들어가는지 적재 계산기로 보기', typical: '선사가 공개한 예시 값입니다. 제작사마다 조금씩 다르니 예약할 때 선사에 확인하세요.',
    tiles: ['가장 넓은 상자형', '가장 무겁게 싣는 종류', '하이큐브가 일반 40피트보다'], hcMore: (h, v) => `높이 +${h}, 용적 +${v}`,
    fitNeed: '짐의 길이, 폭, 높이를 넣으면 들어가는 컨테이너를 알려 드려요.', fitDoor: '문으로 들어감', fitTop: '위에서 크레인으로', fitOog: '규격 초과로 실음', fitNo: '안 들어감', fitHeavy: '무게 초과',
    whyLong: '길이가 모자람', whyDoor: '문보다 큼', whyOogH: (x) => `위로 ${x} 튀어나옴`, whyOogW: (x) => `폭이 ${x} 넘침`, spare: (l) => `길이 여유 ${l}`, oogNote: '규격 초과 화물은 맨 위에만 실을 수 있고 자리가 한정돼, 선사에 미리 예약해야 합니다.',
    best: '가장 작은 맞는 컨테이너', item: '내 짐', cargoHint: '추천 종류를 누르면 위 그림이 바뀝니다.', kg: 'kg', m3: 'm³'
  } : {
    inside: 'Inside (L × W × H)', door: 'Door opening (W × H)', cap: 'Capacity', pay: 'Max payload', tare: 'Tare (empty) weight', gross: 'Max gross weight', outside: 'Outside size', iso: 'ISO code', roof: 'Roof opening (W × L)',
    deck: 'Deck length × width between end walls', wallH: 'End wall height', deckH: 'Deck thickness', feat: 'Features', use: 'Typically carries', ship: 'On a ship', none: 'No container matches. Try 40ft, high cube, reefer or 45G1.',
    cmpNone: 'No comparison', vs: 'vs', scale: 'Same scale', person: 'Person, 1.75 m', more: (a, b, x) => `${a} holds about ${x} more.`, loadLink: 'Count how many boxes or pallets fit with the load calculator', typical: 'Example values published by a carrier. Boxes differ a little by manufacturer, so confirm with your carrier when you book.',
    tiles: ['Most room in a box', 'Heaviest load', 'A high cube adds to a standard 40\''], hcMore: (h, v) => `+${h} height, +${v}`,
    fitNeed: 'Enter the length, width and height of your item to see which containers take it.', fitDoor: 'Fits through the door', fitTop: 'By crane from above', fitOog: 'As out-of-gauge cargo', fitNo: 'Does not fit', fitHeavy: 'Too heavy',
    whyLong: 'too long', whyDoor: 'larger than the door', whyOogH: (x) => `sticks out of the top by ${x}`, whyOogW: (x) => `${x} wider than the container`, spare: (l) => `${l} of length to spare`, oogNote: 'Out-of-gauge cargo can only travel on top of a stack, space is limited and it must be booked with the carrier in advance.',
    best: 'Smallest container that fits', item: 'My item', cargoHint: 'Tap a suggested type to see it in the drawing above.', kg: 'kg', m3: 'm³'
  };

  // ---- units ----
  let us = false; // feet, inches and pounds
  const fi = (mm) => { const inch = Math.floor(mm / 25.4 + 1e-6); return `${Math.floor(inch / 12)}' ${inch % 12}"`; };
  const fiH = (mm) => { const h = Math.round(mm / 25.4 * 2), inch = Math.floor(h / 2); return `${Math.floor(inch / 12)}' ${inch % 12}${h % 2 ? '½' : ''}"`; };
  const m2 = (mm) => f(Math.round(mm / 10) / 100, 2); // 2,395 mm -> 2.40, without binary rounding surprises
  const len = (mm) => (us ? fi(mm) : m2(mm) + ' m');
  const dims = (a) => (us ? a.map(fi).join(' × ') : a.map(m2).join(' × ') + ' m');
  const wt = (kg) => (us ? f(Math.round(kg * 2.20462 / 10) * 10) + ' lb' : f(kg) + ' kg');
  const vol = (m3) => (us ? f(Math.round(m3 * 35.3147)) + ' cu ft' : f(m3, 1) + ' m³');
  const col = (t) => GROUPS[t.g][2];

  // ---- drawing: side view, k pixels per metre ----
  function side(t, k, x, base) {
    const L = t.ext[0] * k, H = t.ext[2] * k, y = base - H, c = col(t), dark = 'rgba(0,0,0,.28)', light = 'rgba(255,255,255,.22)';
    let h = '';
    const cast = (cx, cy) => `<rect x="${(cx - 1.6).toFixed(1)}" y="${(cy - 1.6).toFixed(1)}" width="3.2" height="3.2" fill="#22303f"/>`;
    if (t.g === 'flat') {
      const d = t.deckH / 1000 * k, w = Math.max(0.2 * k, 3);
      h += `<rect x="${x}" y="${(base - d).toFixed(1)}" width="${L.toFixed(1)}" height="${d.toFixed(1)}" fill="${c}"/>`
        + `<rect x="${x}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${H.toFixed(1)}" fill="${c}"/><rect x="${(x + L - w).toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${H.toFixed(1)}" fill="${c}"/>`
        + `<path d="M${x + w} ${y + 2}L${x + w + H * 0.28} ${base - d}M${x + L - w} ${y + 2}L${x + L - w - H * 0.28} ${base - d}" stroke="${c}" stroke-width="1.4" fill="none"/>`;
    } else {
      const open = t.g === 'top' && t.iso.endsWith('U1'), hard = t.g === 'top' && !open, top = hard ? y + Math.max(0.08 * k, 2) : y;
      h += `<rect x="${x}" y="${top.toFixed(1)}" width="${L.toFixed(1)}" height="${(base - top).toFixed(1)}" fill="${c}"/>`;
      for (let m = 0.35; m < t.ext[0] - 0.3; m += 0.3) h += `<path d="M${(x + m * k).toFixed(1)} ${(top + 3).toFixed(1)}V${(base - 3).toFixed(1)}" stroke="${light}" stroke-width="1"/>`;
      h += `<path d="M${x} ${(base - 1.2).toFixed(1)}H${(x + L).toFixed(1)}" stroke="${dark}" stroke-width="2.4"/>`;
      // doors at the right-hand end
      h += `<path d="M${(x + L - 0.07 * k).toFixed(1)} ${(top + 2).toFixed(1)}V${(base - 2).toFixed(1)}M${(x + L - 0.2 * k).toFixed(1)} ${(top + 2).toFixed(1)}V${(base - 2).toFixed(1)}" stroke="${dark}" stroke-width="1.2"/>`;
      if (t.g === 'reefer') { const u = 0.42 * k; h += `<rect x="${x}" y="${y.toFixed(1)}" width="${u.toFixed(1)}" height="${H.toFixed(1)}" fill="#e8eef4" stroke="${c}" stroke-width="1"/><circle cx="${(x + u / 2).toFixed(1)}" cy="${(y + H * 0.3).toFixed(1)}" r="${(u * 0.3).toFixed(1)}" fill="none" stroke="${c}" stroke-width="1.2"/><path d="M${(x + u * 0.2).toFixed(1)} ${(y + H * 0.62).toFixed(1)}H${(x + u * 0.8).toFixed(1)}M${(x + u * 0.2).toFixed(1)} ${(y + H * 0.74).toFixed(1)}H${(x + u * 0.8).toFixed(1)}" stroke="${c}" stroke-width="1.2"/>`; }
      if (open) { let d = `M${x} ${(y + 1).toFixed(1)}`; const n = Math.max(4, Math.round(t.ext[0] / 0.9)); for (let i = 1; i <= n; i++) d += `Q${(x + (i - 0.5) * L / n).toFixed(1)} ${(y - 0.11 * k).toFixed(1)} ${(x + i * L / n).toFixed(1)} ${(y + 1).toFixed(1)}`; h += `<path d="${d}" fill="#fff" stroke="${c}" stroke-width="1.6" stroke-dasharray="5 3"/>`; }
      else h += `<path d="M${x} ${(top + 1.2).toFixed(1)}H${(x + L).toFixed(1)}" stroke="${dark}" stroke-width="2.4"/>`;
      if (hard) h += `<rect x="${(x + 0.12 * k).toFixed(1)}" y="${(y - Math.max(0.16 * k, 4)).toFixed(1)}" width="${(L - 0.24 * k).toFixed(1)}" height="${Math.max(0.09 * k, 2.4).toFixed(1)}" fill="${c}"/><path d="M${(x + L * 0.5).toFixed(1)} ${(y - Math.max(0.16 * k, 4) - 2).toFixed(1)}v-${Math.max(0.22 * k, 6).toFixed(1)}m-3 3l3 -3l3 3" stroke="#5a6a80" stroke-width="1.4" fill="none"/>`;
    }
    h += cast(x + 1.6, y + 1.6) + cast(x + L - 1.6, y + 1.6) + cast(x + 1.6, base - 1.6) + cast(x + L - 1.6, base - 1.6);
    return h;
  }
  function person(k, x, base) {
    const s = 1.75 * k / 100; // drawn in a 40 x 100 box
    return `<g transform="translate(${x.toFixed(1)} ${(base - 100 * s).toFixed(1)}) scale(${s.toFixed(4)})" fill="#5a6a80"><circle cx="20" cy="9" r="9"/><path d="M8 22h24l3 36h-6l-1 42h-7l-1-34l-1 34h-7l-1-42H5z"/></g>`;
  }
  const head = (t, k) => (t.g !== 'top' ? 0 : t.iso.endsWith('U1') ? 0.2 * k : Math.max(0.62 * k, 14)); // room above for the tarpaulin or the lifted roof
  const ground = (x, y, w) => `<path d="M${x} ${y}H${x + w}" stroke="#c5d0dc" stroke-width="2" stroke-linecap="round"/>`;
  const width = (el) => Math.max(280, Math.min(900, Math.round((el && el.clientWidth) || 640)));
  const sub = (t) => (t.g === 'flat' ? `${len(t.ins[0])} × ${len(t.ins[1])}` : dims(t.ins));
  function duo(a, b) {
    const W = width($('csOut')), pad = 6, list = b ? [a, b] : [a], maxL = Math.max(12.192, ...list.map((t) => t.ext[0])), k = (W - pad * 2 - 34) / (maxL + 0.9);
    let y = 14, h = '';
    list.forEach((t, i) => {
      y += t.ext[2] * k + head(t, k);
      h += ground(pad, y + 1, W - pad * 2) + side(t, k, pad, y) + person(k, pad + t.ext[0] * k + 0.35 * k, y);
      h += `<text x="${pad}" y="${y + 18}" font-size="13" fill="#5a6a80">${esc(t.n)} · ${esc(sub(t))}${i === list.length - 1 ? ' · ' + T.person : ''}</text>`;
      y += 34;
    });
    return `<svg viewBox="0 0 ${W} ${y - 6}" role="img" aria-label="${esc(list.map((t) => t.n).join(' ' + T.vs + ' '))}" class="cs-duo">${h}</svg>`;
  }
  function lineup(sel) {
    const W = width($('csScale')), pad = 8, k = (W - pad * 2) / 14.2;
    let y = 4, h = '';
    TYPES.forEach((t) => {
      const hh = t.ext[2] * k + head(t, k), top = y; y += 24 + hh;
      h += `<g class="cs-row${t.id === sel ? ' on' : ''}" data-id="${t.id}" tabindex="0" role="button" aria-label="${esc(t.n)}">`
        + `<rect x="0" y="${top}" width="${W}" height="${hh + 34}" rx="8" fill="none" pointer-events="all" class="cs-hit"/>`
        + `<text x="${pad}" y="${top + 16}" font-size="14" font-weight="700" fill="#152238">${esc(t.n)}</text>`
        + `<text x="${W - pad}" y="${top + 16}" font-size="12.5" fill="#5a6a80" text-anchor="end">${t.cbm ? esc(vol(t.cbm)) : esc(wt(t.pay))}</text>`
        + ground(pad, y + 1, W - pad * 2) + side(t, k, pad, y) + '</g>';
      y += 14;
    });
    return `<svg viewBox="0 0 ${W} ${y}" class="cs-lineup" role="group" aria-label="${T.scale}">${h}</svg>`;
  }

  // ---- state ----
  let cur = '40hc', cmp = '';
  const fit = { l: '', w: '', h: '', k: '', up: false };
  { const p = new URLSearchParams(location.hash.slice(1));
    if (BY[p.get('t')]) cur = p.get('t'); if (BY[p.get('c')] && p.get('c') !== cur) cmp = p.get('c');
    us = p.has('u') ? p.get('u') === 'ft' : (!ko && /^en-US/i.test(navigator.language || ''));
    ['l', 'w', 'h', 'k'].forEach((x) => { const v = parseFloat(p.get('f' + x)); if (v > 0) fit[x] = String(v); }); fit.up = p.get('fu') === '1'; }
  function save() {
    const p = new URLSearchParams(); p.set('t', cur); if (cmp) p.set('c', cmp); p.set('u', us ? 'ft' : 'm');
    ['l', 'w', 'h', 'k'].forEach((x) => { if (fit[x]) p.set('f' + x, fit[x]); }); if (fit.up) p.set('fu', '1');
    history.replaceState(null, '', '#' + p.toString());
  }

  // ---- render the chosen type ----
  const stat = (v, l) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`;
  function specRows(t) {
    const r = [];
    if (t.g === 'flat') r.push([T.deck, `${len(t.ins[0])} × ${len(t.ins[1])}`], [T.wallH, len(t.ins[2])], [T.deckH, len(t.deckH)]);
    else { r.push([T.inside, dims(t.ins)], [T.door, dims(t.door)]); if (t.roof) r.push([T.roof, dims(t.roof)]); r.push([T.cap, vol(t.cbm)]); }
    r.push([T.pay, wt(t.pay)], [T.tare, wt(t.tare)], [T.gross, wt(t.gross)], [T.outside, us ? t.ext.map((m) => fiH(m * 1000)).join(' × ') : dims(t.ext.map((m) => Math.round(m * 1000)))], [T.iso, t.iso]);
    return r;
  }
  function render() {
    const t = BY[cur], c = cmp && BY[cmp];
    $('csName').innerHTML = `<span class="nt-dot" style="background:${col(t)}"></span>${esc(t.n)}` + (c ? ` <span class="hint">${T.vs}</span> <span class="nt-dot" style="background:${col(c)}"></span>${esc(c.n)}` : '');
    let h = duo(t, c);
    if (c) {
      const A = specRows(t), B = specRows(c), keys = [...new Set([...A, ...B].map((r) => r[0]))], get = (rows, k) => { const r = rows.find((x) => x[0] === k); return r ? esc(r[1]) : '–'; };
      if (t.cbm && c.cbm && t.cbm !== c.cbm) { const a = t.cbm > c.cbm ? t : c, b = a === t ? c : t; h += `<p class="cs-say">${T.more(esc(a.n), esc(b.n), esc(us ? f(Math.round((a.cbm - b.cbm) * 35.3147)) + ' cu ft' : f(a.cbm - b.cbm, 1) + ' m³'))}</p>`; }
      h += `<div class="tablewrap"><table class="cs-tab"><thead><tr><th></th><th>${esc(t.n)}</th><th>${esc(c.n)}</th></tr></thead><tbody>`
        + keys.map((k) => `<tr><th>${k}</th><td>${get(A, k)}</td><td>${get(B, k)}</td></tr>`).join('')
        + `<tr><th>${T.use}</th><td>${esc(t.use[ko ? 1 : 0])}</td><td>${esc(c.use[ko ? 1 : 0])}</td></tr><tr><th>${T.ship}</th><td>${esc(t.ship[ko ? 1 : 0])}</td><td>${esc(c.ship[ko ? 1 : 0])}</td></tr></tbody></table></div>`;
    } else {
      const R = specRows(t), main = t.g === 'flat' ? [R[0], R[1], R[3], R[5]] : [R[0], R[1], R.find((r) => r[0] === T.cap), R.find((r) => r[0] === T.pay)], rest = R.filter((r) => !main.includes(r));
      h += `<div class="grid cs-stats">` + main.map((r) => stat(esc(r[1]), r[0])).join('') + '</div>'
        + `<p class="cs-rest">` + rest.map((r) => `<span>${r[0]} <b>${esc(r[1])}</b></span>`).join('') + '</p>'
        + `<dl class="cs-dl"><dt>${T.feat}</dt><dd>${esc(t.feat[ko ? 1 : 0])}</dd><dt>${T.use}</dt><dd>${esc(t.use[ko ? 1 : 0])}</dd><dt>${T.ship}</dt><dd>${esc(t.ship[ko ? 1 : 0])}</dd></dl>`;
    }
    h += `<p class="hint">${T.typical}</p><p class="cs-links"><a href="../container-load/${t.load ? '#c=' + t.load + '&u=' + (us ? 'in' : 'cm') + '&m=1' : ''}">${T.loadLink}</a></p>`;
    $('csOut').innerHTML = h;
    $('csScale').innerHTML = lineup(cur);
    document.querySelectorAll('#csPick button').forEach((b) => b.classList.toggle('on', b.dataset.id === cur));
    { const row = $('csPick'), on = row.querySelector('button.on'); if (on && row.scrollWidth > row.clientWidth) row.scrollLeft = on.offsetLeft - row.offsetLeft - (row.clientWidth - on.offsetWidth) / 2; }
    $('csCmp').value = cmp;
    $('csUnit').querySelectorAll('button').forEach((b) => b.classList.toggle('on', (b.dataset.u === 'ft') === us));
    document.querySelectorAll('.cs-ulen').forEach((e) => { e.textContent = us ? 'in' : 'cm'; }); document.querySelectorAll('.cs-uwt').forEach((e) => { e.textContent = us ? 'lb' : 'kg'; });
    tiles(); fitCheck(); save();
  }
  function pick(id) { if (!BY[id]) return; cur = id; if (cmp === id) cmp = ''; render(); }
  function toResult() { const o = $('csName'); if (o && o.getBoundingClientRect && (o.getBoundingClientRect().top < 0 || o.getBoundingClientRect().top > innerHeight * 0.6)) o.scrollIntoView({ behavior: 'smooth', block: 'start' }); }

  // ---- will it fit? one item, with the door, the roof opening and the payload ----
  // Returns {s: 'door'|'top'|'oog'|'no'|'heavy', why, spare(mm)} for a type and an item in mm / kg.
  function fits(t, d, kg, upright) {
    if (kg && kg > t.pay) return { s: 'heavy' };
    const o = upright ? [[d[0], d[1], d[2]], [d[1], d[0], d[2]]] : [[d[0], d[1], d[2]], [d[1], d[0], d[2]], [d[0], d[2], d[1]], [d[2], d[0], d[1]], [d[1], d[2], d[0]], [d[2], d[1], d[0]]];
    let best = null; const rank = { door: 3, top: 2, oog: 1, no: 0 }, take = (r) => { if (!best || rank[r.s] > rank[best.s] || (r.s === best.s && (r.s === 'oog' ? r.over < best.over : (r.spare || 0) > (best.spare || 0)))) best = r; };
    o.forEach(([a, b, c]) => { // a along the length, b across, c up
      const lying = a >= b && (upright || c <= a); // out-of-gauge only makes sense with the long side along the container
      if (t.g === 'flat') {
        if (a > t.ins[0]) return take({ s: 'no', why: T.whyLong });
        if (b <= t.deckW && c <= t.ins[2]) return take({ s: 'top', spare: t.ins[0] - a });
        if (!lying) return take({ s: 'no', why: T.whyLong });
        return take({ s: 'oog', why: b > t.deckW ? T.whyOogW(len(b - t.deckW)) : T.whyOogH(len(c - t.ins[2])), over: Math.max(b - t.deckW, 0) + Math.max(c - t.ins[2], 0), spare: t.ins[0] - a });
      }
      if (a > t.ins[0]) return take({ s: 'no', why: T.whyLong });
      if (b <= Math.min(t.door[0], t.ins[1]) && c <= Math.min(t.door[1], t.ins[2])) return take({ s: 'door', spare: t.ins[0] - a });
      if (t.roof && a <= t.roof[1] && b <= t.roof[0]) {
        if (c <= t.ins[2]) return take({ s: 'top', spare: t.roof[1] - a });
        if (lying) return take({ s: 'oog', why: T.whyOogH(len(c - t.ins[2])), over: c - t.ins[2], spare: t.roof[1] - a });
      }
      take({ s: 'no', why: T.whyDoor });
    });
    return best;
  }
  function fitCheck() {
    const box = $('csFitOut'); if (!box) return;
    const k = us ? 25.4 : 10, d = ['l', 'w', 'h'].map((x) => parseFloat(fit[x]) * k), kg = parseFloat(fit.k) * (us ? 0.453592 : 1) || 0;
    if (!d.every((x) => x > 0)) { box.innerHTML = `<p class="hint">${T.fitNeed}</p>`; return; }
    const lab = { door: T.fitDoor, top: T.fitTop, oog: T.fitOog, no: T.fitNo, heavy: T.fitHeavy }, mark = { door: '✓', top: '✓', oog: '△', no: '✕', heavy: '✕' };
    const res = TYPES.map((t) => ({ t, r: fits(t, d, kg, fit.up) }));
    const best = res.filter((x) => x.r.s === 'door' && x.t.g === 'dry').sort((a, b) => a.t.cbm - b.t.cbm)[0] || res.find((x) => x.r.s === 'door') || res.find((x) => x.r.s === 'top');
    let h = '';
    if (best) { const t = best.t, q = [encodeURIComponent(T.item), fit.l, fit.w, fit.h, fit.k || (us ? 100 : 50), 1, 1, fit.up ? 1 : 0].join(',');
      h += `<p class="cs-best"><b>${T.best}:</b> <button type="button" class="linklike" data-id="${t.id}">${esc(t.n)}</button>` + (t.load ? ` · <a href="../container-load/#c=${t.load}&u=${us ? 'in' : 'cm'}&m=1&i=${q}">${T.loadLink}</a>` : '') + '</p>'; }
    h += '<ul class="cs-fit">' + res.map(({ t, r }) => `<li class="s-${r.s}"><span class="m" aria-hidden="true">${mark[r.s]}</span><button type="button" class="linklike" data-id="${t.id}">${esc(t.n)}</button><span class="w">${lab[r.s]}${r.why ? ' · ' + r.why : r.spare !== undefined ? ' · ' + T.spare(len(r.spare)) : ''}</span></li>`).join('') + '</ul>';
    if (res.some((x) => x.r.s === 'oog')) h += `<p class="hint">△ ${T.oogNote}</p>`;
    box.innerHTML = h;
  }

  // ---- controls ----
  $('csPick').innerHTML = '<div class="chips">' + TYPES.map((t) => `<button type="button" data-id="${t.id}" style="--c:${col(t)}">${esc(t.n)}</button>`).join('') + '</div>';
  $('csPick').addEventListener('click', (e) => { const b = e.target.closest('button[data-id]'); if (b) pick(b.dataset.id); });
  $('csCmp').innerHTML = `<option value="">${T.cmpNone}</option>` + TYPES.map((t) => `<option value="${t.id}">${esc(t.n)}</option>`).join('');
  $('csCmp').addEventListener('change', (e) => { cmp = e.target.value === cur ? '' : e.target.value; render(); });
  $('csUnit').addEventListener('click', (e) => { const b = e.target.closest('button[data-u]'); if (!b) return; const was = us; us = b.dataset.u === 'ft'; if (was !== us) { const kl = us ? 1 / 2.54 : 2.54, kw = us ? 2.20462 : 0.453592; ['l', 'w', 'h'].forEach((x) => { if (fit[x]) { fit[x] = String(+(parseFloat(fit[x]) * kl).toFixed(1)); $('csF' + x).value = fit[x]; } }); if (fit.k) { fit.k = String(Math.round(parseFloat(fit.k) * kw)); $('csFk').value = fit.k; } } render(); });
  ['l', 'w', 'h', 'k'].forEach((x) => { const el = $('csF' + x); el.value = fit[x]; el.addEventListener('input', () => { const v = parseFloat(el.value); fit[x] = v > 0 ? String(v) : ''; fitCheck(); save(); }); });
  $('csFu').checked = fit.up; $('csFu').addEventListener('change', (e) => { fit.up = e.target.checked; fitCheck(); save(); });
  const jump = (e) => { const b = e.target.closest('[data-id]'); if (b && BY[b.dataset.id]) { pick(b.dataset.id); toResult(); } };
  $('csFitOut').addEventListener('click', jump);
  $('csScale').addEventListener('click', jump);
  $('csScale').addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); jump(e); } });
  // what are you shipping?
  $('csCargo').innerHTML = '<div class="chips">' + CARGO.map((c, i) => `<button type="button" data-c="${i}">${esc(ko ? c.ko : c.en)}</button>`).join('') + '</div><div id="csCargoOut"></div>';
  $('csCargo').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-c]'); if (b) { const c = CARGO[+b.dataset.c];
      $('csCargo').querySelectorAll('button[data-c]').forEach((x) => x.classList.toggle('on', x === b));
      $('csCargoOut').innerHTML = `<p class="cs-why">${esc(c.why[ko ? 1 : 0])}</p><p class="cs-sugg">` + c.ids.map((id) => `<button type="button" class="linklike" data-id="${id}"><i class="nt-dot" style="background:${col(BY[id])}"></i>${esc(BY[id].n)}</button>`).join('') + `</p><p class="hint">${T.cargoHint}</p>`; return; }
    jump(e);
  });

  // ---- search: names in English and Korean, ISO codes, trade nicknames, Korean initial consonants ----
  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const cho = (s) => [...s].map((ch) => { const c = ch.charCodeAt(0) - 0xac00; return c >= 0 && c <= 11171 ? CHO[Math.floor(c / 588)] : ch; }).join('');
  const norm = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').toLowerCase().replace(/['’`]/g, '').replace(/[^a-z0-9\u3131-\u314e\uac00-\ud7a3]+/g, ' ').trim();
  const IDX = TYPES.map((t) => { const keys = [t.en, t.ko, t.iso, ...t.alias.split(' ')].map(norm); return { id: t.id, label: t.n, sub: t.iso + ' · ' + (t.cbm ? f(t.cbm, 1) + ' m³' : f(t.pay) + ' kg'), keys, cho: keys.map((k) => cho(k).replace(/ /g, '')), all: norm(t.en + ' ' + t.ko + ' ' + t.iso + ' ' + t.alias) }; });
  function find(q) {
    const n = norm(q), nc = n.replace(/ /g, ''); if (!n) return [];
    const onlyCho = /^[\u3131-\u314e]+$/.test(nc), words = n.split(' ');
    return IDX.map((x) => {
      let s = 0;
      x.keys.forEach((k, i) => {
        if (onlyCho) { const c = x.cho[i]; if (c.startsWith(nc)) s = Math.max(s, 60); else if (c.includes(nc)) s = Math.max(s, 40); return; }
        const name = i < 3 ? 6 : 0;
        if (k === n) s = Math.max(s, 100 + name); else if (k.startsWith(n)) s = Math.max(s, 80 + name); else if (k.split(' ').some((w) => w.startsWith(n))) s = Math.max(s, 70 + name); else if (k.includes(n)) s = Math.max(s, 50 + name);
      });
      if (!s && !onlyCho && words.length > 1 && words.every((w) => x.all.split(' ').some((a) => a.startsWith(w)))) s = 65; // "40 reefer", "20 open"
      return { x, s };
    }).filter((r) => r.s > 0).sort((a, b) => b.s - a.s).slice(0, 7).map((r) => r.x);
  }
  const q = $('csQ'), sg = $('csSugg'); let hits = [], act = -1;
  function drawSugg() {
    sg.innerHTML = hits.length ? hits.map((x, i) => `<button type="button" role="option" id="csS${i}" data-i="${i}" class="${i === act ? 'on' : ''}" aria-selected="${i === act}"><i class="nt-dot" style="background:${col(BY[x.id])}"></i>${esc(x.label)} <span class="hint">${esc(x.sub)}</span></button>`).join('')
      : `<div class="hint nt-none">${T.none}</div>`;
    sg.hidden = !q.value.trim(); q.setAttribute('aria-expanded', String(!sg.hidden));
    if (act >= 0) q.setAttribute('aria-activedescendant', 'csS' + act); else q.removeAttribute('aria-activedescendant');
  }
  function choose(x) { if (!x) return; q.value = ''; sg.hidden = true; q.setAttribute('aria-expanded', 'false'); pick(x.id); toResult(); }
  q.addEventListener('input', () => { hits = find(q.value); act = hits.length ? 0 : -1; drawSugg(); });
  q.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { if (!hits.length) return; e.preventDefault(); act = (act + (e.key === 'ArrowDown' ? 1 : hits.length - 1)) % hits.length; drawSugg(); }
    else if (e.key === 'Enter') { e.preventDefault(); choose(hits[Math.max(act, 0)]); }
    else if (e.key === 'Escape') { sg.hidden = true; q.setAttribute('aria-expanded', 'false'); }
  });
  sg.addEventListener('click', (e) => { const b = e.target.closest('button[data-i]'); if (b) choose(hits[+b.dataset.i]); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.nt-find')) { sg.hidden = true; q.setAttribute('aria-expanded', 'false'); } });

  // ---- summary tiles ----
  function tiles() {
    const room = TYPES.filter((t) => t.cbm).sort((a, b) => b.cbm - a.cbm)[0], heavy = TYPES.slice().sort((a, b) => b.pay - a.pay)[0], a = BY['40hc'], b = BY['40gp'];
    $('csTiles').innerHTML = stat(`${esc(room.n)} · ${esc(vol(room.cbm))}`, T.tiles[0]) + stat(`${esc(heavy.n)} · ${esc(wt(heavy.pay))}`, T.tiles[1])
      + stat(esc(T.hcMore(us ? '1 ft' : '30 cm', us ? f(Math.round((a.cbm - b.cbm) * 35.3147)) + ' cu ft' : f(a.cbm - b.cbm, 1) + ' m³')), T.tiles[2]);
  }

  NT.share($('share'));
  { let rt, w0 = width($('csScale')); window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { const w = width($('csScale')); if (w !== w0) { w0 = w; render(); } }, 200); }); }
  window.addEventListener('hashchange', () => { const p = new URLSearchParams(location.hash.slice(1)); if (BY[p.get('t')] && (p.get('t') !== cur || (p.get('c') || '') !== cmp)) { cur = p.get('t'); cmp = BY[p.get('c')] && p.get('c') !== cur ? p.get('c') : ''; render(); } });
  render();
  window.__containerSizes = { TYPES, find, fits }; // for tests
})();
