"""Where-to-stay facts for each neighborhood in kplaces_data.py, used by make-kstay.py (korea/where-to-stay.html).
Hand-written, December 2026, from the neighborhood pages, subway maps and general knowledge of each area.
These are rough judgements for matching, not prices: keep them coarse and do not put room prices here.

S(slug, quiet, night, price, first, family, air, why_en, con_en, why_ko, con_ko)
  quiet  0-3  how calm the streets are at night (3 = calm)
  night  0-3  bars, clubs and late food nearby (3 = lots)
  price  1-3  typical room prices compared with the rest of the city (1 = cheaper)
  first  0-2  how good a base it is for a first visit (central, easy to reach the big sights)
  family 0-2  how well it suits a trip with children or older parents
  air    key of AIR below: how you get there from the airport
"""

AIR = {
    "arex": ("Direct airport train (AREX) from Incheon and Gimpo", "인천·김포공항에서 공항철도 한 번에", 3),
    "arex1": ("Airport train (AREX) plus one subway change", "공항철도 타고 지하철 한 번 갈아타기", 2),
    "arex2": ("Airport train plus two changes, or an airport bus", "공항철도에 두 번 갈아타기 또는 공항버스", 1),
    "pus1": ("Gimhae Airport light rail plus one metro change", "김해공항 경전철 타고 지하철 한 번 갈아타기", 2),
    "pus2": ("Light rail plus two changes, or an airport bus or taxi", "경전철에 두 번 갈아타기 또는 공항버스·택시", 1),
    "pusfar": ("Far from the airport: about an hour by car", "공항에서 멀어요: 차로 1시간쯤", 0),
    "cju": ("Jeju Airport is 10 to 15 minutes away", "제주공항까지 10~15분", 3),
    "cjubus": ("Airport limousine bus, about an hour", "공항 리무진 버스로 1시간쯤", 1),
    "cjucar": ("About 30 to 40 minutes by bus or car", "버스·차로 30~40분", 2),
    "cjufar": ("About 1 hour or more by bus or car", "버스·차로 1시간 넘게", 0),
}

KTX = {"seoulstation", "yongsan", "busanstation"}  # KTX trains stop at a station in the area

S_LIST = []


def S(slug, quiet, night, price, first, family, air, why_en, con_en, why_ko, con_ko):
    S_LIST.append(dict(slug=slug, quiet=quiet, night=night, price=price, first=first, family=family, air=air,
                       why_en=why_en, con_en=con_en, why_ko=why_ko, con_ko=con_ko))


# ---------------------------------------------------------------- Seoul
S("myeongdong", 1, 1, 2, 2, 1, "arex1",
  "Walk to shopping, street food and Namsan, with hotels at every budget.",
  "Crowded and touristy; few local places to eat.",
  "쇼핑, 길거리 음식, 남산까지 걸어가고 숙소 가격대도 다양해요.",
  "붐비고 관광지 느낌이 강해서 현지 식당은 적어요.")
S("insadong", 2, 0, 2, 2, 2, "arex1",
  "Palaces, tea houses and craft shops on foot, and calm after dark.",
  "Quiet at night: little nightlife or late food.",
  "궁궐, 찻집, 공예품 가게가 걸어서 가깝고 밤엔 조용해요.",
  "밤에 놀 곳이나 늦게 여는 식당은 적어요.")
S("bukchon", 3, 0, 2, 1, 1, "arex2",
  "Sleep in a traditional hanok house a few steps from two palaces.",
  "Hilly lanes, few big hotels, and a long way from the airport train.",
  "궁궐 두 곳 사이 한옥에서 자 볼 수 있어요.",
  "언덕길이 많고 큰 호텔이 드물며 공항철도와 멀어요.")
S("seochon", 3, 1, 2, 1, 2, "arex2",
  "The main palace next door, small galleries and a slower, local feel.",
  "Fewer hotels; mostly guesthouses and hanok stays.",
  "경복궁이 바로 옆이고 작은 갤러리와 동네 분위기가 있어요.",
  "호텔은 적고 게스트하우스와 한옥 숙소가 대부분이에요.")
