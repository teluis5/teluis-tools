export interface MapPlace {
  id: string;
  name: string;
  prefecture: string;
  city: string;
  address: string;
  latitude: number;
  longitude: number;
  category: string;
  highlight: string;
  hours?: string;
  source: string;
  mapQuery: string;
  checkedAt: string;
  positionNote?: string;
}

export const factoryOutlets: MapPlace[] = [
  {
    id: 'konnyaku-park', name: 'こんにゃくパーク', prefecture: '群馬県', city: '甘楽町',
    address: '群馬県甘楽郡甘楽町小幡204-1', latitude: 36.244087, longitude: 138.918701,
    category: 'こんにゃく・食品', highlight: '工場見学・試食・詰め放題とお土産コーナー',
    hours: '9:00〜18:00（公式営業カレンダーを確認）',
    source: 'https://www.konnyaku-park.com/access/', mapQuery: 'こんにゃくパーク 群馬県甘楽郡甘楽町小幡204-1',
    checkedAt: '2026-12-14',
  },
  {
    id: 'kikyouya-themepark', name: '桔梗信玄餅工場テーマパーク', prefecture: '山梨県', city: '笛吹市',
    address: '山梨県笛吹市一宮町坪井1928', latitude: 35.648216, longitude: 138.663895,
    category: '和菓子', highlight: 'グリーンアウトレット1/2・お菓子の詰め放題',
    source: 'https://themepark.kikyouya.co.jp/info/', mapQuery: '桔梗信玄餅工場テーマパーク 山梨県笛吹市一宮町坪井1928',
    checkedAt: '2026-12-14',
  },
  {
    id: 'harada-head-office', name: 'ガトーフェスタ ハラダ 本社工場', prefecture: '群馬県', city: '高崎市',
    address: '群馬県高崎市新町1207', latitude: 36.269676, longitude: 139.114441,
    category: '洋菓子', highlight: '本社工場に併設の直営店。工場見学ギャラリーあり',
    source: 'https://www.gateaufesta-harada.com/tour/headoffice', mapQuery: 'ガトーフェスタ ハラダ 本社工場 群馬県高崎市新町1207',
    checkedAt: '2026-12-14',
  },
  {
    id: 'kameda-shop', name: '亀田製菓直売店 亀田店', prefecture: '新潟県', city: '新潟市',
    address: '新潟県新潟市江南区元町2-3-56', latitude: 37.864555, longitude: 139.10878,
    category: '米菓・お菓子', highlight: '亀田製菓グループの直売店',
    source: 'https://www.ajicul.com/directsales/', mapQuery: '亀田製菓直売店 亀田店 新潟県新潟市江南区元町2-3-56',
    checkedAt: '2026-12-14',
  },
  {
    id: 'kameda-suibara', name: '亀田製菓直売店 水原店', prefecture: '新潟県', city: '阿賀野市',
    address: '新潟県阿賀野市金田町6-85', latitude: 37.828163, longitude: 139.226959,
    category: '米菓・お菓子', highlight: '亀田製菓グループの直売店',
    source: 'https://www.ajicul.com/directsales/', mapQuery: '亀田製菓直売店 水原店 新潟県阿賀野市金田町6-85',
    checkedAt: '2026-12-14',
  },
];
