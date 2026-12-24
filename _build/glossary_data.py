"""Shipping glossary data for /glossary/ and /ko/glossary/ (build.py imports this).
T(id, category, English term, Korean term, search aliases, English definition, Korean definition,
  tool=calculator path, f=formula, rel=related ids (comma separated), conv=inline mini converter key)."""

CATS = [
    ("charter", "Chartering and trade", "용선·무역"),
    ("cargo", "Containers and cargo", "컨테이너·화물"),
    ("design", "Ship design and stability", "선박 설계·복원성"),
    ("reg", "Rules and emissions", "규제·배출"),
    ("port", "Ports and operations", "항만·운영"),
    ("nav", "Navigation and weather", "항해·기상"),
    ("engine", "Engines, propellers and fuel", "기관·프로펠러·연료"),
    ("boat", "Boats", "보트"),
]

G = []


def T(id, cat, en, ko, aka, den, dko, tool="", f="", rel="", conv=""):
    G.append(dict(id=id, cat=cat, en=en, ko=ko, aka=aka, den=den, dko=dko, tool=tool, f=f, rel=[r for r in rel.split(",") if r], conv=conv))


# ---------------- chartering and trade ----------------
T("charter-party", "charter", "Charter party", "용선 계약서(C/P)", "cp c/p gencon nype",
  "The contract between a shipowner and a charterer that sets the ship, the cargo or period, freight or hire, laytime and other terms. GENCON is a common voyage form and NYPE a common time charter form.",
  "선주와 용선자 사이의 계약서로 배, 화물이나 기간, 운임이나 용선료, 정박 기간 같은 조건을 정해요. 항해용선은 GENCON, 정기용선은 NYPE 양식을 많이 써요.",
  rel="voyage-charter,time-charter,fixture")
T("voyage-charter", "charter", "Voyage charter", "항해용선", "vc",
  "The owner carries a cargo between named ports for freight per tonne or a lump sum and pays the voyage costs such as fuel, port dues and canal tolls. Delays in port are settled through laytime and demurrage.",
  "선주가 정해진 항구 사이에 화물을 실어 나르고 톤당 또는 총액 운임을 받는 계약이에요. 연료, 항비, 운하 통행료는 선주가 내고, 항구에서의 지연은 정박 기간과 체선료로 정산해요.",
  tool="tce-calculator/", rel="time-charter,freight,laytime,tce")
T("time-charter", "charter", "Time charter", "정기용선", "tc trip charter",
  "The charterer hires the ship with its crew for a period or a single trip and pays hire per day plus fuel and port costs. The owner keeps paying crew, insurance and maintenance.",
  "용선자가 선원이 탄 배를 일정 기간이나 한 항차 동안 빌리고, 하루 용선료와 연료비, 항비를 내는 계약이에요. 선원비, 보험, 정비는 선주가 계속 부담해요.",
  tool="tce-calculator/", rel="hire,off-hire,tce")
T("bareboat", "charter", "Bareboat charter", "나용선", "bbc demise charter",
  "The charterer takes the ship without crew and runs it as if it were the owner, often for many years. It is common in ship finance and leasing.",
  "선원 없이 배만 빌려 용선자가 사실상 선주처럼 운항하는 계약이에요. 보통 여러 해 단위이고 선박 금융과 리스에 많이 쓰여요.",
  rel="time-charter,owner")
T("coa", "charter", "Contract of affreightment (COA)", "장기 운송 계약(COA)", "coa",
  "An agreement to carry a set quantity of cargo over a period in several shipments. The owner chooses which ship performs each one.",
  "일정 기간 동안 정해진 물량을 여러 번에 나눠 운송하기로 한 계약이에요. 각 항차에 어떤 배를 쓸지는 선주가 정해요.",
  rel="voyage-charter")
T("tce", "charter", "Time charter equivalent (TCE)", "정기용선 환산 일당(TCE)", "tce daily earnings",
  "Voyage earnings converted to a daily rate, so a voyage charter can be compared with time charter hire.",
  "항해용선 수익을 하루 단위로 바꾼 값이에요. 정기용선료와 비교할 때 써요.",
  tool="tce-calculator/", f="TCE = (freight − commissions − bunkers − port and canal costs) ÷ voyage days", rel="freight,hire,voyage-costs")
T("voyage-costs", "charter", "Voyage costs", "항차 비용", "voyage expenses",
  "Costs that depend on the voyage: bunkers, port and canal dues, pilotage, towage, commissions and carbon allowances. Running costs such as crew wages are not included.",
  "항차에 따라 생기는 비용이에요. 연료, 항비와 운하 통행료, 도선·예선료, 수수료, 탄소 배출권이 들어가고 선원비 같은 운항 고정비는 빠져요.",
  tool="tce-calculator/", rel="tce,opex,port-dues")
T("opex", "charter", "Operating expenses (OPEX)", "선박 운항비(OPEX)", "running costs daily running cost",
  "The daily cost of keeping a ship in service whether or not it trades: crew, insurance, stores, repairs and management.",
  "배가 일을 하든 안 하든 유지하는 데 드는 하루 비용이에요. 선원비, 보험, 선용품, 수리, 관리비가 들어가요.",
  rel="voyage-costs")
T("hire", "charter", "Hire", "용선료", "charter hire daily hire",
  "The daily or monthly amount a time charterer pays the owner, usually paid 15 days in advance.",
  "정기용선자가 선주에게 내는 하루 또는 월 단위 금액이에요. 보통 15일치씩 선불로 내요.",
  tool="tce-calculator/", rel="time-charter,off-hire")
T("off-hire", "charter", "Off-hire", "휴항(오프하이어)", "offhire",
  "Time when a time-chartered ship cannot work as agreed, for example because of a breakdown, missing crew or dry docking. Hire stops for that time.",
  "정기용선 중인 배가 고장, 선원 부족, 입거 등으로 계약대로 일하지 못하는 시간이에요. 그동안은 용선료가 멈춰요.",
  rel="hire")
T("freight", "charter", "Freight", "운임", "freight rate",
  "The price paid for carrying cargo, per tonne, per container or as a lump sum.",
  "화물을 운송한 대가로, 톤당·컨테이너당 또는 총액으로 받아요.",
  tool="tce-calculator/", rel="dead-freight,worldscale,baf")
T("dead-freight", "charter", "Dead freight", "공적 운임(데드 프레이트)", "deadfreight",
  "Freight the charterer still owes for space it booked but did not fill with cargo.",
  "용선자가 약속한 만큼 화물을 싣지 못했을 때, 비어 있는 공간에 대해 내는 운임이에요.",
  rel="freight")
T("worldscale", "charter", "Worldscale", "월드스케일(WS)", "ws flat rate",
  "The tanker freight index. Each route has a flat rate in USD per tonne (WS 100), and deals are quoted as a percentage of it, such as WS 55.",
  "유조선 운임 지표예요. 항로마다 톤당 기준 운임(WS 100)이 있고, 실제 거래는 WS 55처럼 그 비율로 정해요.",
  tool="tce-calculator/", rel="freight,tanker-sizes")
T("laytime", "charter", "Laytime", "정박 기간(레이타임)", "lay time",
  "The time the charterer may use for loading and discharging without paying extra, set in hours, days or tonnes per day. Time beyond it is demurrage; time saved can earn despatch.",
  "용선자가 추가 비용 없이 싣고 내릴 수 있는 시간이에요. 시간, 일수 또는 하루 하역량으로 정해요. 넘기면 체선료, 덜 쓰면 조출료가 생겨요.",
  tool="laytime-calculator/", f="Laytime allowed = cargo quantity ÷ rate per day", rel="demurrage,despatch,nor,shinc")
T("laycan", "charter", "Laycan", "선적 가능 기간(레이캔)", "laydays cancelling",
  "The window in which the ship must arrive and give notice of readiness. If it arrives after the last day, the charterer may cancel the charter.",
  "배가 도착해 하역 준비 통지를 해야 하는 기간이에요. 마지막 날을 넘겨 도착하면 용선자가 계약을 취소할 수 있어요.",
  rel="nor,laytime")
T("demurrage", "charter", "Demurrage", "체선료", "dem",
  "Money the charterer pays the owner for each day the ship is kept beyond laytime, at the daily rate in the charter party.",
  "정박 기간을 넘겨 배를 붙잡아 둔 날마다 용선자가 선주에게 내는 돈이에요. 하루 요율은 용선 계약서에 정해요.",
  tool="laytime-calculator/", f="Demurrage = (time used − laytime allowed) × daily rate", rel="laytime,despatch,once-on-dem")
T("despatch", "charter", "Despatch", "조출료", "dispatch",
  "Money the owner pays the charterer for laytime saved, usually half the demurrage rate.",
  "정박 기간을 덜 썼을 때 선주가 용선자에게 주는 돈이에요. 보통 체선료의 절반이에요.",
  tool="laytime-calculator/", rel="demurrage,laytime")
T("shinc", "charter", "SHINC", "SHINC(일·공휴일 포함)", "sundays holidays included",
  "\"Sundays and holidays included\": laytime keeps running on weekends and public holidays.",
  "\"일요일·공휴일 포함\"이라는 뜻이에요. 주말과 공휴일에도 정박 기간이 계속 흘러요.",
  tool="laytime-calculator/", rel="shex,satpm,laytime")
T("shex", "charter", "SHEX", "SHEX(일·공휴일 제외)", "sundays holidays excepted shex uu eiu",
  "\"Sundays and holidays excepted\": weekend and holiday time does not count as laytime. SHEX UU counts it if work is done; SHEX EIU leaves it out even if work is done.",
  "\"일요일·공휴일 제외\"라는 뜻으로 주말과 공휴일은 정박 기간에서 빼요. SHEX UU는 실제로 작업하면 넣고, SHEX EIU는 작업해도 넣지 않아요.",
  tool="laytime-calculator/", rel="shinc,satpm,fhex,port-holiday")
T("satpm", "charter", "SATPM", "SATPM(토요일 오후 제외)", "saturday afternoon",
  "Under SHEX terms, laytime stops at noon on Saturday (or the day before a holiday) and restarts at 08:00 on Monday.",
  "SHEX 조건에서 토요일(또는 공휴일 전날) 정오에 정박 기간이 멈추고 월요일 08:00에 다시 시작해요.",
  tool="laytime-calculator/", rel="shex")
T("fhex", "charter", "FHEX", "FHEX(금요일·공휴일 제외)", "friday holidays excepted",
  "\"Fridays and holidays excepted\", used where Friday is the weekly rest day, as in much of the Middle East.",
  "\"금요일·공휴일 제외\"라는 뜻이에요. 금요일이 주휴일인 중동 여러 나라에서 써요.",
  tool="laytime-calculator/", rel="shex")
T("wwd", "charter", "Weather working day (WWD)", "기상 작업일(WWD)", "wwd",
  "A day on which the weather allows cargo work. Rain or storm time that stops loading does not count as laytime.",
  "날씨가 하역을 허락하는 날이에요. 비나 폭풍으로 작업을 못 한 시간은 정박 기간에서 빠져요.",
  tool="laytime-calculator/", rel="laytime")
T("nor", "charter", "Notice of readiness (NOR)", "하역 준비 완료 통지(NOR)", "nor",
  "The master's notice that the ship has arrived and is ready to load or discharge. Once it is accepted, laytime starts, usually after a turn time.",
  "배가 도착해 하역 준비가 끝났다는 선장의 통지예요. 받아들여지면 보통 턴 타임이 지난 뒤 정박 기간이 시작돼요.",
  tool="laytime-calculator/", rel="turn-time,arrived-ship,laycan")
T("turn-time", "charter", "Turn time", "턴 타임", "free time after nor",
  "A free period, often 6 or 12 hours, after notice of readiness before laytime starts counting.",
  "하역 준비 통지 뒤 정박 기간이 시작되기 전까지 주는 무료 시간이에요. 보통 6시간이나 12시간이에요.",
  tool="laytime-calculator/", rel="nor")
T("arrived-ship", "charter", "Arrived ship", "도착선", "berth charter port charter wibon",
  "The point at which a ship counts as arrived and may give notice: at the berth under a berth charter, or inside the port under a port charter. WIBON (\"whether in berth or not\") lets notice be given while waiting.",
  "하역 준비 통지를 할 수 있는 \"도착\" 시점이에요. 선석 용선은 선석에, 항구 용선은 항구 안에 들어와야 해요. WIBON(\"선석 여부 불문\") 조건이면 대기 중에도 통지할 수 있어요.",
  tool="laytime-calculator/", rel="nor,berth")
T("once-on-dem", "charter", "Once on demurrage, always on demurrage", "한번 체선이면 계속 체선", "once on demurrage",
  "Once laytime has run out, exceptions such as weekends or rain no longer stop the clock, unless the charter party says otherwise.",
  "정박 기간이 끝난 뒤에는 주말이나 비 같은 제외 사유가 있어도 시간이 멈추지 않는다는 원칙이에요. 계약서에 달리 정하면 그에 따라요.",
  tool="laytime-calculator/", rel="demurrage")
