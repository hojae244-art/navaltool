# NavalTool (navaltool.com)

조선·해양 공학 무료 계산기 사이트. 영어 기본, `/ko/`에 한국어판. GitHub Pages로 배포하는 정적 사이트입니다.

## 도구
- `eca-route-planner/` 항구 선택 → 자동 항로, ECA 거리(항해일 기준), MGO/VLSFO, 스크러버 NPV, 운하 검토
- `swept-path/` 트랙터-트레일러 회전 궤적, 굴절각, 램프 구배
- `eca-fuel-planner/` ECA 구간 직접 입력형 연료·비용·CO2
- `hull-coefficients/` 선형 계수(Cb, Cp, Cm, Cwp, Cvp), 배수량, TPC
- `admiralty-coefficient/` 어드미럴티 계수로 속력·마력·연료
- `marine-unit-converter/` 해양 단위 변환

## 수정하는 법
페이지 HTML은 `_build/build.py`가 만듭니다. 본문은 `_build/content/`(영어)와 `_build/content/ko/`(한국어)에 있고,
규정 시행일과 기준 연료 가격은 `assets/js/navaltool-data.js` 한 곳에 있습니다(asOf 날짜도 함께 갱신).
고친 뒤 저장소 루트에서 `python3 _build/build.py`를 실행하세요. `_build` 폴더는 사이트에 공개되지 않습니다.

## 배포
1. PR 병합 후 Settings → Pages → Source: Deploy from a branch, `main` / `(root)`
2. 같은 화면 Custom domain에 `navaltool.com` 입력 → DNS 확인 후 "Enforce HTTPS" 체크
3. 가비아 DNS 설정 (아래)

### 가비아 DNS 설정
My가비아 → 도메인 → navaltool.com "관리" → DNS 정보의 "도메인 연결 설정" 또는 DNS 관리툴 → "레코드 수정"에서 아래를 추가하고 저장.

| 타입 | 호스트 | 값 |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | hojae244-art.github.io. |

기존에 @ 나 www 로 된 가비아 기본 레코드(주차 페이지 등)가 있으면 지웁니다. 반영까지 몇 분~최대 하루.
IP 목록 출처: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

## 애드센스
도구가 10개 안팎이 되고 검색 유입이 생긴 뒤 신청. 승인 후 각 페이지 `<head>`의 주석 자리에 코드, 루트에 `ads.txt` 추가.
연락처 메일(navaltool.contact@gmail.com)은 `_build/content/contact.html`, `ko/contact.html`, 개인정보처리방침에 있으며, 스팸 수집을 줄이려고 `assets/js/ui.js`가 화면에서 주소를 조합합니다.

## Credits

- Ship Globe uses three.js and land outlines from [Natural Earth](https://www.naturalearthdata.com/) (public domain) via the `world-atlas` package; `npm run globe-data` in `_build/warship/` regenerates the land mask and routes.
- Ship on Your Map uses [MapLibre GL JS](https://maplibre.org/) (BSD-3-Clause, copy in `assets/vendor/maplibre/`), map tiles from [OpenFreeMap](https://openfreemap.org/) with [OpenStreetMap](https://www.openstreetmap.org/copyright) data, and place search from [Nominatim](https://nominatim.org/).
- 3D rendering in the Warship Builder uses [three.js](https://threejs.org/) (MIT licence), including its Water and Sky examples and the `waternormals.jpg` texture. Source for the builder is in `_build/warship/` (`npm install && npm run build`).
