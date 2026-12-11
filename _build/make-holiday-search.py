# Aliases and major ports for the port-holiday smart search. Run: python3 _build/make-holiday-search.py -> assets/holidays/search.json
import json
ALIAS = {
 "US": "usa us america united states of america 미국 아메리카", "GB": "uk britain great britain england scotland wales 영국 잉글랜드",
 "AE": "uae emirates dubai abu dhabi 두바이 아부다비 에미리트", "NL": "holland 네덜란드 홀랜드", "TR": "turkey turkiye 터키 튀르키예",
 "KR": "korea south korea republic of korea rok 한국 남한", "KP": "north korea dprk 북한", "CN": "prc mainland china 중국 대륙",
 "TW": "taiwan roc chinese taipei 대만", "HK": "hong kong 홍콩", "MO": "macao macau 마카오", "RU": "russia russian federation 러시아",
 "CI": "ivory coast cote divoire 코트디부아르", "CZ": "czech republic czechia 체코", "MM": "burma myanmar 미얀마 버마",
 "CD": "drc dr congo congo kinshasa zaire 콩고민주공화국", "CG": "congo brazzaville republic of the congo 콩고",
 "VN": "viet nam vietnam 베트남", "LA": "laos lao 라오스", "IR": "iran persia 이란", "SY": "syria 시리아", "DE": "germany deutschland 독일",
 "ES": "spain espana 스페인", "JP": "japan nippon 일본", "IN": "india bharat 인도", "SA": "saudi ksa 사우디", "PH": "philippines 필리핀",
 "NZ": "new zealand aotearoa 뉴질랜드", "ZA": "south africa rsa 남아공", "CV": "cabo verde cape verde", "SZ": "swaziland eswatini",
 "MK": "macedonia north macedonia", "PS": "palestine gaza west bank", "VA": "vatican holy see", "FM": "micronesia", "TL": "east timor",
}
PORTS = [  # port/city, ISO, Korean name
 ("Shanghai","CN","상하이"),("Ningbo","CN","닝보"),("Shenzhen","CN","선전"),("Qingdao","CN","칭다오"),("Tianjin","CN","톈진"),("Guangzhou","CN","광저우"),("Xiamen","CN","샤먼"),("Dalian","CN","다롄"),("Yantian","CN","옌톈"),
 ("Busan","KR","부산"),("Incheon","KR","인천"),("Ulsan","KR","울산"),("Gwangyang","KR","광양"),("Pyeongtaek","KR","평택"),("Geoje","KR","거제"),("Mokpo","KR","목포"),
 ("Tokyo","JP","도쿄"),("Yokohama","JP","요코하마"),("Kobe","JP","고베"),("Osaka","JP","오사카"),("Nagoya","JP","나고야"),("Hakata","JP","하카타"),
 ("Singapore","SG","싱가포르"),("Port Klang","MY","포트클랑"),("Tanjung Pelepas","MY","탄중펠레파스"),("Penang","MY","페낭"),
 ("Kaohsiung","TW","가오슝"),("Keelung","TW","지룽"),("Hong Kong","HK","홍콩"),("Manila","PH","마닐라"),("Ho Chi Minh","VN","호찌민"),("Haiphong","VN","하이퐁"),("Cai Mep","VN","까이멥"),
 ("Laem Chabang","TH","램차방"),("Bangkok","TH","방콕"),("Jakarta","ID","자카르타"),("Tanjung Priok","ID","탄중프리옥"),("Surabaya","ID","수라바야"),
 ("Colombo","LK","콜롬보"),("Chittagong","BD","치타공"),("Mumbai","IN","뭄바이"),("Nhava Sheva","IN","나바셰바"),("Mundra","IN","문드라"),("Chennai","IN","첸나이"),("Karachi","PK","카라치"),
 ("Jebel Ali","AE","제벨알리"),("Dubai","AE","두바이"),("Khalifa","AE","칼리파"),("Fujairah","AE","푸자이라"),("Jeddah","SA","제다"),("Dammam","SA","담맘"),("Ras Tanura","SA","라스타누라"),
 ("Hamad","QA","하마드"),("Ras Laffan","QA","라스라판"),("Salalah","OM","살랄라"),("Sohar","OM","소하르"),("Kuwait","KW","쿠웨이트"),("Bandar Abbas","IR","반다르아바스"),("Basra","IQ","바스라"),("Aqaba","JO","아카바"),
 ("Port Said","EG","포트사이드"),("Suez","EG","수에즈"),("Alexandria","EG","알렉산드리아"),("Tanger Med","MA","탕헤르"),("Durban","ZA","더반"),("Cape Town","ZA","케이프타운"),("Lagos","NG","라고스"),("Mombasa","KE","몸바사"),("Djibouti","DJ","지부티"),("Dar es Salaam","TZ","다르에스살람"),
 ("Rotterdam","NL","로테르담"),("Amsterdam","NL","암스테르담"),("Antwerp","BE","안트베르펜"),("Zeebrugge","BE","제브뤼헤"),("Hamburg","DE","함부르크"),("Bremerhaven","DE","브레머하펜"),("Wilhelmshaven","DE","빌헬름스하펜"),
 ("Felixstowe","GB","펠릭스토"),("Southampton","GB","사우샘프턴"),("London Gateway","GB","런던게이트웨이"),("Le Havre","FR","르아브르"),("Marseille","FR","마르세유"),("Dunkirk","FR","됭케르크"),
 ("Algeciras","ES","알헤시라스"),("Valencia","ES","발렌시아"),("Barcelona","ES","바르셀로나"),("Sines","PT","시네스"),("Lisbon","PT","리스본"),("Genoa","IT","제노바"),("Gioia Tauro","IT","조이아타우로"),("Trieste","IT","트리에스테"),
 ("Piraeus","GR","피레우스"),("Istanbul","TR","이스탄불"),("Ambarli","TR","암바를리"),("Mersin","TR","메르신"),("Constanta","RO","콘스탄차"),("Gdansk","PL","그단스크"),("Gothenburg","SE","예테보리"),("Aarhus","DK","오르후스"),("Copenhagen","DK","코펜하겐"),("Oslo","NO","오슬로"),("Bergen","NO","베르겐"),
 ("St Petersburg","RU","상트페테르부르크"),("Novorossiysk","RU","노보로시스크"),("Vladivostok","RU","블라디보스토크"),("Odesa","UA","오데사"),("Koper","SI","코페르"),("Valletta","MT","발레타"),("Marsaxlokk","MT","마르삭슬로크"),
 ("Los Angeles","US","로스앤젤레스"),("Long Beach","US","롱비치"),("New York","US","뉴욕"),("Newark","US","뉴어크"),("Savannah","US","서배너"),("Houston","US","휴스턴"),("Seattle","US","시애틀"),("Tacoma","US","타코마"),("Oakland","US","오클랜드"),("Charleston","US","찰스턴"),("Norfolk","US","노퍽"),("New Orleans","US","뉴올리언스"),
 ("Vancouver","CA","밴쿠버"),("Prince Rupert","CA","프린스루퍼트"),("Montreal","CA","몬트리올"),("Halifax","CA","핼리팩스"),("Manzanillo","MX","만사니요"),("Veracruz","MX","베라크루스"),("Lazaro Cardenas","MX","라사로카르데나스"),
 ("Colon","PA","콜론"),("Balboa","PA","발보아"),("Panama Canal","PA","파나마 운하"),("Cartagena","CO","카르타헤나"),("Kingston","JM","킹스턴"),("Santos","BR","산투스"),("Paranagua","BR","파라나구아"),("Rio de Janeiro","BR","리우데자네이루"),
 ("Buenos Aires","AR","부에노스아이레스"),("Montevideo","UY","몬테비데오"),("Callao","PE","카야오"),("San Antonio","CL","산안토니오"),("Valparaiso","CL","발파라이소"),("Guayaquil","EC","과야킬"),
 ("Sydney","AU","시드니"),("Melbourne","AU","멜버른"),("Brisbane","AU","브리즈번"),("Fremantle","AU","프리맨틀"),("Port Hedland","AU","포트헤들랜드"),("Newcastle","AU","뉴캐슬"),("Auckland","NZ","오클랜드"),("Tauranga","NZ","타우랑가"),
]
json.dump({"alias": ALIAS, "ports": PORTS}, open(__import__("pathlib").Path(__file__).resolve().parent.parent / "assets/holidays/search.json", "w"), ensure_ascii=False, separators=(",", ":"))
print(len(PORTS))