T("reversible", "charter", "Reversible laytime", "통산 정박 기간", "reversible",
  "Loading and discharging laytime are added into one allowance, so time saved at one port can be used at the other.",
  "선적항과 양하항의 정박 기간을 하나로 합치는 조건이에요. 한쪽에서 아낀 시간을 다른 쪽에서 쓸 수 있어요.",
  tool="laytime-calculator/", rel="laytime")
T("sof", "charter", "Statement of facts (SOF)", "하역 사실 기록서(SOF)", "sof",
  "The port agent's timed record of events such as arrival, notice of readiness, berthing, cargo work and stoppages. Laytime is calculated from it.",
  "도착, 하역 준비 통지, 접안, 하역, 작업 중단 같은 일을 시각과 함께 적은 대리점의 기록이에요. 정박 기간 계산의 근거가 돼요.",
  tool="laytime-calculator/", rel="laytime,agent")
T("fixture", "charter", "Fixture", "성약(픽스처)", "fixed recap",
  "A concluded charter deal. The recap is the summary of agreed terms sent once the ship is fixed.",
  "용선 계약이 성립된 것을 말해요. 성약 뒤 합의한 조건을 정리해 보내는 것을 \"리캡\"이라고 해요.",
  rel="charter-party,broker")
T("broker", "charter", "Shipbroker", "해운 중개인(브로커)", "broker brokerage address commission",
  "The intermediary who negotiates a charter between owner and charterer, paid a brokerage commission (often 1.25%). An address commission (often 3.75%) is returned to the charterer.",
  "선주와 용선자 사이에서 계약을 중개하는 사람이에요. 중개 수수료(보통 1.25%)를 받고, 용선자에게 돌려주는 어드레스 커미션(보통 3.75%)도 있어요.",
  tool="tce-calculator/", rel="fixture")
T("owner", "charter", "Shipowner and operator", "선주와 운항사", "operator disponent owner",
  "The registered owner holds title to the ship. The operator, or disponent owner, runs it commercially, for example after chartering it in.",
  "등록 선주는 배의 소유권을 가진 쪽이고, 운항사(용선 선주)는 배를 빌려 와 상업적으로 운영하는 쪽이에요.",
  rel="charter-party,bareboat")
T("bl", "charter", "Bill of lading (B/L)", "선하증권(B/L)", "bl bol",
  "The document a carrier issues for cargo received on board. It is a receipt, evidence of the contract of carriage and, if negotiable, a document of title that must be presented to collect the cargo.",
  "운송인이 화물을 실었다는 증거로 발행하는 서류예요. 화물 수령증이자 운송 계약의 증거이고, 유통 가능한 B/L은 화물을 찾을 때 내야 하는 권리 증권이에요.",
  tool="container-tracking/", rel="sea-waybill,loi,shipper")
T("sea-waybill", "charter", "Sea waybill", "해상 화물 운송장", "swb express release",
  "A non-negotiable transport document. The named consignee can take the cargo without presenting an original, which avoids delays.",
  "유통되지 않는 운송 서류예요. 지정된 수하인은 원본 없이 화물을 찾을 수 있어 지연이 줄어요.",
  tool="container-tracking/", rel="bl")
T("loi", "charter", "Letter of indemnity (LOI)", "보상장(LOI)", "loi",
  "A promise to cover the owner's losses when, at the charterer's request, it delivers cargo without the original bill of lading or takes a similar risk.",
  "용선자 요청으로 원본 선하증권 없이 화물을 인도하는 등 위험을 질 때 선주의 손해를 보상하겠다는 약속서예요.",
  rel="bl")
T("incoterms", "charter", "Incoterms", "인코텀스", "fob cif cfr dap exw ddp",
  "International Chamber of Commerce rules (latest 2020) on who pays for transport and insurance and where risk passes. Under FOB risk passes once goods are on board at the loading port; under CIF the seller also pays freight and insurance to the destination port.",
  "운송비와 보험료를 누가 내고 위험이 어디서 넘어가는지 정한 국제상업회의소 규칙(최신 2020)이에요. FOB는 선적항에서 배에 실을 때 위험이 넘어가고, CIF는 판매자가 도착항까지 운임과 보험료를 내요.",
  rel="bl,shipper")
T("shipper", "charter", "Shipper and consignee", "송하인과 수하인", "consignee notify party",
  "The shipper sends the goods and the consignee receives them. The notify party is told when the cargo arrives.",
  "송하인은 화물을 보내는 쪽, 수하인은 받는 쪽이에요. 착하 통지처는 화물 도착을 통보받는 곳이에요.",
  tool="container-tracking/", rel="bl")
T("baf", "charter", "Bunker adjustment factor (BAF)", "유류 할증료(BAF)", "baf bunker surcharge lss",
  "A surcharge on container freight that follows fuel prices. The low sulphur surcharge (LSS) covers the extra cost of compliant fuel.",
  "연료 가격에 따라 컨테이너 운임에 붙는 할증료예요. 저유황 할증료(LSS)는 규제에 맞는 연료의 추가 비용을 반영해요.",
  rel="freight,vlsfo")
T("thc", "charter", "Terminal handling charge (THC)", "터미널 화물 처리비(THC)", "thc",
  "The fee for handling a container at the terminal, such as lifting it and moving it in the yard. It is charged at both ends of the trip.",
  "터미널에서 컨테이너를 싣고 내리고 야드에서 옮기는 비용이에요. 출발지와 도착지 양쪽에서 받아요.",
  rel="cy,freight")

# ---------------- containers and cargo ----------------
T("teu", "cargo", "TEU", "TEU(20피트 컨테이너 단위)", "twenty foot equivalent unit",
  "Twenty-foot equivalent unit: one 20 ft container. Container ship size and port throughput are counted in TEU, and a 40 ft box is 2 TEU.",
  "20피트 컨테이너 1개를 뜻하는 단위예요. 컨테이너선 크기와 항만 물동량을 TEU로 세고, 40피트 컨테이너는 2 TEU예요.",
  tool="container-load/", rel="feu,high-cube,ulcv", conv="teu")
T("feu", "cargo", "FEU", "FEU(40피트 컨테이너 단위)", "forty foot equivalent unit",
  "Forty-foot equivalent unit: one 40 ft container, equal to 2 TEU. Long-haul container freight is mostly quoted per FEU.",
  "40피트 컨테이너 1개로 2 TEU와 같아요. 원양 컨테이너 운임은 대부분 FEU 기준이에요.",
  tool="container-load/", rel="teu")
T("high-cube", "cargo", "High cube container", "하이큐브 컨테이너", "hc hq 40hc",
  "A container 9 ft 6 in tall instead of 8 ft 6 in, giving about 76 m³ inside a 40 ft box instead of 67 m³.",
  "높이가 8피트 6인치가 아니라 9피트 6인치인 컨테이너예요. 40피트 기준 내부 용적이 약 67m³에서 76m³로 늘어요.",
  tool="container-load/", rel="teu,cbm")
T("reefer", "cargo", "Reefer container", "냉동 컨테이너(리퍼)", "reefer refrigerated",
  "A refrigerated container with its own cooling unit, plugged into ship or terminal power, for food, medicines and other temperature-sensitive cargo.",
  "자체 냉각기가 달린 냉장·냉동 컨테이너예요. 배나 터미널 전원에 연결해 식품, 의약품처럼 온도에 민감한 화물을 날라요.",
  tool="container-load/", rel="teu,aux-engine")
T("special-containers", "cargo", "Open top, flat rack and tank containers", "오픈탑·플랫랙·탱크 컨테이너", "open top flat rack iso tank",
  "Special boxes: open top for tall cargo lifted in from above, flat rack (no sides or roof) for machinery and oversized cargo, and ISO tanks for liquids.",
  "특수 컨테이너예요. 오픈탑은 위에서 싣는 높은 화물, 벽과 지붕이 없는 플랫랙은 기계와 초과 규격 화물, ISO 탱크는 액체용이에요.",
  tool="container-load/", rel="teu,breakbulk")
T("cbm", "cargo", "CBM (cubic metre)", "CBM(세제곱미터)", "cubic metre m3 volume",
  "The volume unit used for LCL pricing and for how full a container is: length × width × height in metres.",
  "LCL 운임과 컨테이너 적재율에 쓰는 부피 단위예요. 길이 × 너비 × 높이(미터)로 구해요.",
  tool="container-load/", f="CBM = length × width × height (m)", rel="fcl-lcl,stowage-factor,revenue-ton", conv="cbm")
T("stowage-factor", "cargo", "Stowage factor", "적부율", "sf",
  "The space one tonne of cargo takes up in the hold, in m³/t or ft³/t. It is low for ore (about 0.4 m³/t) and high for light cargo such as cotton.",
  "화물 1톤이 선창에서 차지하는 공간(m³/t 또는 ft³/t)이에요. 철광석은 약 0.4m³/t로 작고, 면화처럼 가벼운 화물은 커요.",
  tool="container-load/", rel="cbm,bulk")
T("revenue-ton", "cargo", "Weight or measure (W/M)", "운임 톤(W/M)", "revenue ton freight ton w/m chargeable",
  "LCL and breakbulk freight is charged on whichever is greater: the weight in tonnes or the volume in m³, counting 1 t as 1 m³.",
  "LCL과 일반 화물 운임은 무게(톤)와 부피(m³) 중 큰 쪽으로 받아요. 1톤을 1m³로 봐요.",
  tool="container-load/", f="Revenue tons = max(weight in t, volume in m³)", rel="fcl-lcl,cbm")
T("fcl-lcl", "cargo", "FCL and LCL", "FCL과 LCL", "full container load less than container load consolidation",
  "FCL: one shipper fills the whole container. LCL: several shippers share a container, which is packed and unpacked at a container freight station.",
  "FCL은 한 화주가 컨테이너를 통째로 쓰는 것, LCL은 여러 화주가 나눠 쓰는 것이에요. LCL 화물은 CFS에서 모으고 풀어요.",
  tool="container-load/", rel="cbm,cfs")
T("cy", "cargo", "Container yard (CY)", "컨테이너 야드(CY)", "cy",
  "The terminal area where containers are stacked before loading or after discharge. The CY cut-off is the last time to deliver an export box.",
  "선적 전이나 양하 후 컨테이너를 쌓아 두는 터미널 구역이에요. \"CY 마감\"은 수출 컨테이너 반입 마감 시각이에요.",
  tool="container-tracking/", rel="cut-off,cfs,thc")
T("cfs", "cargo", "Container freight station (CFS)", "컨테이너 화물 조작장(CFS)", "cfs",
  "A warehouse where LCL cargo is packed into, or unpacked from, shared containers.",
  "LCL 화물을 컨테이너에 넣거나 빼는 창고예요.",
  tool="container-load/", rel="fcl-lcl")
T("vgm", "cargo", "Verified gross mass (VGM)", "검증 총중량(VGM)", "vgm solas",
  "Under SOLAS the shipper must declare the weighed total mass of a packed container before it is loaded. Boxes without a VGM are not loaded.",
  "SOLAS에 따라 화주가 화물을 넣은 컨테이너의 실제 총중량을 선적 전에 신고해야 해요. VGM이 없으면 선적되지 않아요.",
  tool="container-load/", rel="tare,payload,solas")
T("tare", "cargo", "Tare weight", "자체 중량(태어)", "tare",
  "The weight of the empty container, about 2.2 t for a 20 ft and 3.7 to 3.9 t for a 40 ft box. It is painted on the door.",
  "빈 컨테이너의 무게예요. 20피트는 약 2.2톤, 40피트는 3.7~3.9톤이고 문에 적혀 있어요.",
  tool="container-load/", rel="payload,vgm")
T("payload", "cargo", "Payload", "최대 적재 중량", "max payload",
  "The cargo weight a container may carry: its maximum gross mass (often 30.48 t) minus tare. Road weight limits can be lower.",
  "컨테이너에 실을 수 있는 화물 무게예요. 최대 총중량(보통 30.48톤)에서 자체 중량을 뺀 값이고, 도로 규정이 더 낮을 수 있어요.",
  tool="container-load/", f="Payload = maximum gross mass − tare", rel="tare,vgm")
T("iso6346", "cargo", "Container number (ISO 6346)", "컨테이너 번호(ISO 6346)", "bic code check digit owner code",
  "Four letters (an owner code ending in U), six digits and a check digit, for example MSCU 123456 7. The check digit catches most typing errors.",
  "영문 4자(소유자 코드, 끝 글자는 U), 숫자 6자리, 검사 숫자 1자리로 이뤄져요. 예: MSCU 123456 7. 검사 숫자로 대부분의 오타를 잡아요.",
  tool="container-tracking/", rel="scac")
