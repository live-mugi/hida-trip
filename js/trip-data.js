/**
 * GW2026 trip itinerary data.
 * Separated from presentation so the same components.js can render different trips.
 */
var TRIP_DATA = {
  trains: [
    {
      icon: '\uD83D\uDE86',
      direction: '行き',
      date: '5/3（土）',
      name: 'あずさ5号',
      route: '新宿 8:00 → 松本 10:37',
      seat: '指定席 1号車 4番A・B席｜JRE POINT特典'
    },
    {
      icon: '\uD83D\uDE86',
      direction: '帰り',
      date: '5/5（月・祝）',
      name: 'あずさ84号',
      route: '塩尻 17:10 → 新宿 19:59',
      seat: '指定席 7号車 15番C・D席｜チケットレス割引'
    }
  ],

  days: [
    {
      num: 1,
      dateLabel: '5/3（土）東京→松本→新穂高→高山',
      items: [
        { time: '8:00', activity: '新宿発 <strong>あずさ5号</strong>' },
        { time: '10:37', activity: '松本駅 着 → レンタカーピックアップ' },
        { time: '11:00〜11:45', activity: '松本でランチ（山賊焼き・信州そば）' },
        { time: '12:00', activity: '松本 発 → 国道158号 西へ' },
        {
          time: '14:00',
          activity: '<strong>新穂高ロープウェイ</strong>',
          highlight: true,
          spot: {
            img: 'images/1.png',
            alt: '新穂高ロープウェイ',
            desc: '日本唯一の2階建てゴンドラで標高2,156mへ。山頂展望台から槍ヶ岳・西穂高岳など北アルプスの360度パノラマ。5月は残雪と新緑のコントラストが見事。滞在約1.5時間。',
            linkUrl: 'https://shinhotaka-ropeway.jp/',
            linkText: '\uD83D\uDCCD 公式サイト'
          }
        },
        { time: '15:30', activity: '新穂高 発' },
        { time: '17:15', activity: '飛騨高山 着' },
        {
          time: '夕方',
          activity: '<strong>古い町並み（さんまち通り）夕暮れ散策</strong>',
          highlight: true,
          spot: {
            img: 'images/2.jpg',
            alt: '古い町並み',
            desc: '江戸時代の城下町の面影を残すメインストリート。出格子の町家、造り酒屋、みたらし団子の香り。夕暮れ時は人通りが落ち着き風情ある雰囲気。',
            linkUrl: 'https://www.hidatakayama.or.jp/',
            linkText: '\uD83D\uDCCD 高山市観光サイト'
          }
        },
        { time: '夜', activity: '飛騨牛ディナー \uD83E\uDD69' }
      ],
      hotel: {
        name: 'ホテルアマネク飛騨高山',
        url: 'https://amanekhotels.jp/hidatakayama/'
      },
      mapUrl: 'https://www.google.com/maps/dir/松本駅/新穂高ロープウェイ/ホテルアマネク飛騨高山/'
    },
    {
      num: 2,
      dateLabel: '5/4（日）高山→白川郷→古い町並み',
      items: [
        { time: '〜8:30', activity: 'ホテル朝食' },
        { time: '9:00', activity: '高山 発' },
        {
          time: '10:00',
          activity: '<strong>白川郷</strong>',
          highlight: true,
          spot: {
            img: 'images/3.jpg',
            alt: '白川郷',
            desc: 'ユネスコ世界遺産の合掌造り集落。急勾配の茅葺き屋根が並ぶ日本の原風景。荻町城跡展望台から集落を一望。GW時期は田に水が張り合掌造りが映り込む絶景も。',
            linkUrl: 'https://shirakawa-go.gr.jp/',
            linkText: '\uD83D\uDCCD 白川郷観光協会'
          }
        },
        { time: '13:00', activity: '白川郷 発' },
        { time: '14:00', activity: '高山 着' },
        {
          time: '14:00〜16:00',
          activity: '<strong>古い町並み（さんまち通り）散策</strong><br>酒蔵試飲・みたらし団子・飛騨の工芸品・お土産探し',
          highlight: true
        },
        { time: '16:00', activity: 'チェックイン → 結の湯 \u2668\uFE0F' },
        { time: '夜', activity: '飛騨牛ディナー \uD83E\uDD69' }
      ],
      hotel: {
        name: '東急ステイ飛騨高山 結の湯',
        url: 'https://www.tokyustay.co.jp/hotel/HTM/'
      },
      mapUrl: 'https://www.google.com/maps/dir/ホテルアマネク飛騨高山/白川郷/東急ステイ飛騨高山+結の湯/'
    },
    {
      num: 3,
      dateLabel: '5/5（月・祝）朝市→鍾乳洞→奈良井→帰京',
      items: [
        { time: '7:00', activity: '起床、結の湯で朝風呂 \u2668\uFE0F' },
        {
          time: '7:30〜8:00',
          activity: '<strong>宮川朝市＋古い町並み朝の散策</strong>',
          highlight: true,
          spot: {
            img: 'images/4.jpg',
            alt: '宮川朝市',
            desc: '宮川沿いに並ぶ飛騨高山の朝市。地元のおばちゃんが売る山菜・漬物・手作り味噌。赤かぶ漬けの試食、五平餅の食べ歩き。ホテルから徒歩5分。7:00〜12:00。',
            linkUrl: 'http://www.asaichi.net/',
            linkText: '\uD83D\uDCCD 宮川朝市公式'
          }
        },
        { time: '8:30', activity: 'ホテル朝食' },
        { time: '9:00', activity: 'チェックアウト、高山 発' },
        {
          time: '9:30',
          activity: '<strong>飛騨大鍾乳洞</strong>',
          highlight: true,
          spot: {
            img: 'images/5.jpg',
            alt: '飛騨大鍾乳洞',
            desc: '全長約800m、洞内温度15℃の神秘的な地下世界。数十万年かけて形成された鍾乳石がライトアップ。併設の大橋コレクション館も見応えあり。見学約1時間。',
            linkUrl: 'https://www.syonyudo.com/',
            linkText: '\uD83D\uDCCD 公式サイト'
          }
        },
        { time: '10:30', activity: '鍾乳洞 発 → 安房トンネル経由' },
        {
          time: '12:30',
          activity: '<strong>道の駅 風穴の里</strong>（休憩・軽食 約30分）',
          highlight: true,
          spot: {
            desc: '国道158号沿い、梓川渓谷を望む休憩スポット。地元の山菜おやきや信州そばが名物。',
            linkUrl: 'https://www.fu-ketsu.com/',
            linkText: '\uD83D\uDCCD 公式サイト'
          }
        },
        { time: '13:00', activity: '出発' },
        {
          time: '14:00',
          activity: '<strong>奈良井宿</strong>',
          highlight: true,
          spot: {
            img: 'images/6.jpg',
            alt: '奈良井宿',
            desc: '中山道六十九次のうち最も栄えた宿場町「奈良井千軒」。約1kmの宿場通りに江戸時代の町家が連なる。木曽漆器や檜細工のお土産、蕎麦や五平餅も。散策約1.5時間。',
            linkUrl: 'https://www.naraijuku.com/',
            linkText: '\uD83D\uDCCD 公式サイト'
          }
        },
        { time: '15:30', activity: '奈良井 発' },
        { time: '16:00', activity: '塩尻駅 着 → レンタカー返却' },
        { time: '17:10', activity: '<strong>塩尻発 あずさ84号</strong>', highlight: true },
        { time: '19:59', activity: '新宿着 \uD83C\uDFE0', highlight: true }
      ],
      mapUrl: 'https://www.google.com/maps/dir/東急ステイ飛騨高山+結の湯/飛騨大鍾乳洞/道の駅+風穴の里/奈良井宿/塩尻駅/'
    }
  ],

  summary: [
    { icon: '\uD83D\uDEA0', name: '新穂高ロープウェイ', date: '5/3 午後' },
    { icon: '\uD83C\uDFD8\uFE0F', name: '古い町並み（さんまち通り）', date: '5/3夕・5/4午後・5/5朝' },
    { icon: '\uD83C\uDFD4\uFE0F', name: '白川郷（合掌造り）', date: '5/4 午前' },
    { icon: '\u2668\uFE0F', name: '結の湯（温泉）', date: '5/4夜・5/5朝' },
    { icon: '\uD83D\uDED2', name: '宮川朝市', date: '5/5 朝' },
    { icon: '\uD83D\uDD73\uFE0F', name: '飛騨大鍾乳洞', date: '5/5 午前' },
    { icon: '\uD83C\uDD7F\uFE0F', name: '道の駅 風穴の里', date: '5/5 昼' },
    { icon: '\uD83C\uDFDA\uFE0F', name: '奈良井宿', date: '5/5 午後' }
  ],

  notes: [
    '<strong>新穂高ロープウェイ</strong>：公式サイトで運行状況を事前確認、WEB乗車券推奨',
    '<strong>白川郷</strong>：駐車場（せせらぎ公園）はGW中9時台で満車の可能性あり',
    '<strong>5/5の塩尻17:10発に間に合わせるのが最重要</strong>',
    '沢渡〜松本の158号渋滞が酷い場合 → 松本IC〜塩尻IC長野道でリカバリー',
    '万が一遅れたら奈良井宿の散策を1時間程度に短縮',
    '飛騨大鍾乳洞・道の駅風穴の里：5/5月曜は営業（木曜定休）'
  ]
};
