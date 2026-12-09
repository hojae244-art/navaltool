/* NavalTool shared data. Update this file when regulations or reference prices change,
   then bump asOf. Pages read defaults from here. */
const NAVALTOOL_DATA = {
  asOf: '2026-12',
  // Reference bunker prices, USD/t (rough global port average; users can overwrite on the page)
  prices: { vlsfo: 580, mgo: 780, hsfo: 470, urea: 350 },
  sources: {
    regulations: 'MARPOL Annex VI Reg. 13 & 14; MEPC.392(82); MEPC.407(84)',
    prices: 'Indicative averages of published Singapore, Rotterdam and Fujairah bunker prices',
  },
  // Regulation dates. sox = date the 0.10% S limit applies; noxEff = Tier III area effective date;
  // noxKeel = ships with keel laid (or three-date criteria) on/after this date must meet Tier III.
  eca: {
    NA_PAC: { en: 'North American ECA (Pacific)', ko: '북미 ECA (태평양)', sox: '2015-01-01', noxEff: '2012-08-01', noxKeel: '2016-01-01', pts: [[-121, 32.3], [-125, 34], [-128, 40], [-129, 48], [-134, 54], [-145, 59], [-150, 59], [-140, 60], [-133, 54], [-127, 50], [-124, 48], [-124, 42], [-122, 37], [-118, 33], [-117, 32.5]] },
    NA_ATL: { en: 'North American ECA (Atlantic)', ko: '북미 ECA (대서양)', sox: '2015-01-01', noxEff: '2012-08-01', noxKeel: '2016-01-01', pts: [[-80, 24.5], [-77, 28], [-73, 32], [-70, 36], [-65, 41], [-60, 44], [-57, 47], [-53, 50], [-52, 55], [-58, 60], [-60, 55], [-56, 52], [-60, 47], [-66, 44], [-70, 41], [-74, 39], [-76, 35], [-81, 31], [-80, 25]] },
    NA_GULF: { en: 'North American ECA (Gulf of Mexico)', ko: '북미 ECA (멕시코만)', sox: '2015-01-01', noxEff: '2012-08-01', noxKeel: '2016-01-01', pts: [[-97, 25], [-94, 22], [-88, 23], [-84, 24], [-81, 24], [-83, 29], [-89, 28.5], [-94, 29], [-97, 26]] },
    US_CARIB: { en: 'US Caribbean Sea ECA', ko: '미국 카리브해 ECA', sox: '2015-01-01', noxEff: '2014-01-01', noxKeel: '2016-01-01', pts: [[-68.5, 17], [-64, 17], [-64, 19.5], [-68.5, 19.5]] },
    BALTIC: { en: 'Baltic Sea ECA', ko: '발트해 ECA', sox: '2015-01-01', noxEff: '2021-01-01', noxKeel: '2021-01-01', pts: [[10, 54], [13, 54], [20, 54], [21, 56], [24, 58], [26, 60], [30, 60], [25, 65], [21, 66], [17, 60], [12, 56]] },
    NORTH_SEA: { en: 'North Sea ECA', ko: '북해 ECA', sox: '2015-01-01', noxEff: '2021-01-01', noxKeel: '2021-01-01', pts: [[-4, 62], [5, 62], [9, 58], [9, 54], [4, 52], [1.5, 51], [-2, 50.5], [-5, 49], [-5, 51], [-4, 55]] },
    MED: { en: 'Mediterranean Sea SOx ECA', ko: '지중해 SOx ECA', sox: '2025-05-01', noxEff: null, noxKeel: null, pts: [[-5.6, 36], [3, 43], [9, 44], [13, 45], [18, 42], [20, 40], [24, 40], [26, 41], [30, 37], [36, 36], [35, 31], [28, 31], [20, 31], [12, 33], [3, 37]] },
    NORWEGIAN: { en: 'Norwegian Sea ECA', ko: '노르웨이해 ECA', sox: '2027-03-01', noxEff: '2026-03-01', noxKeel: '2026-03-01', pts: [[-5, 62], [15, 62], [20, 65], [25, 70], [32, 71], [35, 72], [20, 75], [5, 72], [-5, 68]] },
    CAN_ARCTIC: { en: 'Canadian Arctic ECA', ko: '캐나다 북극 ECA', sox: '2027-03-01', noxEff: '2026-03-01', noxKeel: '2025-01-01', pts: [[-140, 68], [-100, 68], [-80, 72], [-60, 78], [-90, 82], [-125, 75], [-140, 70]] },
    NE_ATLANTIC: { en: 'North-East Atlantic ECA', ko: '북동대서양 ECA', sox: '2028-09-01', noxEff: '2027-09-01', noxKeel: '2027-01-01', pts: [[-6, 36], [-14, 36], [-25, 45], [-30, 55], [-40, 58], [-50, 63], [-48, 70], [-25, 70], [-12, 66], [-8, 62], [-6, 58], [-10, 54], [-10, 51], [-5, 48.5], [-2, 47], [-2, 43.5], [-9, 43], [-9, 39], [-7, 37]] },
  },
};