T("scac", "cargo", "SCAC code", "SCAC 코드", "carrier code",
  "A four-letter code that identifies a carrier, used on bills of lading and booking numbers, such as MAEU, MSCU or HDMU.",
  "운송사를 나타내는 영문 4자 코드예요. 선하증권과 부킹 번호에 쓰여요(예: MAEU, MSCU, HDMU).",
  tool="container-tracking/", rel="iso6346,bl")
T("dnd", "cargo", "Demurrage and detention (containers)", "컨테이너 체화료·지체료", "detention dnd container demurrage",
  "Container charges once the free days end: demurrage while the box waits in the terminal, detention while the customer keeps it outside.",
  "무료 기간이 끝난 뒤 붙는 컨테이너 요금이에요. 터미널에 머무는 동안은 디머리지(체화료), 밖에서 돌려주지 않는 동안은 디텐션(지체료)이에요.",
  tool="container-tracking/", rel="free-time")
T("free-time", "cargo", "Free time", "무료 장치 기간(프리 타임)", "free days",
  "Days a container may stay at the terminal or with the customer before demurrage or detention charges start.",
  "디머리지나 디텐션이 붙기 전까지 컨테이너를 터미널이나 화주가 둘 수 있는 날수예요.",
  tool="container-tracking/", rel="dnd")
T("lashing", "cargo", "Lashing", "고박(래싱)", "twist lock lashing bar",
  "Securing cargo against ship motion. Containers are locked with twist locks and lashing bars; breakbulk is held with chains and wires.",
  "배의 흔들림에 화물이 움직이지 않게 묶는 것이에요. 컨테이너는 트위스트락과 래싱 바로, 일반 화물은 체인과 와이어로 고정해요.",
  rel="dunnage")
T("dunnage", "cargo", "Dunnage", "덤니지(깔개)", "dunnage airbag",
  "Timber, airbags or mats placed under and between cargo to spread weight, stop it shifting and protect it from damage.",
  "화물 밑과 사이에 넣는 목재, 에어백, 매트예요. 하중을 나누고 화물이 움직이거나 상하는 것을 막아요.",
  rel="lashing")
T("breakbulk", "cargo", "Breakbulk cargo", "일반 화물(브레이크벌크)", "general cargo project cargo",
  "Cargo loaded piece by piece rather than in containers or loose in bulk, such as steel, machinery and bagged goods. Very large single items are project cargo.",
  "컨테이너나 산적이 아니라 하나씩 싣는 화물이에요. 철강, 기계, 포대 화물 등이고 아주 큰 화물은 프로젝트 화물이라고 해요.",
  rel="bulk,special-containers")
T("bulk", "cargo", "Dry bulk and liquid bulk", "건화물과 액체 화물", "dry bulk liquid bulk",
  "Unpacked cargo loaded straight into holds or tanks: ore, coal and grain are dry bulk; crude oil, products, chemicals and gas are liquid bulk.",
  "포장 없이 선창이나 탱크에 바로 싣는 화물이에요. 철광석, 석탄, 곡물은 건화물, 원유, 석유제품, 화학제품, 가스는 액체 화물이에요.",
  tool="draft-survey-calculator/", rel="draft-survey,bulker-sizes,tanker-sizes")
T("draft-survey", "cargo", "Draft survey", "드래프트 서베이", "draught survey",
  "Weighing bulk cargo by reading the ship's draughts before and after loading and correcting for trim, water density, ballast and fuel.",
  "선적 전후 흘수를 읽고 트림, 해수 밀도, 밸러스트, 연료를 보정해 산적 화물의 무게를 재는 방법이에요.",
  tool="draft-survey-calculator/", f="Cargo = displacement after − displacement before − change in ballast, fuel and fresh water", rel="displacement,draft,tpc")
T("roro", "cargo", "Ro-Ro and lane metres", "로로선과 차선 미터", "ro-ro lane metre lm pctc ceu car carrier",
  "Roll-on/roll-off ships carry cars, trucks and trailers that drive on board. Capacity is counted in lane metres; car carriers are sized in car equivalent units (CEU).",
  "차량, 트럭, 트레일러가 직접 타고 내리는 배예요. 적재량은 차선 미터(lm)로, 자동차 운반선은 CEU로 세요.",
  tool="swept-path/", rel="swept-path")

# ---------------- ship design and stability ----------------
T("loa", "design", "Length overall (LOA)", "전장(LOA)", "loa length",
  "The extreme length from the foremost to the aftmost point of the hull. Berths, locks and canals limit ships by LOA.",
  "선체 맨 앞에서 맨 뒤까지의 최대 길이예요. 선석, 갑문, 운하는 LOA로 배를 제한해요.",
  tool="ship-size-comparison/", rel="lbp,beam")
T("lbp", "design", "Length between perpendiculars (LBP)", "수선간장(LBP)", "lpp lbp",
  "The length from the forward perpendicular (where the design waterline meets the bow) to the aft perpendicular (usually the rudder stock). Hull form coefficients use it.",
  "선수 수선(설계 수선과 선수가 만나는 곳)에서 선미 수선(보통 타두재)까지의 길이예요. 선형 계수 계산에 써요.",
  tool="hull-coefficients/", rel="loa,block-coefficient")
T("beam", "design", "Beam (breadth)", "선폭", "breadth moulded b",
  "The width of the hull; moulded breadth is measured to the inside of the shell plating. Whether a ship fits the Panama Canal often comes down to beam.",
  "선체의 폭이에요. 형폭은 외판 안쪽까지 재요. 파나마 운하 통과 여부는 선폭에서 갈리는 경우가 많아요.",
  tool="ship-size-comparison/", rel="loa,depth,canal")
T("depth", "design", "Moulded depth", "형심", "depth d",
  "The vertical distance from the keel to the uppermost continuous deck at the side, measured at mid-length.",
  "선체 중앙에서 용골부터 최상층 연속 갑판까지의 높이예요.",
  tool="hull-coefficients/", rel="freeboard,draft")
T("draft", "design", "Draught (draft)", "흘수", "draft draught t",
  "How deep the hull sits in the water, read on the draught marks forward, midships and aft. It decides which ports and channels a ship can use.",
  "선체가 물에 잠긴 깊이예요. 선수, 중앙, 선미의 흘수표로 읽고, 들어갈 수 있는 항구와 수로를 정해요.",
  tool="ukc-squat-calculator/", rel="ukc,trim,freeboard")
T("freeboard", "design", "Freeboard", "건현", "freeboard",
  "The height from the waterline to the freeboard deck. The Load Line Convention sets a minimum so the ship keeps reserve buoyancy.",
  "수선에서 건현 갑판까지의 높이예요. 예비 부력을 지키도록 만재흘수선 협약이 최소값을 정해요.",
  rel="load-line,draft")
T("air-draft", "design", "Air draft", "에어 드래프트", "air draught",
  "The height from the waterline to the highest point of the ship. It limits passage under bridges and power lines.",
  "수선에서 배의 가장 높은 곳까지의 높이예요. 다리나 전선 아래를 지날 수 있는지 정해요.",
  rel="draft")
T("displacement", "design", "Displacement", "배수량", "displacement",
  "The mass of water the hull pushes aside, equal to the ship's total mass: lightship plus deadweight.",
  "선체가 밀어낸 물의 질량으로, 배 전체 질량(경하 중량 + 재화 중량)과 같아요.",
  tool="hull-coefficients/", f="Δ = ρ × ∇,  with ∇ = Cb × L × B × T", rel="lightship,dwt,block-coefficient")
T("lightship", "design", "Lightship weight", "경하 중량", "lightweight ldt",
  "The weight of the empty ship with machinery and permanent equipment but no cargo, fuel, water, stores or crew. Scrap prices are quoted per light displacement tonne (LDT).",
  "화물, 연료, 물, 선용품, 선원 없이 기관과 고정 설비만 갖춘 빈 배의 무게예요. 해체 선가는 LDT당으로 매겨요.",
  rel="displacement,dwt,ihm")
T("dwt", "design", "Deadweight (DWT)", "재화 중량(DWT)", "deadweight tonnage",
  "The weight a ship can carry at its summer load line: cargo, fuel, water, stores and crew. Bulk carriers and tankers are sized by DWT.",
  "하기 만재흘수선까지 실을 수 있는 무게예요. 화물, 연료, 물, 선용품, 선원이 들어가고 벌크선과 유조선 크기는 DWT로 말해요.",
  tool="ship-size-comparison/", f="DWT = displacement − lightship", rel="displacement,gt,bulker-sizes")
T("gt", "design", "Gross tonnage (GT)", "총톤수(GT)", "gross tonnage grt",
  "A measure of the ship's enclosed volume, not its weight, under the 1969 Tonnage Convention. Port dues, crewing rules and regulations such as the EU ETS (5,000 GT and above) use it.",
  "1969 톤수 협약에 따른 배 내부 용적의 크기로, 무게가 아니에요. 항비, 승무 정원, EU ETS(5,000GT 이상) 같은 규제 기준에 쓰여요.",
  tool="ship-size-comparison/", rel="nt,dwt,eu-ets")
T("nt", "design", "Net tonnage (NT)", "순톤수(NT)", "net tonnage nrt",
  "The volume of the cargo and passenger spaces, derived from gross tonnage. Some port and canal dues are based on it.",
  "화물과 여객 공간의 용적으로 총톤수에서 구해요. 일부 항비와 운하 통행료의 기준이에요.",
  rel="gt")
T("block-coefficient", "design", "Block coefficient (Cb)", "방형 계수(Cb)", "cb",
  "How full the underwater hull is compared with a box of the same length, beam and draught: about 0.55 for fast ships and 0.85 for tankers.",
  "같은 길이, 폭, 흘수의 상자에 비해 수면 아래 선체가 얼마나 꽉 찼는지 나타내요. 고속선은 약 0.55, 유조선은 약 0.85예요.",
  tool="hull-coefficients/", f="Cb = ∇ ÷ (L × B × T)", rel="prismatic,midship-coefficient,displacement")
T("prismatic", "design", "Prismatic coefficient (Cp)", "주형 계수(Cp)", "cp",
  "How the underwater volume is spread along the length, compared with a prism of the midship section. It guides resistance at speed.",
  "수면 아래 부피가 길이 방향으로 어떻게 퍼져 있는지를 중앙 단면 기둥과 비교한 값이에요. 속력에 따른 저항을 판단할 때 써요.",
  tool="hull-coefficients/", f="Cp = Cb ÷ Cm", rel="block-coefficient,midship-coefficient")
T("midship-coefficient", "design", "Midship section coefficient (Cm)", "중앙 횡단면 계수(Cm)", "cm",
  "The midship section area below the waterline divided by beam × draught; 0.98 to 0.99 for most cargo ships.",
  "중앙 단면의 수면 아래 면적을 폭 × 흘수로 나눈 값이에요. 대부분 화물선은 0.98~0.99예요.",
  tool="hull-coefficients/", f="Cm = Am ÷ (B × T)", rel="prismatic")
T("waterplane-coefficient", "design", "Waterplane coefficient (Cwp)", "수선면 계수(Cwp)", "cwp cw",
  "The waterplane area divided by length × beam. It affects stability and tonnes per centimetre.",
  "수선면 면적을 길이 × 폭으로 나눈 값이에요. 복원성과 TPC에 영향을 줘요.",
  tool="hull-coefficients/", f="Cwp = Awp ÷ (L × B)", rel="tpc")
T("tpc", "design", "Tonnes per centimetre immersion (TPC)", "매 cm 배수 톤수(TPC)", "tpc tpi",
  "How many tonnes it takes to sink the ship 1 cm deeper. It turns a change in draught into a cargo weight.",
  "배를 1cm 더 가라앉히는 데 드는 톤수예요. 흘수 변화를 화물 무게로 바꿀 때 써요.",
  tool="draft-survey-calculator/", f="TPC = Awp × ρ ÷ 100", rel="mctc,draft-survey")
T("mctc", "design", "Moment to change trim 1 cm (MCTC)", "매 cm 트림 모멘트(MCTC)", "mct1cm",
  "The moment in tonne-metres needed to change trim by 1 cm. It is used to plan where to put cargo or ballast.",
  "트림을 1cm 바꾸는 데 필요한 모멘트(톤·m)예요. 화물과 밸러스트를 어디에 둘지 계획할 때 써요.",
  tool="draft-survey-calculator/", rel="trim,tpc,lcf")
T("lcf", "design", "Longitudinal centre of flotation (LCF)", "부면 중심(LCF)", "lcf",
  "The centre of the waterplane area. The ship trims about this point, so weight added right above it changes draught without changing trim.",
  "수선면의 중심이에요. 배는 이 점을 축으로 트림하므로 바로 위에 무게를 실으면 트림 없이 흘수만 바뀌어요.",
  tool="draft-survey-calculator/", rel="trim,mctc,lcb")
T("lcb", "design", "Longitudinal centre of buoyancy (LCB)", "종방향 부심 위치(LCB)", "lcb",
  "The fore-and-aft position of the centre of the underwater volume. At rest it lines up with the centre of gravity.",
  "수면 아래 부피 중심의 앞뒤 위치예요. 평형 상태에서는 무게 중심과 같은 수직선에 있어요.",
  tool="hull-coefficients/", rel="lcf")