S("hongdae", 0, 3, 1, 2, 0, "arex",
  "Cheap stays, buskers, clubs and late food, on the direct airport train.",
  "Loud on weekend nights; far from the palaces.",
  "숙소가 싸고 버스킹, 클럽, 야식이 많으며 공항철도로 바로 와요.",
  "주말 밤엔 시끄럽고 궁궐과는 멀어요.")
S("yeonnam", 2, 1, 2, 1, 1, "arex",
  "Cafés along a park built on an old railway, next to Hongdae but calmer.",
  "Small streets and few hotels; mostly guesthouses and rentals.",
  "옛 철길 공원을 따라 카페가 많고, 홍대 옆이지만 더 조용해요.",
  "길이 좁고 호텔이 적어 게스트하우스와 렌털이 대부분이에요.")
S("mangwon", 3, 0, 1, 0, 2, "arex1",
  "Live like a local: a cheap market, home-style food and the river nearby.",
  "Few sights and few hotels; a subway ride to anywhere famous.",
  "싼 시장, 집밥 같은 식당, 한강이 가까워 현지인처럼 지낼 수 있어요.",
  "볼거리와 호텔이 적어 유명한 곳은 지하철을 타야 해요.")
S("sinchon", 0, 3, 1, 1, 0, "arex1",
  "Student prices for food, bars and karaoke, one stop from Hongdae.",
  "Loud and young at night; plain streets by day.",
  "학생가 가격의 식당, 술집, 노래방이 많고 홍대와 한 정거장이에요.",
  "밤엔 시끄럽고 낮엔 볼거리가 적어요.")
S("itaewon", 0, 3, 2, 1, 0, "arex1",
  "Food from every country, rooftop bars and English spoken almost everywhere.",
  "Steep streets and loud weekend nights.",
  "세계 음식, 루프톱 바가 많고 영어가 잘 통해요.",
  "언덕이 가파르고 주말 밤이 시끄러워요.")
S("hannam", 3, 1, 3, 0, 1, "arex1",
  "Quiet, upmarket streets with galleries, designer shops and good restaurants.",
  "Expensive, and away from the big sights.",
  "조용하고 고급스러운 거리에 갤러리, 디자이너 숍, 맛집이 있어요.",
  "비싸고 큰 관광지와는 떨어져 있어요.")
S("gangnam", 0, 3, 3, 1, 1, "arex1",
  "Big hotels, shopping and nightlife, and good for business trips.",
  "Long ride to the palaces and old town; busy and pricey.",
  "큰 호텔, 쇼핑, 밤 문화가 모여 있고 출장에도 좋아요.",
  "궁궐과 옛 도심까지 멀고 붐비며 비싸요.")
S("garosugil", 2, 1, 3, 1, 1, "arex2",
  "Stylish shops and cafés under ginkgo trees, close to Gangnam.",
  "Pricey, and not on the airport train's easy lines.",
  "은행나무 길에 멋진 가게와 카페가 있고 강남과 가까워요.",
  "비싸고 공항철도에서 가기 번거로워요.")
S("apgujeong", 2, 1, 3, 0, 1, "arex2",
  "Luxury shopping, K-pop agencies and beauty clinics.",
  "Expensive and spread out; little to see for a first visit.",
  "명품 쇼핑, K팝 기획사, 피부과가 모여 있어요.",
  "비싸고 넓게 퍼져 있어 첫 여행엔 볼거리가 적어요.")
S("coex", 2, 1, 3, 1, 2, "arex1",
  "Big hotels joined to an indoor mall, library and aquarium: easy in bad weather.",
  "Business district; quiet in the evening and far from the old town.",
  "큰 호텔이 실내 쇼핑몰, 도서관, 아쿠아리움과 이어져 날씨가 궂어도 편해요.",
  "업무 지구라 저녁엔 한산하고 옛 도심과 멀어요.")
S("jamsil", 2, 1, 3, 1, 2, "arex1",
  "Lotte World, the tower and the lake: easy with children.",
  "Far from the old town; big and spread out.",
  "롯데월드, 타워, 호수가 있어 아이와 다니기 편해요.",
  "옛 도심과 멀고 넓게 퍼져 있어요.")
S("seongsu", 2, 2, 2, 1, 1, "arex1",
  "Pop-up stores, design shops and cafés in old factories, next to Seoul Forest.",
  "Few hotels; weekend queues at the popular shops.",
  "옛 공장의 팝업 스토어, 디자인 숍, 카페가 많고 서울숲이 옆이에요.",
  "호텔이 적고 주말엔 인기 가게에 줄이 길어요.")
