import type { SubwayLine, Train, RidershipData } from '../types'

// 名古屋市地下鉄路線データ（1200×1200最適化画像対応）
export const NAGOYA_SUBWAY_LINES: SubwayLine[] = [
  {
    id: 'higashiyama',
    name: '東山線',
    color: '#F39801',
    visible: true,
    stations: [
      { id: 'takabata', name: '高畑', position: { x: 91, y: 800 }, isMainStation: true },
      { id: 'hatta', name: '八田', position: { x: 91, y: 718 } },
      { id: 'iwatsuka', name: '岩塚', position: { x: 91, y: 647 } },
      { id: 'nakamura-koen', name: '中村公園', position: { x: 91, y: 562 } },
      { id: 'nakamura-nisshin', name: '中村日赤', position: { x: 91, y: 493 } },
      { id: 'honjin', name: '本陣', position: { x: 91, y: 435 } },
      { id: 'kameshima', name: '亀島', position: { x: 202, y: 419 } },
      { id: 'nagoya', name: '名古屋', position: { x: 276, y: 492 }, transferLines: ['jr-tokaido', 'jr-kansai'], isMainStation: true },
      { id: 'fushimi', name: '伏見', position: { x: 366, y: 557 }, transferLines: ['tsurumai'] },
      { id: 'sakae', name: '栄', position: { x: 463, y: 557 }, transferLines: ['meijo'], isMainStation: true },
      { id: 'shinyakusa', name: '新栄町', position: { x: 554, y: 557 } },
      { id: 'sengen', name: '千種', position: { x: 604, y: 557 }, transferLines: ['jr-chuo'] },
      { id: 'imaike', name: '今池', position: { x: 646, y: 557 }, transferLines: ['sakura-dori'], isMainStation: true },
      { id: 'ikeshita', name: '池下', position: { x: 737, y: 557 } },
      { id: 'kakuozan', name: '覚王山', position: { x: 782, y: 557 } },
      { id: 'motoyama', name: '本山', position: { x: 832, y: 557 }, transferLines: ['meijo'] },
      { id: 'higashiyama-koen', name: '東山公園', position: { x: 896, y: 557 } },
      { id: 'hoshigaoka', name: '星ヶ丘', position: { x: 937, y: 557 } },
      { id: 'ipponmatsu', name: '一社', position: { x: 977, y: 557 } },
      { id: 'kamisya', name: '上社', position: { x: 1016, y: 557 } },
      { id: 'hongo', name: '本郷', position: { x: 1054, y: 557 } },
      { id: 'fujigaoka', name: '藤が丘', position: { x: 1096, y: 557 }, isMainStation: true }
    ]
  },
  {
    id: 'meijo',
    name: '名城線',
    color: '#9A4C95',
    visible: true,
    isLoop: true,
    stations: [
      { id: 'kanayama', name: '金山', position: { x: 276, y: 732 }, transferLines: ['tsurumai'], isMainStation: true },
      { id: 'nippombashi', name: '日本橋', position: { x: 366, y: 678 } },
      { id: 'yaba', name: '矢場町', position: { x: 412, y: 626 } },
      { id: 'sakae-meijo', name: '栄', position: { x: 463, y: 557 }, transferLines: ['higashiyama'], isMainStation: true },
      { id: 'hisaya-odori', name: '久屋大通', position: { x: 463, y: 492 }, transferLines: ['sakura-dori'] },
      { id: 'city-hall', name: '市役所', position: { x: 463, y: 419 } },
      { id: 'meijo-koen', name: '名城公園', position: { x: 463, y: 347 } },
      { id: 'kurokawa', name: '黒川', position: { x: 463, y: 275 } },
      { id: 'shiga', name: '志賀本通', position: { x: 463, y: 203 } },
      { id: 'heian-dori', name: '平安通', position: { x: 463, y: 130 }, transferLines: ['kamiida'] },
      { id: 'ozone', name: '大曽根', position: { x: 554, y: 130 }, transferLines: ['jr-chuo'], isMainStation: true },
      { id: 'nagoya-dome', name: 'ナゴヤドーム前矢田', position: { x: 646, y: 203 } },
      { id: 'sunada', name: '砂田橋', position: { x: 581, y: 238 } },
      { id: 'chayagasaka', name: '茶屋ヶ坂', position: { x: 607, y: 264 } },
      { id: 'jiyugaoka-meijo', name: '自由ヶ丘', position: { x: 634, y: 317 } },
      { id: 'motoyama-meijo', name: '本山', position: { x: 832, y: 557 }, transferLines: ['higashiyama'] },
      { id: 'yagoto', name: '八事', position: { x: 782, y: 678 }, transferLines: ['tsurumai'] },
      { id: 'mizuho-kuyakusho', name: '瑞穂区役所', position: { x: 737, y: 732 } },
      { id: 'shin-mizuho', name: '新瑞橋', position: { x: 646, y: 800 }, transferLines: ['sakura-dori'] },
      { id: 'sakurayama', name: '桜山', position: { x: 554, y: 800 } },
      { id: 'nishitakakura', name: '西高蔵', position: { x: 463, y: 800 } },
      { id: 'nippombashi-kaijo', name: '日比野', position: { x: 366, y: 732 } }
    ]
  },
  {
    id: 'sakura-dori',
    name: '桜通線',
    color: '#E5002A',
    visible: true,
    stations: [
      { id: 'nakamura-kuyakusho-sakura', name: '中村区役所', position: { x: 132, y: 317 } },
      { id: 'kokusai-center-sakura', name: '国際センター', position: { x: 185, y: 343 } },
      { id: 'marunouchi-sakura', name: '丸の内', position: { x: 238, y: 370 } },
      { id: 'hisaya-odori-sakura', name: '久屋大通', position: { x: 396, y: 422 }, transferLines: ['meijo'] },
      { id: 'takebashi', name: '高岳', position: { x: 422, y: 433 } },
      { id: 'yoshino', name: '車道', position: { x: 449, y: 449 } },
      { id: 'imaike-sakura', name: '今池', position: { x: 554, y: 491 }, transferLines: ['higashiyama'], isMainStation: true },
      { id: 'fukiage', name: '吹上', position: { x: 607, y: 554 } },
      { id: 'gokiso', name: '御器所', position: { x: 634, y: 607 }, transferLines: ['tsurumai'] },
      { id: 'sakurayama-sakura', name: '桜山', position: { x: 502, y: 686 } },
      { id: 'shin-mizuho-sakura', name: '新瑞橋', position: { x: 581, y: 660 }, transferLines: ['meijo'] },
      { id: 'mizuho', name: '瑞穂運動場東', position: { x: 554, y: 739 } },
      { id: 'sogo-rehab', name: '総合リハビリセンター', position: { x: 528, y: 792 } },
      { id: 'shibata', name: '徳重', position: { x: 502, y: 845 }, isMainStation: true }
    ]
  },
  {
    id: 'tsurumai',
    name: '鶴舞線',
    color: '#1E88E5',
    visible: true,
    stations: [
      { id: 'kami-otai', name: '上小田井', position: { x: 158, y: 106 }, isMainStation: true },
      { id: 'shonai', name: '庄内緑地公園', position: { x: 185, y: 132 } },
      { id: 'shonai-dori', name: '庄内通', position: { x: 211, y: 158 } },
      { id: 'asano', name: '浅間町', position: { x: 238, y: 185 } },
      { id: 'marunouchi-tsurumai', name: '丸の内', position: { x: 238, y: 370 } },
      { id: 'fushimi-tsurumai', name: '伏見', position: { x: 317, y: 491 }, transferLines: ['higashiyama'] },
      { id: 'osu-kannon', name: '大須観音', position: { x: 290, y: 422 } },
      { id: 'kami-maezucho', name: '上前津', position: { x: 306, y: 449 } },
      { id: 'tsurumai', name: '鶴舞', position: { x: 327, y: 475 }, transferLines: ['jr-chuo'] },
      { id: 'kanayama-tsurumai', name: '金山', position: { x: 211, y: 634 }, transferLines: ['meijo'], isMainStation: true },
      { id: 'yaba-tsurumai', name: '八事', position: { x: 686, y: 581 }, transferLines: ['meijo'] },
      { id: 'tsukayama', name: '塚山', position: { x: 317, y: 739 } },
      { id: 'harada', name: '原', position: { x: 370, y: 792 } },
      { id: 'hirabari', name: '平針', position: { x: 422, y: 845 } },
      { id: 'akaike', name: '赤池', position: { x: 475, y: 871 }, isMainStation: true }
    ]
  },
  {
    id: 'kamiida',
    name: '上飯田線',
    color: '#FF69B4',
    visible: true,
    stations: [
      { id: 'kamiida', name: '上飯田', position: { x: 317, y: 185 }, isMainStation: true },
      { id: 'heian-dori-kamiida', name: '平安通', position: { x: 422, y: 211 }, transferLines: ['meijo'] }
    ]
  },
  {
    id: 'meiko',
    name: '名港線',
    color: '#00A651',
    visible: true,
    stations: [
      { id: 'kanayama-meiko', name: '金山', position: { x: 211, y: 634 }, transferLines: ['meijo', 'tsurumai'], isMainStation: true },
      { id: 'nisshin', name: '日進', position: { x: 185, y: 686 } },
      { id: 'tokai', name: '東海', position: { x: 158, y: 739 } },
      { id: 'oto', name: '港区役所', position: { x: 132, y: 792 } },
      { id: 'minami-kagota', name: '築地口', position: { x: 106, y: 818 } },
      { id: 'namiko', name: '名古屋港', position: { x: 79, y: 845 }, isMainStation: true }
    ]
  }
]