T("gm", "design", "Metacentric height (GM)", "메타센터 높이(GM)", "gm metacentre metacenter km",
  "The distance from the centre of gravity (G) up to the metacentre (M). A positive GM means the ship rights itself; too small is unsafe, too large gives a stiff ship with violent rolling.",
  "무게 중심(G)에서 메타센터(M)까지의 높이예요. 양수면 배가 다시 일어서요. 너무 작으면 위험하고, 너무 크면 배가 딱딱해져 횡요가 거칠어요.",
  tool="seasickness/", f="GM = KB + BM − KG", rel="kg,free-surface,roll-period,gz")
T("kg", "design", "Centre of gravity height (KG)", "무게 중심 높이(KG)", "vcg kg",
  "The height of the ship's centre of gravity above the keel. Loading heavy cargo high raises KG and reduces GM.",
  "용골에서 무게 중심까지의 높이예요. 무거운 화물을 높이 실으면 KG가 올라가고 GM이 줄어요.",
  rel="gm")
T("free-surface", "design", "Free surface effect", "자유 표면 효과", "fse slack tank",
  "Liquid moving in partly filled tanks runs to the low side and acts like a rise in the centre of gravity, reducing GM.",
  "일부만 찬 탱크의 액체가 기운 쪽으로 쏠려 무게 중심이 올라간 것처럼 작용하고 GM을 줄여요.",
  rel="gm")
T("gz", "design", "Righting lever (GZ)", "복원정(GZ)", "gz curve stability curve",
  "The horizontal distance between the centre of gravity and the line of the buoyancy force when heeled. The GZ curve shows stability up to large angles.",
  "배가 기울었을 때 무게 중심과 부력 작용선 사이의 수평 거리예요. GZ 곡선은 큰 각도까지의 복원성을 보여 줘요.",
  f="GZ ≈ GM × sin θ (small angles)", rel="gm")
T("trim", "design", "Trim", "트림", "by the head by the stern",
  "The difference between the draught aft and forward; \"by the stern\" when deeper aft. A little stern trim is common for propeller immersion and steering.",
  "선미 흘수와 선수 흘수의 차이예요. 선미가 더 깊으면 \"선미 트림\"이에요. 프로펠러 잠김과 조종성을 위해 약간의 선미 트림이 흔해요.",
  tool="draft-survey-calculator/", f="Trim = Ta − Tf", rel="mctc,lcf,draft")
T("heel-list", "design", "Heel and list", "횡경사(힐과 리스트)", "heel list",
  "Heel is a temporary sideways tilt from wind, waves or turning. List is a steady tilt from uneven loading or flooding.",
  "힐은 바람, 파도, 선회로 잠깐 기우는 것, 리스트는 한쪽으로 치우친 적재나 침수로 계속 기울어 있는 것이에요.",
  rel="gm")
T("hog-sag", "design", "Hogging and sagging", "호깅과 새깅", "hogging sagging",
  "Hull bending: hogging when the middle rises (heavy ends or a wave crest amidships), sagging when it droops (heavy middle or crests at the ends).",
  "선체가 휘는 모양이에요. 가운데가 솟으면 호깅(양 끝이 무겁거나 파정이 중앙), 처지면 새깅(가운데가 무겁거나 파정이 양 끝)이에요.",
  rel="draft-survey")
T("load-line", "design", "Load line (Plimsoll mark)", "만재흘수선", "plimsoll mark summer tropical winter fresh water",
  "The mark on the hull showing how deep a ship may load in each zone and season (tropical, summer, winter, fresh water), under the 1966 Load Line Convention.",
  "해역과 계절(열대, 하기, 동기, 담수)별로 실을 수 있는 최대 흘수를 선체에 표시한 것이에요. 1966 만재흘수선 협약에 따라요.",
  tool="ukc-squat-calculator/", rel="freeboard,draft,dwt")
T("froude", "design", "Froude number (Fn)", "프루드 수(Fn)", "fn",
  "Speed scaled by hull length. For displacement ships, wave-making resistance rises steeply above about Fn 0.3.",
  "선체 길이로 나눠 본 속력이에요. 배수량형 선박은 Fn 0.3 근처를 넘으면 조파 저항이 급하게 늘어요.",
  tool="hull-coefficients/", f="Fn = V ÷ √(g × L)  (V in m/s, L in m)", rel="hull-speed,bulbous-bow", conv="froude")
T("admiralty", "design", "Admiralty coefficient", "애드미럴티 계수", "admiralty constant",
  "An empirical constant linking displacement, speed and power. From one known point it estimates power at another speed or draught.",
  "배수량, 속력, 출력을 잇는 경험 상수예요. 알고 있는 한 점에서 다른 속력이나 흘수의 출력을 추정해요.",
  tool="admiralty-coefficient/", f="Ac = Δ^(2/3) × V³ ÷ P", rel="cube-law,displacement")
T("squat", "design", "Squat", "스쿼트", "squat",
  "The extra sinkage and trim of a moving ship in shallow or narrow water, caused by faster flow under the hull. It grows with the square of speed.",
  "얕거나 좁은 수로에서 배 밑 물살이 빨라져 배가 더 가라앉고 트림하는 현상이에요. 속력의 제곱에 비례해 커져요.",
  tool="ukc-squat-calculator/", f="Squat ≈ Cb × V² ÷ 100 m in open water, ÷ 50 in a confined channel (V in knots)", rel="ukc,block-coefficient")
T("ukc", "design", "Under keel clearance (UKC)", "선저 여유 수심(UKC)", "ukc",
  "The water left between the keel and the seabed after allowing for draught, squat, tide and waves. Ports set minimum UKC rules.",
  "흘수, 스쿼트, 조석, 파도를 고려한 뒤 용골과 해저 사이에 남는 물 깊이예요. 항만마다 최소 기준이 있어요.",
  tool="ukc-squat-calculator/", f="UKC = charted depth + height of tide − draught − squat − other allowances", rel="squat,chart-datum,draft")
T("bulbous-bow", "design", "Bulbous bow", "구상 선수", "bulb",
  "A rounded bulb below the waterline at the bow that cancels part of the bow wave at design speed. It helps less at slow steaming.",
  "선수 수면 아래의 둥근 돌출부예요. 설계 속력에서 선수파를 일부 상쇄하지만 감속 운항에서는 효과가 줄어요.",
  rel="froude,slow-steaming")
T("ulcv", "design", "Container ship sizes", "컨테이너선 크기", "feeder panamax neopanamax ulcv ulcs",
  "From feeders (under 3,000 TEU) through Panamax (about 5,000) and Neopanamax (up to about 15,000) to ultra-large container ships of 24,000 TEU and more, about 400 m long.",
  "피더선(3,000TEU 미만), 파나맥스(약 5,000), 네오파나맥스(약 15,000까지), 길이 약 400m인 24,000TEU 이상 초대형선까지 있어요.",
  tool="ship-size-comparison/", rel="teu,canal")
T("bulker-sizes", "design", "Bulk carrier sizes", "벌크선 크기", "handysize supramax ultramax panamax kamsarmax capesize valemax",
  "Handysize (15,000 to 40,000 DWT), Supramax and Ultramax (50,000 to 66,000, with cranes), Panamax and Kamsarmax (65,000 to 85,000), Capesize (about 180,000) and Valemax ore carriers (400,000).",
  "핸디사이즈(1.5만~4만 DWT), 수프라맥스·울트라맥스(5만~6.6만, 크레인 장착), 파나맥스·캄사르맥스(6.5만~8.5만), 케이프사이즈(약 18만), 발레맥스 광석선(40만)이 있어요.",
  tool="ship-size-comparison/", rel="dwt,bulk")
T("tanker-sizes", "design", "Tanker sizes", "유조선 크기", "mr lr1 lr2 aframax suezmax vlcc ulcc",
  "Product tankers: MR (about 50,000 DWT), LR1 and LR2. Crude tankers: Aframax (80,000 to 120,000), Suezmax (about 150,000) and VLCC (about 300,000, carrying 2 million barrels).",
  "석유제품선은 MR(약 5만 DWT), LR1, LR2가 있고, 원유선은 아프라맥스(8만~12만), 수에즈맥스(약 15만), VLCC(약 30만, 200만 배럴)가 있어요.",
  tool="ship-size-comparison/", rel="dwt,worldscale,barrel")
T("lng-carrier", "design", "LNG carrier", "LNG 운반선", "membrane moss lngc",
  "A ship carrying liquefied natural gas at about −162 °C in membrane or spherical (Moss) tanks, typically 174,000 m³. Boil-off gas is often burnt as fuel.",
  "약 −162°C의 액화천연가스를 멤브레인형이나 구형(모스) 탱크에 싣는 배예요. 보통 174,000m³급이고 증발 가스를 연료로 써요.",
  tool="ship-size-comparison/", rel="lng")

# ---------------- rules and emissions ----------------
T("imo", "reg", "IMO", "국제해사기구(IMO)", "international maritime organization mepc",
  "The UN agency in London that sets global shipping rules such as SOLAS and MARPOL. Its Marine Environment Protection Committee (MEPC) handles emissions.",
  "런던에 있는 UN 산하 기구로 SOLAS, MARPOL 같은 국제 해운 규칙을 정해요. 배출 문제는 해양환경보호위원회(MEPC)가 다뤄요.",
  tool="regulation-timeline/", rel="marpol,solas")
T("marpol", "reg", "MARPOL", "MARPOL(해양오염방지협약)", "marpol annex vi",
  "The convention on pollution from ships: Annex I oil, II noxious liquids, IV sewage, V garbage and VI air emissions (sulphur, NOx and CO2 efficiency).",
  "선박 오염 방지 협약이에요. 부속서 I 기름, II 유해 액체, IV 오수, V 폐기물, VI 대기 배출(황, NOx, CO2 효율)을 다뤄요.",
  tool="regulation-timeline/", rel="eca,sulphur-cap,cii")
T("solas", "reg", "SOLAS", "SOLAS(해상인명안전협약)", "safety of life at sea",
  "The convention on ship safety: construction, fire protection, life-saving appliances, radio, navigation and cargo safety, including the container VGM rule.",
  "선박 안전 협약이에요. 구조, 방화, 구명 설비, 무선, 항해, 화물 안전(컨테이너 VGM 포함)을 정해요.",
  tool="regulation-timeline/", rel="vgm,ism")
T("mlc", "reg", "MLC 2006", "해사노동협약(MLC 2006)", "maritime labour convention",
  "The ILO \"seafarers' bill of rights\": employment agreements, wages, hours of work and rest, accommodation and medical care.",
  "국제노동기구의 \"선원 권리 장전\"이에요. 근로 계약, 임금, 근로·휴식 시간, 거주 설비, 의료를 정해요.",
  tool="rest-hours/", rel="rest-hours,stcw")
T("stcw", "reg", "STCW", "STCW(선원 훈련·자격 협약)", "stcw",
  "The convention on seafarer training, certification and watchkeeping. It also sets minimum hours of rest.",
  "선원 훈련, 자격 증명, 당직 기준에 관한 협약이에요. 최소 휴식 시간도 정해요.",
  tool="rest-hours/", rel="rest-hours,mlc")
T("rest-hours", "reg", "Hours of rest", "휴식 시간", "rest hours",
  "Seafarers must have at least 10 hours of rest in any 24-hour period and 77 hours in any 7 days. Rest may be split into no more than two periods, one at least 6 hours long, with no more than 14 hours between them.",
  "선원은 어느 24시간에도 10시간 이상, 어느 7일에도 77시간 이상 쉬어야 해요. 휴식은 두 번까지 나눌 수 있고, 그중 한 번은 6시간 이상, 사이 간격은 14시간 이하예요.",
  tool="rest-hours/", rel="mlc,stcw")
T("eca", "reg", "Emission Control Area (ECA)", "배출 규제 해역(ECA)", "seca neca eca",
  "Sea areas with stricter limits: fuel with at most 0.10% sulphur in every ECA, and Tier III NOx for newer ships in NOx ECAs. They cover North America, the US Caribbean, the Baltic, the North Sea and, for sulphur since May 2025, the Mediterranean; the Canadian Arctic and Norwegian Sea are due in 2027.",
  "더 엄격한 기준이 적용되는 해역이에요. 모든 ECA에서 황 0.10% 이하 연료를 써야 하고, NOx ECA에서는 신조선이 Tier III를 지켜야 해요. 북미, 미국 카리브해, 발트해, 북해, 그리고 황 기준으로 2025년 5월부터 지중해가 들어가며, 캐나다 북극과 노르웨이해는 2027년 시행 예정이에요.",
  tool="eca-route-planner/", rel="sulphur-cap,tier-iii,fuel-changeover")