S("ddp", 0, 2, 1, 2, 1, "arex1",
  "Many good-value hotels, three subway lines and shopping that runs all night.",
  "Busy main roads; not a pretty walk in the evening.",
  "가성비 호텔이 많고 지하철 세 노선, 밤새 하는 쇼핑이 있어요.",
  "큰길이 붐비고 저녁 산책은 별로예요.")
S("gwangjang", 2, 1, 1, 1, 1, "arex1",
  "Cheap stays by a famous food market, close to the palaces.",
  "Plain, old streets and few nice hotels.",
  "유명한 먹자골목 시장 옆 싼 숙소, 궁궐도 가까워요.",
  "거리가 오래되고 좋은 호텔은 적어요.")
S("ikseon", 1, 2, 2, 2, 1, "arex1",
  "Central: walk to palaces and Insadong, with hanok cafés and bars around.",
  "Small rooms and busy lanes on weekends.",
  "도심 한가운데라 궁궐, 인사동까지 걸어가고 한옥 카페와 술집이 많아요.",
  "방이 작고 주말엔 골목이 붐벼요.")
S("euljiro", 1, 3, 1, 2, 0, "arex1",
  "Central and cheap, with hidden bars and beer alleys at night.",
  "Workshops and noise by day; rough-looking streets.",
  "도심이면서 싸고 밤엔 숨은 술집과 노가리 골목이 있어요.",
  "낮엔 공구 가게 소음이 있고 거리가 투박해요.")
S("namsan", 3, 0, 2, 1, 2, "arex1",
  "Green and quiet on the hill, with city views and Myeongdong below.",
  "Uphill walks; few places to eat at night.",
  "언덕 위라 푸르고 조용하며 전망이 좋고 명동이 바로 아래예요.",
  "오르막이 많고 밤에 먹을 곳이 적어요.")
S("seoulstation", 1, 1, 2, 2, 1, "arex",
  "Direct airport train and KTX trains: best for day trips and early flights.",
  "Busy station area; not much charm in the evening.",
  "공항철도와 KTX가 바로 있어 당일치기와 이른 비행기에 좋아요.",
  "역 주변이라 붐비고 저녁 분위기는 덜해요.")
S("yeouido", 3, 1, 3, 0, 2, "arex1",
  "River parks, cherry-blossom roads and The Hyundai mall.",
  "Office district: very quiet at night and at weekends.",
  "한강공원, 벚꽃길, 더현대 서울이 있어요.",
  "업무 지구라 밤과 주말 저녁이 아주 조용해요.")
S("yongsan", 2, 1, 2, 1, 2, "arex1",
  "Museums, KTX trains and big shopping centres.",
  "Spread out; you will ride the subway to most places.",
  "박물관, KTX, 큰 쇼핑몰이 있어요.",
  "넓게 퍼져 있어 대부분 지하철을 타야 해요.")
S("daehangno", 1, 2, 1, 0, 1, "arex1",
  "Theatres, a park and cheap food in a student area.",
  "Most shows are in Korean; away from the main shopping.",
  "소극장, 공원, 싼 식당이 있는 대학가예요.",
  "공연은 대부분 한국어이고 큰 쇼핑가와 떨어져 있어요.")
S("mullae", 2, 2, 1, 0, 0, "arex1",
  "Artist studios and bars in an old metalworking area: an unusual, local stay.",
  "Very few hotels and little to see by day.",
  "옛 철공소 골목의 작업실과 술집, 색다른 동네 숙소예요.",
  "호텔이 아주 적고 낮엔 볼거리가 적어요.")
S("banpo", 2, 1, 3, 0, 2, "arex1",
  "River views, the rainbow fountain and a big bus terminal for trips out of Seoul.",
  "Few walkable sights; pricey hotels.",
  "한강 전망, 무지개분수, 지방 가는 고속버스터미널이 있어요.",
  "걸어갈 볼거리가 적고 호텔이 비싸요.")
