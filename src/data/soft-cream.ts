import type { MapPlace } from './factory-outlets';

export const softCreams: MapPlace[] = [
  {
    id: 'makaino-farm', name: 'まかいの牧場', prefecture: '静岡県', city: '富士宮市',
    address: '静岡県富士宮市内野1327-1', latitude: 35.337574, longitude: 138.581238,
    category: '牧場', highlight: '牧場の牛乳・ソフトクリーム販売所。富士山を望む牧場',
    source: 'https://www.makaino.com/facility/', mapQuery: 'まかいの牧場 静岡県富士宮市内野1327-1',
    checkedAt: '2026-12-14',
  },
  {
    id: 'kurobe-farm', name: 'くろべ牧場 まきばの風', prefecture: '富山県', city: '黒部市',
    address: '富山県黒部市宇奈月町栃屋字広谷4', latitude: 36.858368, longitude: 137.503906,
    category: '牧場', highlight: '生乳を使った人気のソフトクリーム',
    source: 'https://www.info-toyama.com/attractions/51057', mapQuery: 'くろべ牧場まきばの風 富山県黒部市宇奈月町栃屋字広谷4',
    checkedAt: '2026-12-14', positionNote: '住所検索結果は町域付近の目安',
  },
  {
    id: 'wave-park-namerikawa', name: '道の駅 ウェーブパークなめりかわ', prefecture: '富山県', city: '滑川市',
    address: '富山県滑川市中川原410', latitude: 36.774082, longitude: 137.344543,
    category: '道の駅', highlight: '海洋深層水の「つべつべ塩ソフト」',
    source: 'https://dev-ii.hotaruikamuseum.com/cafe/menu', mapQuery: '道の駅 ウェーブパークなめりかわ 富山県滑川市中川原410',
    checkedAt: '2026-12-14',
  },
  {
    id: 'nagato-farm', name: '信州白樺高原 長門牧場', prefecture: '長野県', city: '長和町',
    address: '長野県小県郡長和町大門3539-2', latitude: 36.2206, longitude: 138.250427,
    category: '牧場', highlight: '自家牧場の生乳を使った濃厚なソフトクリーム',
    hours: '冬季はレストハウス内で販売',
    source: 'https://nagatofarm.com/softcream/', mapQuery: '信州白樺高原 長門牧場 長野県小県郡長和町大門3539-2',
    checkedAt: '2026-12-14', positionNote: '住所検索結果は大門地区の目安',
  },
  {
    id: 'konnyaku-soft', name: 'こんにゃくパーク こんにゃくソフト', prefecture: '群馬県', city: '甘楽町',
    address: '群馬県甘楽郡甘楽町小幡204-1', latitude: 36.244087, longitude: 138.918701,
    category: '観光施設', highlight: '生芋こんにゃくと豆乳のソフトクリーム',
    source: 'https://www.konnyaku-park.com/', mapQuery: 'こんにゃくパーク 群馬県甘楽郡甘楽町小幡204-1',
    checkedAt: '2026-12-14',
  },
];