T("sulphur-cap", "reg", "Global sulphur cap", "전 세계 황 함유량 상한", "imo 2020 0.5%",
  "Since 2020, fuel used outside ECAs may contain at most 0.50% sulphur (\"IMO 2020\"), unless the ship has a scrubber.",
  "2020년부터 ECA 밖에서 쓰는 연료도 황 함유량이 0.50% 이하여야 해요(\"IMO 2020\"). 스크러버가 있으면 예외예요.",
  tool="eca-fuel-planner/", rel="vlsfo,scrubber,eca")
T("scrubber", "reg", "Scrubber (EGCS)", "스크러버(배기가스 세정장치)", "egcs open loop closed loop",
  "An exhaust gas cleaning system that washes sulphur out of the exhaust, so the ship can keep burning cheaper high-sulphur fuel. Some ports ban discharging open-loop wash water.",
  "배기가스에서 황을 씻어 내 값싼 고유황유를 계속 쓸 수 있게 하는 장치예요. 일부 항구는 개방형 세정수 배출을 금지해요.",
  tool="eca-fuel-planner/", rel="hsfo,sulphur-cap")
T("tier-iii", "reg", "Tier III NOx", "Tier III NOx 기준", "tier iii nox scr egr",
  "The strictest IMO NOx limit, about 80% below Tier I. It applies in a NOx ECA to ships built from 2016 (North America) or 2021 (Baltic and North Sea), usually met with SCR or EGR.",
  "IMO의 가장 엄격한 NOx 기준으로 Tier I보다 약 80% 낮아요. NOx ECA에서 북미는 2016년, 발트해·북해는 2021년 이후 건조선에 적용되고 보통 SCR이나 EGR로 맞춰요.",
  tool="regulation-timeline/", rel="eca")
T("eedi", "reg", "EEDI", "EEDI(에너지효율설계지수)", "energy efficiency design index",
  "A design limit on CO2 per tonne-mile for new ships, tightened in phases since 2013.",
  "신조선의 톤·마일당 CO2 설계 기준이에요. 2013년부터 단계적으로 강화돼요.",
  tool="regulation-timeline/", rel="eexi,cii")
T("eexi", "reg", "EEXI", "EEXI(현존선 에너지효율지수)", "energy efficiency existing ship index",
  "The same kind of design limit, applied once to existing ships from 2023. Most ships met it by limiting engine power.",
  "EEDI와 같은 방식의 기준을 2023년부터 현존선에 한 번 적용한 것이에요. 대부분 기관 출력을 제한해 맞췄어요.",
  tool="regulation-timeline/", rel="eedi,cii,mcr")
T("cii", "reg", "Carbon Intensity Indicator (CII)", "탄소집약도지수(CII)", "cii rating",
  "An operational rating from A to E based on a year's CO2 per capacity-mile, for ships of 5,000 GT and above. The required level tightens every year, and three Ds in a row or one E need a corrective plan.",
  "1년 동안의 용량·마일당 CO2로 매기는 A~E 운항 등급이에요(5,000GT 이상). 기준이 매년 강화되고, D를 3년 연속 받거나 E를 한 번 받으면 개선 계획이 필요해요.",
  tool="cii-calculator/", f="Attained CII = CO2 (g) ÷ (capacity × distance in nm)", rel="seemp,eexi,dcs")
T("seemp", "reg", "SEEMP", "SEEMP(선박에너지효율관리계획서)", "ship energy efficiency management plan",
  "The ship's energy efficiency management plan. Part III must show how the ship will reach its required CII over three years.",
  "선박의 에너지 효율 관리 계획서예요. 3부에 3년 동안 요구 CII를 어떻게 맞출지 적어야 해요.",
  tool="cii-calculator/", rel="cii")
T("dcs", "reg", "IMO DCS and EU MRV", "IMO DCS와 EU MRV", "data collection system monitoring reporting verification",
  "Annual fuel and emissions reporting: IMO DCS for ships of 5,000 GT and above worldwide, EU MRV for voyages to, from and within the EU. The verified data feed CII and the EU ETS.",
  "연간 연료·배출량 보고 제도예요. IMO DCS는 전 세계 5,000GT 이상 선박, EU MRV는 EU를 오가거나 EU 안의 항해가 대상이에요. 검증된 자료가 CII와 EU ETS에 쓰여요.",
  tool="cii-calculator/", rel="cii,eu-ets")
T("eu-ets", "reg", "EU ETS for shipping", "해운 EU ETS", "emissions trading system carbon market",
  "The EU carbon market covers ships of 5,000 GT and above: 50% of emissions on voyages into or out of the EU and 100% within it and at EU berths. Allowances are due for 40% of 2024 and 70% of 2025 emissions, and 100% from 2026, when methane and nitrous oxide are added.",
  "EU 탄소 시장은 5,000GT 이상 선박을 대상으로 해요. EU를 드나드는 항해는 배출량의 50%, EU 안과 EU 항구 정박 중은 100%예요. 배출권 제출 비율은 2024년 40%, 2025년 70%, 2026년부터 100%이고, 이때 메탄과 아산화질소도 더해져요.",
  tool="voyage-carbon/", f="Cost = emissions in scope × phase-in share × EUA price", rel="eua,fueleu,dcs")
T("eua", "reg", "EU allowance (EUA)", "EU 배출권(EUA)", "eua carbon price",
  "One allowance covers one tonne of CO2 or CO2 equivalent. Its price is set on the carbon market and has mostly been between EUR 60 and 100 a tonne in recent years.",
  "배출권 1개로 CO2(또는 CO2 환산량) 1톤을 덮어요. 가격은 탄소 시장에서 정해지고 최근 몇 년은 대체로 톤당 60~100유로였어요.",
  tool="voyage-carbon/", rel="eu-ets")
T("fueleu", "reg", "FuelEU Maritime", "FuelEU 해운 규정", "fuel eu",
  "An EU rule from 2025 limiting the well-to-wake greenhouse gas intensity of the energy used on board: 2% below 91.16 gCO2e/MJ, then 6% from 2030, 14.5% from 2035 and 80% by 2050. A shortfall costs EUR 2,400 per tonne of VLSFO-equivalent energy.",
  "2025년부터 배에서 쓰는 에너지의 전 과정 온실가스 집약도를 제한하는 EU 규정이에요. 91.16 gCO2e/MJ보다 2% 낮게 시작해 2030년 6%, 2035년 14.5%, 2050년 80%까지 줄여요. 부족하면 VLSFO 환산 톤당 2,400유로를 내요.",
  tool="voyage-carbon/", f="Penalty (EUR) = |compliance balance| ÷ (GHG intensity × 41,000) × 2,400", rel="well-to-wake,pooling,eu-ets")
T("well-to-wake", "reg", "Well-to-wake", "전 과정 배출(Well-to-wake)", "wtw well to tank tank to wake",
  "Emissions counted over the fuel's whole life: producing and delivering it (well-to-tank) plus burning it on board (tank-to-wake).",
  "연료를 만들고 나르는 단계(well-to-tank)부터 배에서 태우는 단계(tank-to-wake)까지 전 과정의 배출량이에요.",
  tool="voyage-carbon/", rel="fueleu,methane-slip")
T("methane-slip", "reg", "Methane slip", "메탄 슬립", "methane slip",
  "Unburnt methane escaping from LNG engines. It is a strong greenhouse gas, so it weighs heavily in FuelEU and, from 2026, in the EU ETS. Low-pressure Otto engines slip more than high-pressure diesel-cycle engines.",
  "LNG 엔진에서 타지 않고 빠져나가는 메탄이에요. 강한 온실가스라 FuelEU와 2026년부터 EU ETS에서 크게 반영돼요. 저압 오토 엔진이 고압 디젤 사이클 엔진보다 많이 새요.",
  tool="voyage-carbon/", rel="lng,well-to-wake")
T("pooling", "reg", "Pooling and banking (FuelEU)", "풀링과 이월(FuelEU)", "pooling banking borrowing",
  "Ways to meet FuelEU without paying the penalty: pool ships so one ship's surplus covers another's deficit, bank a surplus for later years, or borrow a little from the next year.",
  "FuelEU 벌금 없이 맞추는 방법이에요. 여러 배를 묶어 한 배의 잉여로 다른 배의 부족분을 메우는 풀링, 잉여를 다음 해로 넘기는 이월, 다음 해에서 조금 빌려 오는 차입이 있어요.",
  tool="voyage-carbon/", rel="fueleu")
T("net-zero-framework", "reg", "IMO Net-Zero Framework", "IMO 넷제로 프레임워크", "nzf global fuel standard ghg pricing",
  "A proposed global fuel greenhouse gas intensity standard with a pricing mechanism for ships over 5,000 GT. Its adoption was postponed by a year in October 2025.",
  "5,000GT 이상 선박에 전 세계 연료 온실가스 집약도 기준과 가격 제도를 도입하려는 제안이에요. 2025년 10월 채택이 1년 미뤄졌어요.",
  tool="regulation-timeline/", rel="fueleu,cii")
T("bwm", "reg", "Ballast Water Management Convention", "선박평형수 관리 협약", "bwm d-2 ballast water treatment",
  "Ships must treat ballast water to the D-2 standard so invasive species do not spread; all ships had to comply by September 2024.",
  "외래종이 퍼지지 않도록 평형수를 D-2 기준으로 처리해야 해요. 2024년 9월까지 모든 배에 적용됐어요.",
  tool="regulation-timeline/", rel="ballast")
T("ihm", "reg", "Hong Kong Convention (ship recycling)", "홍콩 협약(선박 재활용)", "ihm inventory of hazardous materials ship recycling",
  "The convention on safe and environmentally sound ship recycling, in force since June 2025. Ships need an inventory of hazardous materials (IHM).",
  "안전하고 친환경적인 선박 재활용에 관한 협약으로 2025년 6월 발효됐어요. 배는 유해 물질 목록(IHM)을 갖춰야 해요.",
  tool="regulation-timeline/", rel="lightship")
T("ism", "reg", "ISM Code", "ISM 코드(국제안전관리규약)", "safety management system dpa",
  "Requires shipping companies to run a safety management system, with a designated person ashore and audits of the company and each ship.",
  "해운 회사가 안전 관리 체제를 운영하도록 한 규약이에요. 육상 안전 관리 책임자를 두고 회사와 각 배를 심사해요.",
  rel="solas,psc")
T("isps", "reg", "ISPS Code", "ISPS 코드(국제선박보안규약)", "security level ship security officer",
  "The security code for ships and port facilities: security plans, security officers and three security levels.",
  "선박과 항만 시설의 보안 규약이에요. 보안 계획, 보안 책임자, 3단계 보안 등급을 정해요.",
  rel="solas,war-risk")
T("psc", "reg", "Port State Control (PSC)", "항만국 통제(PSC)", "paris mou tokyo mou detention",
  "Inspections of foreign ships in a country's ports to check they meet the conventions; serious faults can lead to detention. Regional regimes include the Paris and Tokyo MOUs.",
  "자기 나라 항구에 들어온 외국 선박이 협약을 지키는지 점검하는 제도예요. 결함이 심하면 출항 정지돼요. 파리 MOU, 도쿄 MOU 같은 지역 협력체가 있어요.",
  tool="ports/", rel="flag-state,class")
T("flag-state", "reg", "Flag state", "기국", "flag of convenience open registry",
  "The country where a ship is registered, which certifies and inspects it. Panama, Liberia and the Marshall Islands are the largest open registries.",
  "배가 등록된 나라로 증서를 발급하고 검사해요. 파나마, 라이베리아, 마셜제도가 가장 큰 편의치적국이에요.",
  rel="psc,class")
T("class", "reg", "Classification society", "선급", "class lr dnv abs bv classnk kr",
  "An organisation that sets technical rules for building and maintaining ships and surveys them, such as LR, DNV, ABS, BV, ClassNK and KR. Insurers require a ship to be in class.",
  "배를 짓고 유지하는 기술 규칙을 정하고 검사하는 기관이에요(LR, DNV, ABS, BV, ClassNK, KR 등). 보험에 들려면 선급이 필요해요.",
  rel="flag-state,pi-club")
T("pi-club", "reg", "P&I club", "P&I 클럽(선주책임상호보험)", "protection and indemnity",
  "Mutual insurance for shipowners' liabilities to others: crew injury, cargo claims, pollution and wreck removal.",
  "선주가 다른 사람에게 지는 책임(선원 상해, 화물 손해, 오염, 난파물 제거)을 보장하는 상호 보험이에요.",
  rel="class")
T("polar-code", "reg", "Polar Code", "극지 코드", "polar code ice class",
  "Extra safety and environmental rules for ships in Arctic and Antarctic waters, including ice class and a ban on heavy fuel oil in the Arctic from July 2024, with waivers possible until 2029.",
  "북극·남극 해역을 다니는 배에 대한 추가 안전·환경 규칙이에요. 내빙 등급과, 2024년 7월부터 북극 중유 사용 금지(2029년까지 예외 가능)가 들어 있어요.",
  tool="regulation-timeline/", rel="hsfo")
