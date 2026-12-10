# Seoul this week (prototype)

외국인 방문자용 "이번 주 서울에서 볼 것" 지도 사이트. navaltool과 별도 사이트.

- `site/` : 배포할 정적 사이트 (index.html + data/events.json + vendor/leaflet)
- `fetch_data.py` : 공개 데이터를 받아 `site/data/events.json` 생성
  - 서울 열린데이터광장 문화행사 정보 (공공누리 1유형: 출처 표시, 상업 이용·변경 가능)
  - 한국관광공사 TourAPI 영문 축제 (EngService2 searchFestival2)
  - `data/curated.json` : 직접 확인한 행사(예약 방법·지하철역·팁). 파란 핀으로 표시
  - (선택) `ANTHROPIC_API_KEY` 가 있으면 한국어 제목을 영어로 번역, `data/translations.json`에 저장해 같은 제목은 다시 번역하지 않음
- `.github/workflows/korea-map-data.yml` : 매일 05:00(KST) 자동 갱신, 바뀐 것만 커밋

로컬 테스트: `python _seoul/fetch_data.py --sample` 후 `python -m http.server -d _seoul/site`

GitHub 저장소 Secrets 이름: `SEOUL_API_KEY`, `TOUR_API_KEY`, `KOPIS_API_KEY`, (선택) `ANTHROPIC_API_KEY`