export const SAMPLE_TRAINS: Train[] = [
  {
    id: 'train_higashiyama_1',
    lineId: 'higashiyama',
    position: { x: 366, y: 557 },
    targetStationId: 'sakae',
    progress: 0.0,
    occupancy: 0.75,
    speed: 60,
    direction: 'forward'
  },
  {
    id: 'train_higashiyama_2',
    lineId: 'higashiyama',
    position: { x: 782, y: 557 },
    targetStationId: 'motoyama',
    progress: 0.0,
    occupancy: 0.45,
    speed: 55,
    direction: 'forward'
  },
  {
    id: 'train_meijo_1',
    lineId: 'meijo',
    position: { x: 463, y: 419 },
    targetStationId: 'hisaya-odori',
    progress: 0.5,
    occupancy: 0.62,
    speed: 50,
    direction: 'forward'
  },
  {
    id: 'train_sakura_1',
    lineId: 'sakura-dori',
    position: { x: 238, y: 370 },
    targetStationId: 'imaike-sakura',
    progress: 0.4,
    occupancy: 0.38,
    speed: 58,
    direction: 'forward'
  }
]

export const SAMPLE_RIDERSHIP_DATA: RidershipData = {
  'nagoya': { current: 2850, capacity: 3200, trend: 'up', waitingCount: 45 },
  'sakae': { current: 3100, capacity: 3500, trend: 'up', waitingCount: 62 },
  'kanayama': { current: 2200, capacity: 2800, trend: 'stable', waitingCount: 28 },
  'imaike': { current: 1800, capacity: 2400, trend: 'down', waitingCount: 15 },
  'motoyama': { current: 1200, capacity: 1800, trend: 'stable', waitingCount: 8 },
  'takabata': { current: 1500, capacity: 2000, trend: 'stable', waitingCount: 12 },
  'fujigaoka': { current: 1600, capacity: 2200, trend: 'up', waitingCount: 22 },
  'fushimi': { current: 1900, capacity: 2600, trend: 'stable', waitingCount: 18 }
}