T("war-risk", "reg", "War risk listed areas", "전쟁 위험 해역", "hra jwc listed area war risk premium piracy",
  "Areas where attacks, piracy or war call for extra security measures and insurance. The insurers' Joint War Committee lists them, for example parts of the Red Sea, the Gulf of Aden and the Gulf of Guinea, and ships pay an additional war risk premium there.",
  "공격, 해적, 전쟁 때문에 추가 보안 조치와 보험이 필요한 해역이에요. 보험업계 합동전쟁위원회(JWC)가 목록을 정하고(홍해·아덴만·기니만 일부 등), 그곳에 가는 배는 추가 전쟁 위험 보험료를 내요.",
  tool="sea-distance/", rel="isps,canal")

# ---------------- ports and operations ----------------
T("berth", "port", "Berth", "선석", "quay terminal berth window",
  "The place at a quay or jetty where a ship moors to load or discharge. A berth window is the time slot agreed with the terminal.",
  "배가 붙어서 화물을 싣고 내리는 부두 자리예요. 선석 창(berth window)은 터미널과 약속한 시간대예요.",
  tool="port-week/", rel="anchorage,arrived-ship")
T("anchorage", "port", "Anchorage", "묘박지", "anchoring roads",
  "The area where ships anchor to wait for a berth, a pilot or orders. A long queue there is a sign of congestion.",
  "선석, 도선사, 지시를 기다리며 닻을 내리는 해역이에요. 대기 줄이 길면 혼잡하다는 뜻이에요.",
  tool="ports/", rel="congestion,berth")
T("pilot", "port", "Pilotage", "도선", "pilot marine pilot",
  "A local pilot boards to guide the ship into or out of port. Pilotage is compulsory above a certain size in most ports.",
  "지역 도선사가 배에 올라 항구 입출항을 안내하는 것이에요. 대부분 항구에서 일정 크기 이상은 강제 도선이에요.",
  tool="ports/", rel="towage,port-dues")
T("towage", "port", "Towage", "예선", "tug tugboat",
  "Tugs push and pull large ships while berthing, unberthing and turning in tight water.",
  "예인선이 큰 배를 밀고 당겨 접안, 이안, 좁은 곳에서의 선회를 돕는 것이에요.",
  tool="swept-path/", rel="pilot,turning-basin,bow-thruster")
T("mooring", "port", "Mooring", "계류", "mooring lines bollard",
  "Securing a ship to the quay with lines to bollards. Tide and loading change the draught, so the crew keeps adjusting them.",
  "줄로 배를 부두 볼라드에 묶어 두는 것이에요. 조석과 하역으로 흘수가 바뀌어 선원이 계속 조정해요.",
  rel="berth,tide")
T("port-dues", "port", "Port dues", "항비", "port charges harbour dues disbursements pda",
  "Charges for using the port, usually based on gross tonnage, plus pilotage, towage, mooring and agency fees. They are paid through the agent as disbursements.",
  "항구 사용료(보통 총톤수 기준)와 도선, 예선, 계류, 대리점 비용이에요. 대리점을 통해 선지급금으로 정산해요.",
  tool="tce-calculator/", rel="gt,agent")
T("agent", "port", "Ship agent", "선박 대리점", "port agent husbandry",
  "The local company that arranges a ship's call: berth, pilot, customs, crew changes, supplies and the statement of facts.",
  "배의 입항을 준비하는 현지 회사예요. 선석, 도선, 세관, 선원 교대, 보급, 하역 사실 기록서를 맡아요.",
  tool="ports/", rel="sof,port-dues")
T("eta", "port", "ETA, ETB and ETD", "도착·접안·출항 예정 시각", "eta etb etd ata atd",
  "Estimated time of arrival, berthing and departure. The actual times are ATA, ATB and ATD.",
  "도착(ETA), 접안(ETB), 출항(ETD) 예정 시각이에요. 실제 시각은 ATA, ATB, ATD라고 해요.",
  tool="sea-distance/", rel="berth")
T("congestion", "port", "Port congestion", "항만 혼잡", "waiting time queue",
  "Ships waiting at anchor because berths, cranes, yard space or labour cannot keep up. It adds days to voyages and reduces the fleet's effective capacity.",
  "선석, 크레인, 야드, 인력이 부족해 배가 묘박지에서 기다리는 상황이에요. 항차가 길어지고 실제로 쓸 수 있는 선복이 줄어요.",
  tool="port-week/", rel="anchorage,port-holiday")
T("port-holiday", "port", "Port holidays", "항만 휴일", "public holiday port closure lunar new year",
  "Public holidays when terminals, customs or labour stop or work shorter hours; under SHEX terms they also stop laytime. Lunar New Year closes many Asian ports for several days.",
  "터미널, 세관, 인력이 쉬거나 단축 근무하는 공휴일이에요. SHEX 조건이면 정박 기간도 멈춰요. 설 연휴에는 아시아 항구 상당수가 며칠씩 쉬어요.",
  tool="port-holidays/", rel="shex,congestion")
T("free-pratique", "port", "Free pratique", "검역 허가", "quarantine pratique",
  "Permission from the health authorities for a ship to enter port and start operations. Some charters require it before notice of readiness can be given.",
  "보건 당국이 배의 입항과 작업을 허락하는 것이에요. 일부 계약은 하역 준비 통지 전에 받아 두라고 정해요.",
  tool="ports/", rel="nor")
T("stevedore", "port", "Stevedore", "하역 회사(스테비도어)", "longshore gang",
  "The company or workers who load and unload cargo. A gang is the team working one crane or hatch.",
  "화물을 싣고 내리는 회사나 인부예요. 갱(gang)은 크레인이나 창구 하나를 맡는 작업조예요.",
  tool="laytime-calculator/", rel="crane-productivity")
T("crane-productivity", "port", "Crane moves per hour", "크레인 시간당 작업량", "gmph berth productivity",
  "Container terminal speed: moves per crane per hour (often 25 to 35) and moves per ship per hour across all cranes.",
  "컨테이너 터미널의 작업 속도예요. 크레인 한 대의 시간당 이동 수(보통 25~35)와 배 한 척 전체의 시간당 이동 수로 봐요.",
  rel="stevedore,berth")
T("cut-off", "port", "Cut-off", "마감 시각", "cy cut off doc cut off si cut off vgm cut off",
  "Deadlines before a ship sails: shipping instructions (documents), VGM and the container yard cut-off for delivering export boxes.",
  "출항 전 마감 시각이에요. 서류(SI), VGM, 수출 컨테이너 반입(CY) 마감이 있어요.",
  tool="container-tracking/", rel="cy,vgm")
T("swept-path", "port", "Swept path", "회전 궤적(스웹트 패스)", "swept path turning",
  "The area a vehicle or ship sweeps while turning. It shows whether trucks fit ro-ro ramps and ships fit turning basins.",
  "차량이나 배가 회전할 때 쓸고 지나가는 면적이에요. 트럭이 로로 램프에, 배가 선회장에 들어맞는지 확인할 때 써요.",
  tool="swept-path/", rel="roro,turning-basin")
T("turning-basin", "port", "Turning basin", "선회장", "turning circle",
  "A wide area of water in port where ships turn, usually with tugs. Its diameter is commonly at least 1.5 to 2 times the ship's length.",
  "배가 보통 예인선의 도움을 받아 방향을 바꾸는 넓은 수역이에요. 지름은 흔히 배 길이의 1.5~2배 이상이에요.",
  tool="swept-path/", rel="towage,swept-path")
T("chart-datum", "port", "Chart datum (LAT)", "기본 수준면", "lat lowest astronomical tide",
  "The reference level for depths on a nautical chart, usually Lowest Astronomical Tide. The actual water depth is the charted depth plus the height of tide.",
  "해도 수심의 기준면으로 보통 최저천문조위(LAT)를 써요. 실제 수심은 해도 수심에 조고를 더한 값이에요.",
  tool="ukc-squat-calculator/", f="Water depth = charted depth + height of tide", rel="ukc,tide")
T("bunkering", "port", "Bunkering", "급유(벙커링)", "bunkers bunker",
  "Supplying fuel to a ship from a barge, truck or terminal. Singapore, Rotterdam and Fujairah are the largest hubs.",
  "바지선, 트럭, 터미널에서 배에 연료를 공급하는 것이에요. 싱가포르, 로테르담, 푸자이라가 가장 큰 거점이에요.",
  tool="eca-fuel-planner/", rel="vlsfo,sts")
T("sts", "port", "Ship-to-ship transfer (STS)", "선박 간 환적(STS)", "sts lightering",
  "Moving cargo between two ships lying alongside each other at sea or at anchor. It is common for oil and LNG, and for lightering big tankers before shallow ports.",
  "두 배를 나란히 대고 바다나 묘박지에서 화물을 옮기는 것이에요. 원유와 LNG, 얕은 항구 앞에서 대형 유조선의 짐을 덜어 내는 데(lightering) 흔해요.",
  rel="bunkering,tanker-sizes")

# ---------------- navigation and weather ----------------
T("knot", "nav", "Knot", "노트(kn)", "kn kt speed",
  "A speed of one nautical mile per hour: 1.852 km/h, or about 1.15 mph.",
  "시간당 1해리의 속력이에요. 1.852km/h, 약 1.15mph예요.",
  tool="marine-unit-converter/", rel="nautical-mile,slow-steaming", conv="kn")
T("nautical-mile", "nav", "Nautical mile", "해리(nm)", "nm nmi sea mile",
  "1,852 m, close to one minute of latitude, so distances on a chart can be measured on the latitude scale.",
  "1,852m로 위도 1분과 거의 같아서 해도의 위도 눈금으로 거리를 잴 수 있어요.",
  tool="sea-distance/", rel="knot,great-circle,cable", conv="nm")
T("cable", "nav", "Cable", "케이블(거리 단위)", "cable length",
  "One tenth of a nautical mile (185.2 m), used for short distances such as passing clearances.",
  "1/10해리(185.2m)예요. 지나가는 거리처럼 짧은 거리에 써요.",
  tool="marine-unit-converter/", rel="nautical-mile", conv="cable")
T("fathom", "nav", "Fathom", "패덤(길)", "fathom",
  "Six feet (1.8288 m), an old unit of depth still seen on some charts and in anchor chain lengths.",
  "6피트(1.8288m)예요. 일부 해도와 닻줄 길이에 아직 쓰이는 옛 수심 단위예요.",
  tool="marine-unit-converter/", rel="chart-datum", conv="fathom")
T("great-circle", "nav", "Great circle", "대권 항로", "great circle orthodrome",
  "The shortest path between two points on the globe. On a Mercator chart it looks curved, bending towards the pole.",
  "지구 위 두 점 사이의 최단 경로예요. 메르카토르 해도에서는 극 쪽으로 휜 곡선으로 보여요.",
  tool="sea-distance/", rel="rhumb-line,nautical-mile")
T("rhumb-line", "nav", "Rhumb line", "항정선", "loxodrome",
  "A track that crosses every meridian at the same angle, drawn as a straight line on a Mercator chart. It is longer than a great circle except along the equator or a meridian.",
  "모든 자오선을 같은 각도로 지나는 항로로, 메르카토르 해도에서 직선이에요. 적도나 자오선을 따라갈 때 말고는 대권보다 길어요.",
  tool="sea-distance/", rel="great-circle")
T("waypoint", "nav", "Waypoint", "변침점(웨이포인트)", "wp passage plan",
  "A point on a planned route where the course changes. A passage plan is a list of waypoints.",
  "계획 항로에서 침로가 바뀌는 점이에요. 항해 계획은 변침점의 목록이에요.",
  tool="sea-distance/", rel="great-circle,ecdis")
T("ais", "nav", "AIS", "AIS(선박자동식별장치)", "automatic identification system",
  "A radio transponder that broadcasts the ship's identity, position, course and speed. Ship tracking websites collect these signals.",
  "배의 식별 정보, 위치, 침로, 속력을 방송하는 무선 장치예요. 선박 추적 사이트가 이 신호를 모아요.",
  tool="ship-on-map/", rel="mmsi,imo-number")
T("mmsi", "nav", "MMSI", "MMSI(해상이동업무식별번호)", "maritime mobile service identity",
  "A nine-digit radio identity used by AIS and DSC. The first three digits show the flag country.",
  "AIS와 DSC에 쓰는 9자리 무선 식별 번호예요. 앞 3자리가 기국을 나타내요.",
  rel="ais,imo-number")
T("imo-number", "nav", "IMO number", "IMO 번호", "imo no",
  "A permanent seven-digit number given to a ship when it is built. Unlike its name and flag, it never changes.",
  "배가 지어질 때 받는 7자리 고유 번호예요. 이름이나 기국과 달리 바뀌지 않아요.",
  rel="mmsi,ais")
T("ecdis", "nav", "ECDIS", "ECDIS(전자해도표시시스템)", "electronic chart",
  "The approved electronic chart system that has replaced paper charts on most merchant ships.",
  "대부분의 상선에서 종이 해도를 대신하는 승인된 전자 해도 시스템이에요.",
  rel="waypoint")