S("noryangjin", 2, 1, 1, 0, 1, "arex1",
  "Cheap and local, by the big fish market.",
  "Few hotels and little else to see.",
  "큰 수산시장 옆이라 싸고 현지 분위기예요.",
  "호텔이 적고 다른 볼거리가 적어요.")
# ---------------------------------------------------------------- Busan
S("haeundae", 1, 2, 3, 2, 2, "pus1",
  "Beach hotels, sea views and the coastal train.",
  "Pricey in summer; far from the old port and markets.",
  "바닷가 호텔, 바다 전망, 해변열차가 있어요.",
  "여름엔 비싸고 옛 항구와 시장까지 멀어요.")
S("gwangalli", 1, 3, 2, 1, 1, "pus1",
  "Beach bars facing the lit-up bridge, and drone shows on Saturday nights.",
  "Busy and loud on weekend nights.",
  "불 켜진 다리를 마주한 해변 술집과 토요일 밤 드론쇼가 있어요.",
  "주말 밤엔 붐비고 시끄러워요.")
S("seomyeon", 0, 3, 1, 2, 1, "pus1",
  "The middle of Busan: two metro lines, cheap hotels and late food.",
  "No beach or sea view.",
  "부산 한가운데라 지하철 두 노선, 싼 호텔, 야식이 있어요.",
  "바다나 바다 전망은 없어요.")
S("nampo", 1, 2, 1, 1, 1, "pus2",
  "Markets, street food and the old port; cheap stays.",
  "Old streets, and a long way from the beaches.",
  "시장, 길거리 음식, 옛 항구가 있고 숙소가 싸요.",
  "거리가 오래되고 해변과 멀어요.")
S("gamcheon", 3, 0, 1, 0, 1, "pus2",
  "Guesthouses on a colourful hillside with views over the port.",
  "Steep, far from the metro, and empty at night.",
  "알록달록한 언덕 위 게스트하우스에서 항구가 보여요.",
  "가파르고 지하철과 멀며 밤엔 한산해요.")
S("busanstation", 2, 1, 1, 1, 1, "pus2",
  "Step off the KTX into your hotel, with Chinatown opposite.",
  "Busy station area; a ride to the beaches.",
  "KTX에서 내리자마자 숙소, 맞은편엔 차이나타운이 있어요.",
  "역 주변이라 붐비고 해변은 타고 가야 해요.")
S("gijang", 3, 0, 3, 0, 2, "pusfar",
  "Resort hotels by the sea, the cliff temple and a theme park.",
  "Far from the city; you need taxis or a car.",
  "바닷가 리조트 호텔, 바위 위 절, 테마파크가 있어요.",
  "시내와 멀어 택시나 차가 필요해요.")
# ---------------------------------------------------------------- Jeju
S("jejucity", 1, 2, 1, 2, 1, "cju",
  "Close to the airport, with a night market and many restaurants.",
  "A town, not the beach; the best nature is an hour away.",
  "공항과 가깝고 야시장과 식당이 많아요.",
  "해변이 아닌 시내이고 좋은 자연은 1시간 거리예요.")
S("aewol", 3, 0, 2, 1, 1, "cjucar",
  "Sea-view cafés and sunsets on the west coast.",
  "Quiet at night; best with a car.",
  "서쪽 바닷가 카페와 노을이 좋아요.",
  "밤엔 조용하고 차가 있어야 편해요.")
S("seogwipo", 2, 1, 2, 2, 2, "cjubus",
  "Waterfalls, a market and Olle trails on the warmer south coast.",
  "An hour from the airport.",
  "더 따뜻한 남쪽에 폭포, 시장, 올레길이 있어요.",
  "공항에서 1시간 걸려요.")
S("seongsan", 3, 0, 2, 0, 1, "cjufar",
  "Sunrise on the crater and the ferry to Udo island.",
  "Far from everything else on the island; very quiet at night.",
  "분화구 일출과 우도 가는 배가 있어요.",
  "섬의 다른 곳과 멀고 밤엔 아주 조용해요.")
S("jungmun", 3, 0, 3, 1, 2, "cjubus",
  "Big resort hotels, a beach, cliffs and waterfalls.",
  "Expensive, and quiet once the day trips leave.",
  "큰 리조트 호텔, 해변, 주상절리, 폭포가 있어요.",
  "비싸고 당일 관광객이 떠나면 조용해요.")