T("dead-reckoning", "nav", "Dead reckoning", "추측 항법", "dr",
  "Working out position from the last fix using course, speed and time. It is still the backup when GPS fails.",
  "마지막 위치에서 침로, 속력, 시간으로 현재 위치를 계산하는 방법이에요. GPS가 고장 날 때의 대비책이에요.",
  rel="knot")
T("beaufort", "nav", "Beaufort scale", "보퍼트 풍력 계급", "beaufort force bft wind force",
  "Wind force from 0 (calm) to 12 (hurricane), judged by its effect on the sea. Force 7 is a near gale of 28 to 33 knots.",
  "바다의 모습으로 판단하는 풍력 계급으로 0(고요)부터 12(싹쓸바람)까지 있어요. 7은 28~33노트의 센바람이에요.",
  tool="beaufort-scale/", rel="sea-state,hs")
T("hs", "nav", "Significant wave height (Hs)", "유의 파고(Hs)", "hs swh wave height",
  "The average height of the highest third of the waves, close to what an observer judges by eye. The largest single waves can be about twice Hs.",
  "파도 중 높은 1/3의 평균 높이로, 눈으로 본 파고와 비슷해요. 가장 큰 파도는 Hs의 약 2배까지 될 수 있어요.",
  tool="island-ferry/", rel="swell,sea-state")
T("swell", "nav", "Swell and wind sea", "너울과 풍랑", "swell wind waves",
  "Wind sea is raised by the local wind; swell is long-period waves from distant storms. A long swell makes ships roll and pitch even in light wind.",
  "풍랑은 그 자리 바람이 만든 파도이고, 너울은 먼 폭풍에서 온 주기가 긴 파도예요. 긴 너울은 바람이 약해도 배를 크게 흔들어요.",
  tool="seasickness/", rel="hs,roll-period")
T("sea-state", "nav", "Douglas sea state", "해상 상태(더글러스)", "sea state",
  "A 0 to 9 code for sea roughness by wave height: 4 \"moderate\" is 1.25 to 2.5 m, 6 \"very rough\" is 4 to 6 m.",
  "파고에 따른 0~9 해상 상태 등급이에요. 4 \"보통\"은 1.25~2.5m, 6 \"매우 거침\"은 4~6m예요.",
  tool="island-ferry/", rel="hs,beaufort")
T("roll-period", "nav", "Roll period", "횡요 주기", "rolling period",
  "The time for one full roll to one side, across to the other and back. A short period means a stiff ship with a large GM; rolling becomes violent when the wave period matches it.",
  "한쪽으로 기울었다가 반대쪽을 거쳐 돌아오는 한 번의 횡요 시간이에요. 주기가 짧으면 GM이 큰 딱딱한 배이고, 파도 주기와 맞으면 횡요가 거세져요.",
  tool="seasickness/", f="T ≈ 0.8 × B ÷ √GM  (seconds; B and GM in m)", rel="gm,motion-sickness")
T("motion-sickness", "nav", "Motion sickness incidence", "멀미 발생률(MSI)", "seasickness msi",
  "The share of people likely to be sick after a set time at sea. Slow vertical motion at about 0.1 to 0.5 Hz, strongest near 0.2 Hz, causes most seasickness, so low cabins near the middle of the ship are easiest.",
  "일정 시간 항해한 뒤 멀미할 사람의 비율이에요. 0.1~0.5Hz(특히 0.2Hz 부근)의 느린 상하 운동이 주원인이라 배 가운데 낮은 객실이 가장 편해요.",
  tool="seasickness/", rel="roll-period,swell")
T("typhoon", "nav", "Tropical cyclone", "열대 저기압(태풍)", "typhoon hurricane cyclone",
  "A rotating storm over warm sea: a typhoon in the north-west Pacific, a hurricane in the Atlantic and north-east Pacific, and a cyclone in the Indian Ocean. Seasons peak in late summer and autumn.",
  "따뜻한 바다 위에서 도는 폭풍이에요. 북서태평양은 태풍, 대서양과 북동태평양은 허리케인, 인도양은 사이클론이라고 불러요. 늦여름과 가을에 가장 많아요.",
  tool="sea-distance/", rel="monsoon,weather-routing")
T("monsoon", "nav", "Monsoon", "몬순(계절풍)", "sw monsoon south west monsoon",
  "Seasonal winds that reverse direction. The south-west monsoon (June to September) brings rough seas to the Arabian Sea and India's west coast, and some small ports there close.",
  "계절에 따라 방향이 바뀌는 바람이에요. 남서 몬순(6~9월)에는 아라비아해와 인도 서해안의 바다가 거칠어지고 작은 항구가 문을 닫기도 해요.",
  tool="sea-distance/", rel="typhoon")
T("weather-routing", "nav", "Weather routing", "기상 항로", "ocean routing",
  "Planning a route around storms and adverse currents to save time and fuel and avoid damage, updated during the voyage.",
  "폭풍과 역조류를 피해 시간과 연료를 아끼고 손상을 막도록 항로를 짜는 것이에요. 항해 중에도 계속 고쳐요.",
  tool="sea-distance/", rel="typhoon,great-circle")
T("tide", "nav", "Tide (spring and neap)", "조석(대조와 소조)", "spring tide neap tide high water low water",
  "The twice-daily rise and fall of the sea. Spring tides near new and full moon have the largest range; neap tides at half moon have the smallest.",
  "하루 두 번 바닷물이 오르내리는 현상이에요. 그믐과 보름 무렵의 대조 때 차이가 가장 크고, 반달 무렵의 소조 때 가장 작아요.",
  tool="ukc-squat-calculator/", rel="chart-datum,ukc")
T("slow-steaming", "nav", "Slow steaming", "감속 운항", "super slow steaming",
  "Sailing well below design speed to cut fuel. Fuel per day falls roughly with the cube of speed, so a 10% cut saves about 27% per day and 19% per voyage.",
  "연료를 줄이려고 설계 속력보다 크게 낮춰 운항하는 것이에요. 하루 연료는 대략 속력의 세제곱에 비례해서, 10% 감속하면 하루 약 27%, 항차 전체로 약 19%를 아껴요.",
  tool="admiralty-coefficient/", rel="cube-law,cii")
T("canal", "nav", "Suez and Panama canals", "수에즈·파나마 운하", "suezmax panamax neopanamax canal",
  "The two shortcuts that shape ship sizes: Suezmax (loaded draught about 20 m) and Panamax or Neopanamax (lock beam limits of 32.3 m and 51.25 m). Going round the Cape of Good Hope instead adds about 3,000 to 3,500 nm between Asia and northern Europe.",
  "배 크기를 정하는 두 지름길이에요. 수에즈맥스(만재 흘수 약 20m), 파나맥스·네오파나맥스(갑문 선폭 기준 32.3m, 51.25m)가 있어요. 아시아와 북유럽 사이를 희망봉으로 돌면 약 3,000~3,500해리가 늘어요.",
  tool="sea-distance/", rel="beam,ulcv,war-risk")

# ---------------- engines, propellers and fuel ----------------
T("mcr", "engine", "MCR and NCR", "최대 연속 출력(MCR)과 상용 출력(NCR)", "mcr ncr csr smcr",
  "Maximum continuous rating is the most power an engine may deliver continuously. Normal (or contract) continuous rating, often 85 to 90% of MCR, is where it usually runs.",
  "MCR은 엔진이 계속 낼 수 있는 최대 출력, NCR(또는 CSR)은 평소 운전하는 출력으로 흔히 MCR의 85~90%예요.",
  tool="admiralty-coefficient/", rel="sfoc,eexi")
T("sfoc", "engine", "SFOC", "연료 소비율(SFOC)", "specific fuel oil consumption g/kwh",
  "Specific fuel oil consumption: grams of fuel per kWh of engine output, about 165 to 185 g/kWh for large two-stroke engines.",
  "엔진 출력 1kWh당 연료 소비량(g)이에요. 대형 2행정 엔진은 약 165~185g/kWh예요.",
  tool="eca-fuel-planner/", f="Fuel per day (t) = power (kW) × SFOC (g/kWh) × 24 ÷ 1,000,000", rel="mcr,cube-law")
T("cube-law", "engine", "Propeller (cube) law", "세제곱 법칙", "cube law speed power",
  "The power needed rises roughly with the cube of speed, and so does fuel per day; fuel per mile rises with the square.",
  "필요한 출력은 대략 속력의 세제곱에 비례하고 하루 연료도 그래요. 해리당 연료는 제곱에 비례해요.",
  tool="admiralty-coefficient/", f="P₂ = P₁ × (V₂ ÷ V₁)³", rel="slow-steaming,admiralty")
T("power-types", "engine", "Effective, shaft and brake power", "유효·축·제동 마력", "ehp shp bhp pe pd pb",
  "Effective power is what tows the hull at speed, shaft (delivered) power is what reaches the propeller, and brake power is what leaves the engine. Their ratio, the propulsive efficiency, is often 0.6 to 0.75.",
  "유효 마력은 선체를 끄는 데 드는 출력, 축(전달) 마력은 프로펠러에 닿는 출력, 제동 마력은 엔진에서 나오는 출력이에요. 그 비율인 추진 효율은 보통 0.6~0.75예요.",
  tool="admiralty-coefficient/", f="PE = R × V;  ηD = PE ÷ PD", rel="mcr,propeller-pitch")
T("propeller-pitch", "engine", "Propeller pitch", "프로펠러 피치", "pitch prop",
  "How far a propeller would move forward in one turn if it screwed through a solid. Boat propellers are named diameter × pitch, such as 14 × 19 in.",
  "프로펠러가 고체 속을 나사처럼 한 바퀴 돌 때 나아가는 거리예요. 보트 프로펠러는 지름 × 피치로 표시해요(예: 14 × 19인치).",
  tool="boat-propeller-calculator/", f="Theoretical speed = pitch × engine rpm ÷ gear ratio", rel="prop-slip,propeller-diameter")
T("prop-slip", "engine", "Propeller slip", "프로펠러 슬립", "slip apparent slip",
  "The gap between the speed the pitch would give and the speed actually made: usually 5 to 15% for ships and 10 to 20% for planing boats.",
  "피치로 계산한 이론 속력과 실제 속력의 차이예요. 배는 보통 5~15%, 활주형 보트는 10~20%예요.",
  tool="boat-propeller-calculator/", f="Slip = 1 − actual speed ÷ (pitch × shaft rpm)", rel="propeller-pitch")
T("propeller-diameter", "engine", "Propeller diameter and blade area", "프로펠러 지름과 날개 면적", "blade area ratio bar ear",
  "A larger propeller turning more slowly is usually more efficient. The blade area ratio is chosen to avoid cavitation.",
  "크고 느리게 도는 프로펠러가 보통 효율이 좋아요. 날개 면적비는 캐비테이션을 피하도록 정해요.",
  tool="boat-propeller-calculator/", rel="cavitation,propeller-pitch")
T("cavitation", "engine", "Cavitation", "캐비테이션", "ventilation",
  "Vapour bubbles forming where the pressure on the blades drops too low. They collapse violently, causing noise, vibration, erosion and loss of thrust. On boats, ventilation (sucking in air) gives similar symptoms.",
  "날개 위 압력이 너무 낮아져 증기 기포가 생기는 현상이에요. 기포가 터지면서 소음, 진동, 침식, 추력 손실을 일으켜요. 보트에서는 공기를 빨아들이는 벤틸레이션도 비슷한 증상을 보여요.",
  tool="boat-propeller-calculator/", rel="propeller-diameter")
T("lcv", "engine", "Lower calorific value (LCV)", "저위 발열량(LCV)", "lhv lower heating value",
  "The energy released by burning a fuel, not counting the heat in water vapour: about 41 MJ/kg for VLSFO, 42.7 for MGO and 49 for LNG. Fuel comparisons and FuelEU use it.",
  "수증기의 숨은 열을 빼고 연료를 태울 때 나오는 에너지예요. VLSFO 약 41MJ/kg, MGO 42.7, LNG 49이고 연료 비교와 FuelEU 계산에 써요.",
  tool="voyage-carbon/", rel="fueleu,lng")
T("vlsfo", "engine", "VLSFO", "VLSFO(초저유황유)", "very low sulphur fuel oil",
  "Very low sulphur fuel oil, with at most 0.50% sulphur; the main marine fuel since IMO 2020.",
  "황 함유량 0.50% 이하의 초저유황 연료유예요. IMO 2020 이후 주력 선박 연료예요.",
  tool="eca-fuel-planner/", rel="hsfo,mgo,sulphur-cap")
T("hsfo", "engine", "HSFO", "HSFO(고유황유)", "hfo heavy fuel oil ifo380",
  "High sulphur heavy fuel oil (up to 3.5% sulphur). It is cheaper but since 2020 may only be used with a scrubber.",
  "황 함유량이 최대 3.5%인 고유황 중유예요. 값이 싸지만 2020년부터는 스크러버가 있어야 쓸 수 있어요.",
  tool="eca-fuel-planner/", rel="scrubber,vlsfo")
T("mgo", "engine", "MGO", "MGO(선박용 경유)", "marine gas oil lsmgo mdo",
  "Marine gas oil, a distillate fuel. Low sulphur MGO (0.10%) is the usual fuel inside ECAs.",
  "증류 연료인 선박용 경유예요. 저유황 MGO(0.10%)가 ECA 안에서 흔히 쓰는 연료예요.",
  tool="eca-fuel-planner/", rel="eca,fuel-changeover")
T("fuel-changeover", "engine", "Fuel changeover", "연료 전환", "changeover",
  "Switching from VLSFO or HSFO to 0.10% fuel before entering an ECA, timed so the system is flushed by the boundary, and logged in the ship's records.",
  "ECA에 들어가기 전에 VLSFO나 HSFO에서 0.10% 연료로 바꾸는 것이에요. 경계에 닿기 전에 배관이 다 바뀌도록 시간을 맞추고 기록에 남겨요.",
  tool="eca-fuel-planner/", rel="eca,mgo")
T("lng", "engine", "LNG as fuel", "LNG 연료", "dual fuel lng",
  "Liquefied natural gas burnt in dual-fuel engines. It emits about 20 to 25% less CO2 than oil when burnt and almost no sulphur, but methane slip reduces the climate benefit.",
  "이중 연료 엔진에서 태우는 액화천연가스예요. 태울 때 CO2가 기름보다 약 20~25% 적고 황이 거의 없지만, 메탄 슬립 때문에 기후 효과가 줄어요.",
  tool="voyage-carbon/", rel="methane-slip,alt-fuels,lng-carrier")
T("alt-fuels", "engine", "Methanol, ammonia and biofuels", "메탄올·암모니아·바이오 연료", "methanol ammonia biofuel b24 b30 e-fuel",
  "Alternative fuels to cut greenhouse gases: methanol (already in service on container ships), ammonia (first engines entering service) and biofuel blends such as B24 or B30. How green they are depends on how they are made.",
  "온실가스를 줄이는 대체 연료예요. 메탄올(이미 컨테이너선에서 운항 중), 암모니아(첫 엔진 도입 단계), B24·B30 같은 바이오 혼합유가 있어요. 얼마나 친환경적인지는 만드는 방식에 달렸어요.",
  tool="voyage-carbon/", rel="lng,fueleu")
T("shore-power", "engine", "Shore power (OPS)", "육상 전원 공급(AMP)", "onshore power supply cold ironing amp",
  "Plugging into the grid at berth so the auxiliary engines can be switched off. FuelEU requires container and passenger ships to use it at major EU ports from 2030.",
  "정박 중 육상 전력을 받아 보조기관을 끄는 것이에요. FuelEU는 2030년부터 주요 EU 항구에서 컨테이너선과 여객선이 이를 쓰도록 해요.",
  tool="regulation-timeline/", rel="aux-engine,fueleu")
T("aux-engine", "engine", "Auxiliary engines", "보조기관(발전기)", "generator gensets",
  "Diesel generators that make the ship's electricity. At berth they keep running for cargo gear, reefers and hotel load unless shore power is used.",
  "배의 전기를 만드는 디젤 발전기예요. 정박 중에도 하역 장비, 냉동 컨테이너, 생활 전력 때문에 계속 돌아요(육상 전원을 쓰지 않는다면).",
  tool="voyage-carbon/", rel="shore-power,reefer")
T("ballast", "engine", "Ballast water", "평형수(밸러스트)", "ballast tanks ballast leg",
  "Sea water pumped into tanks to keep a ship stable, trimmed and deep enough when it carries little or no cargo. A ballast leg is a voyage without cargo.",
  "화물이 적거나 없을 때 배를 안정시키고 트림과 잠김을 맞추려고 탱크에 넣는 바닷물이에요. \"공선 항해(밸러스트 레그)\"는 화물 없이 가는 항해예요.",
  tool="tce-calculator/", rel="bwm,trim")

# ---------------- boats ----------------
T("planing", "boat", "Planing and displacement hulls", "활주형과 배수량형 선체", "planing hull displacement hull semi-displacement",
  "A displacement hull pushes through the water and is held back by its hull speed. A planing hull rises onto the surface at speed, so it can go much faster but uses more fuel per mile.",
  "배수량형 선체는 물을 헤치고 가며 선체 속도에 묶여요. 활주형 선체는 빨라지면 물 위로 떠올라 훨씬 빠르지만 해리당 연료를 더 써요.",
  tool="boat-fuel/", rel="hull-speed,range")
T("hull-speed", "boat", "Hull speed", "선체 속도", "hull speed",
  "The practical top speed of a displacement hull, where it gets trapped in its own bow wave: about 1.34 × √(waterline length in feet) knots.",
  "배수량형 선체가 자기 선수파에 갇히는 실용 최고 속력이에요. 약 1.34 × √(수선 길이, 피트) 노트예요.",
  tool="boat-fuel/", f="Hull speed (kn) ≈ 1.34 × √LWL (ft) ≈ 2.43 × √LWL (m)", rel="froude,planing", conv="hullspeed")
T("one-third-rule", "boat", "One-third fuel rule", "3분의 1 연료 규칙", "rule of thirds reserve",
  "Plan a third of the fuel for the trip out, a third for the trip back and keep a third in reserve.",
  "연료의 1/3은 가는 데, 1/3은 돌아오는 데 쓰고 1/3은 예비로 남기는 계획법이에요.",
  tool="boat-fuel/", rel="range")
T("range", "boat", "Range and endurance", "항속 거리", "endurance range",
  "How far a boat can go on its fuel. The best range is usually at displacement speed or just below planing.",
  "연료로 갈 수 있는 거리예요. 보통 배수량 속력이나 활주 직전 속력에서 가장 멀리 가요.",
  tool="boat-fuel/", f="Range (nm) = usable fuel (L) ÷ burn (L/h) × speed (kn)", rel="one-third-rule,planing")
T("capacity-plate", "boat", "Capacity plate", "정원 표시판", "capacity plate persons",
  "The plate on a small boat showing the maximum persons, total load and engine power. In the US it follows Coast Guard rules; a common estimate is length × beam ÷ 15 persons.",
  "소형 보트에 붙은 최대 인원, 총 적재량, 엔진 출력 표시판이에요. 미국은 해안경비대 규칙을 따르고, 흔한 추정식은 길이 × 폭 ÷ 15(명)예요.",
  tool="boat-capacity/", f="Persons ≈ length (ft) × beam (ft) ÷ 15", rel="freeboard")
T("outboard", "boat", "Outboard, inboard and sterndrive", "선외기·선내기·선미 구동", "outboard inboard sterndrive io",
  "An outboard hangs on the transom and steers with it. An inboard sits inside with a shaft and rudder. A sterndrive is an inboard engine driving a steerable leg outside the hull.",
  "선외기는 엔진이 선미판에 걸려 함께 방향을 바꾸고, 선내기는 엔진이 안에 있어 축과 키를 써요. 선미 구동(스턴드라이브)은 안쪽 엔진이 바깥의 방향 바뀌는 다리를 돌려요.",
  tool="boat-propeller-calculator/", rel="propeller-pitch,transom")
T("transom", "boat", "Transom", "선미판(트랜섬)", "transom",
  "The flat back of the hull. Outboards mount on it, and its height must match the engine's shaft length.",
  "선체의 평평한 뒷면이에요. 선외기를 다는 곳이고 높이가 엔진 샤프트 길이와 맞아야 해요.",
  tool="boat-propeller-calculator/", rel="outboard")
T("port-starboard", "boat", "Port and starboard", "좌현과 우현", "port starboard bow stern aft forward",
  "Facing forward, port is left (red light) and starboard is right (green light). The bow is the front and the stern the back.",
  "앞을 볼 때 왼쪽이 좌현(빨간 등), 오른쪽이 우현(초록 등)이에요. 앞쪽은 선수, 뒤쪽은 선미예요.",
  rel="colregs")
T("colregs", "boat", "COLREGs", "국제해상충돌예방규칙(COLREG)", "rules of the road collision regulations",
  "The international rules of the road at sea: who gives way, lights, shapes and sound signals. When two power vessels meet head-on, both turn to starboard.",
  "바다의 통행 규칙이에요. 누가 피하는지, 등화, 형상물, 음향 신호를 정해요. 동력선 두 척이 마주 오면 둘 다 우현으로 돌아요.",
  rel="port-starboard")
T("keel", "boat", "Keel", "용골", "keel",
  "The backbone along the bottom of the hull. On sailing boats a deep keel also resists sideways drift and carries ballast.",
  "선체 밑바닥을 따라 지나는 뼈대예요. 돛단배의 깊은 용골은 옆으로 밀리는 것을 막고 밸러스트 역할도 해요.",
  rel="draft")
T("bow-thruster", "boat", "Bow thruster", "선수 추진기(바우 스러스터)", "thruster",
  "A propeller in a tunnel across the bow that pushes it sideways, so the ship or boat can berth without tugs.",
  "선수를 가로지르는 터널 속 프로펠러로, 선수를 옆으로 밀어 예인선 없이 접안하게 해 줘요.",
  tool="swept-path/", rel="towage")
T("barrel", "cargo", "Barrel", "배럴(bbl)", "bbl oil barrel",
  "The oil volume unit: 159 litres (42 US gallons). A tonne of crude is roughly 7.3 barrels, depending on density.",
  "원유 부피 단위로 159L(42 미국 갤런)예요. 원유 1톤은 밀도에 따라 다르지만 약 7.3배럴이에요.",
  tool="marine-unit-converter/", rel="tanker-sizes", conv="bbl")
T("long-ton", "cargo", "Long ton and metric tonne", "롱톤과 미터톤", "lt mt short ton tonne",
  "A metric tonne is 1,000 kg, a long ton 1,016 kg (2,240 lb) and a short ton 907 kg (2,000 lb). Older displacement figures are often in long tons.",
  "미터톤은 1,000kg, 롱톤은 1,016kg(2,240파운드), 쇼트톤은 907kg(2,000파운드)이에요. 옛 배수량 자료는 롱톤인 경우가 많아요.",
  tool="marine-unit-converter/", rel="displacement", conv="lt")

# Korean versions of formulas that contain words (symbol-only formulas are shared)
FKO = {
    "tce": "TCE = (운임 − 수수료 − 연료비 − 항비·운하 비용) ÷ 항차 일수",
    "laytime": "허용 정박 기간 = 화물량 ÷ 하루 하역량",
    "demurrage": "체선료 = (사용 시간 − 허용 정박 기간) × 하루 요율",
    "cbm": "CBM = 길이 × 너비 × 높이 (m)",
    "revenue-ton": "운임 톤 = max(무게 t, 부피 m³)",
    "payload": "최대 적재 중량 = 최대 총중량 − 자체 중량",
    "draft-survey": "화물량 = 선적 후 배수량 − 선적 전 배수량 − 밸러스트·연료·청수 변화량",
    "displacement": "Δ = ρ × ∇,  ∇ = Cb × L × B × T",
    "dwt": "DWT = 배수량 − 경하 중량",
    "gz": "GZ ≈ GM × sin θ (작은 각도)",
    "trim": "트림 = 선미 흘수(Ta) − 선수 흘수(Tf)",
    "froude": "Fn = V ÷ √(g × L)  (V는 m/s, L은 m)",
    "squat": "스쿼트 ≈ Cb × V² ÷ 100 m (개방 수역), ÷ 50 (좁은 수로) (V는 노트)",
    "ukc": "UKC = 해도 수심 + 조고 − 흘수 − 스쿼트 − 기타 여유",
    "cii": "달성 CII = CO2(g) ÷ (용량 × 항해 거리 nm)",
    "eu-ets": "비용 = 대상 배출량 × 적용 비율 × EUA 가격",
    "fueleu": "벌금(유로) = |준수 잔고| ÷ (온실가스 집약도 × 41,000) × 2,400",
    "chart-datum": "실제 수심 = 해도 수심 + 조고",
    "roll-period": "T ≈ 0.8 × B ÷ √GM  (초; B와 GM은 m)",
    "sfoc": "하루 연료(t) = 출력(kW) × SFOC(g/kWh) × 24 ÷ 1,000,000",
    "propeller-pitch": "이론 속력 = 피치 × 엔진 rpm ÷ 감속비",
    "prop-slip": "슬립 = 1 − 실제 속력 ÷ (피치 × 축 rpm)",
    "hull-speed": "선체 속도(kn) ≈ 1.34 × √수선 길이(ft) ≈ 2.43 × √수선 길이(m)",
    "range": "항속 거리(nm) = 쓸 수 있는 연료(L) ÷ 시간당 연료(L/h) × 속력(kn)",
    "capacity-plate": "정원 ≈ 길이(ft) × 폭(ft) ÷ 15",
}
