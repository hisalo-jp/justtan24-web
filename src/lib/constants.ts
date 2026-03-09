// ============================================================
// JustTan24 定数データ
// 金額・住所・URL等のハードコーディングを防ぐための一元管理ファイル
// ============================================================

// --- サイト基本情報 ---
export const SITE = {
  name: "JUST TAN 24",
  tagline: "日焼けのサブスク",
  description:
    "JustTan24は24時間営業の無人セルフ日焼けサロンです。LINE予約で待ち時間ゼロ。業界最強マシンSUN SHOWER V6で5分から本格タンニング。月額5,980円〜のサブスクプランでお得に通えます。",
  url: "https://justtan24.com",
  ctaUrl: "https://lstep.app/PxtgZg4",
  ctaText: "LINEで予約する",
  company: {
    name: "株式会社ratherbe",
    representative: "村上直也",
  },
} as const;

// --- ナビゲーション ---
export const NAV_ITEMS = [
  { label: "JustTan24とは", href: "/#about" },
  { label: "料金", href: "/#pricing" },
  { label: "マシン", href: "/#machine" },
  { label: "店舗一覧", href: "/#shops" },
  { label: "ブログ", href: "/blog" },
] as const;

// --- ヒーローセクション ---
export const HERO = {
  superText: "ワンランク上の肌へ",
  mainCopy: "定額制\n日焼けサロン",
  subCopy:
    "自分自身が使い続けたいと思う日焼けサロンを作りました",
  badges: [
    { label: "サブスク制", sub: "満足いくまで利用" },
    { label: "明朗会計", sub: "追加料金なし" },
    { label: "24時間", sub: "365日いつでも利用可能" },
    { label: "待ち時間なし", sub: "予約システム完備" },
  ],
  stats: [
    { number: 99, suffix: "%", label: "以上の満足度" },
    { number: 80, suffix: "%", label: "の人が継続で入会" },
  ],
} as const;

// --- 3つの数字 ---
export const KEY_NUMBERS = [
  {
    number: "5",
    unit: "分",
    label: "で焼ける",
    description: "業界最強マシンだから驚くほど短時間",
  },
  {
    number: "5,980",
    unit: "円〜/月",
    label: "サブスク",
    description: "通い放題の定額プランで圧倒的コスパ",
  },
  {
    number: "24",
    unit: "時間",
    label: "365日営業",
    description: "完全無人だからいつでも利用可能",
  },
] as const;

// --- ペルソナ別タブ ---
export const PERSONA_TABS = [
  {
    id: "beginner",
    label: "初めての方",
    heading: "初めてでも安心。\n無人だから気軽に始められる",
    points: [
      {
        title: "段階的に焼ける安心設計",
        description:
          "最初は2〜3分から。肌の状態を見ながら徐々に時間を延ばしていくので、サンバーン（ヤケド）の心配がありません。",
      },
      {
        title: "使い方はシンプル3ステップ",
        description:
          "QRコードでドアを開けて、ボタンを押すだけ。難しい操作は一切ありません。",
      },
      {
        title: "完全無人だから気楽",
        description:
          "スタッフに肌を見られる心配ゼロ。人目を気にせず、自分のペースでタンニングを始められます。",
      },
      {
        title: "スタンディング式で焼きムラなし",
        description:
          "立ったまま全方向から照射されるので、ベッド型のような焼きムラが起きません。",
      },
    ],
    ctaText: "まずは体験してみる",
  },
  {
    id: "contest",
    label: "コンテスト・大会",
    heading: "日本トップボディビルダーも通う\n最強マシン",
    points: [
      {
        title: "SUN SHOWER V6の圧倒的パワー",
        description:
          "通常マシンの4倍の威力。短時間でムラなく、大会に映えるディープな仕上がりが可能です。",
      },
      {
        title: "大会に向けたスケジュール管理",
        description:
          "大会2ヶ月前から計画的にタンニング。LINE予約で自分のスケジュールに合わせて通えます。",
      },
      {
        title: "プロ選手の支持",
        description:
          "フィジーク・ボディビル・フィットネス大会に出場する選手が多数利用。15分プランで集中的に仕上げられます。",
      },
      {
        title: "サブスクで大幅コストダウン",
        description:
          "大会準備の日焼けは月3万円以上かかることも。サブスクなら月10,980円で通い放題です。",
      },
    ],
    ctaText: "大会に向けて始める",
  },
  {
    id: "beauty",
    label: "美容・健康",
    heading: "健康的な肌色で、\n自信のある毎日を",
    points: [
      {
        title: "ナチュラルな小麦肌",
        description:
          "短時間の照射で自然な肌色に。やりすぎない、上品な仕上がりをコントロールできます。",
      },
      {
        title: "ビタミンD生成で体の内側から健康に",
        description:
          "紫外線を浴びることで体内でビタミンDが生成され、骨の健康や免疫力の維持に役立ちます。",
      },
      {
        title: "完全個室で女性も安心",
        description:
          "完全無人・完全個室なので、着替えやメイク直しも人目を気にせずゆっくりできます。",
      },
      {
        title: "セロトニン分泌でリフレッシュ",
        description:
          "光を浴びることで「幸せホルモン」セロトニンの分泌が促され、気分のリフレッシュ効果も期待できます。",
      },
    ],
    ctaText: "美肌ケアを始める",
  },
  {
    id: "skin",
    label: "お肌のお悩み",
    heading: "紫外線の力を、\n肌の味方に",
    subHeading:
      "光線療法の考え方に基づき、UVBを活用したセルフケアの選択肢をご提供します",
    points: [
      {
        title: "光線療法の歴史と根拠",
        description:
          "アトピー性皮膚炎や尋常性乾癬に対する紫外線療法（光線療法）は、医療の現場でも確立された治療法です。UVBの照射が症状の緩和に有効とされ、古くから活用されてきました。",
      },
      {
        title: "ビタミンDと免疫調整",
        description:
          "UVBを浴びることで体内のビタミンD生成が促進され、免疫バランスの調整に寄与すると考えられています。日照時間が短い地域では特に紫外線不足が課題とされています。",
      },
      {
        title: "対象となるお悩み",
        description:
          "アトピー性皮膚炎、尋常性乾癬、円形脱毛症などでお悩みの方にとって、タンニングマシンの利用はセルフケアの一つの選択肢になり得ます。",
      },
      {
        title: "完全無人だから肌の状態を気にせず利用可能",
        description:
          "スタッフに肌の状態を見られる心配がありません。完全無人・完全個室だから、お肌のコンディションを気にすることなくご利用いただけます。",
      },
    ],
    disclaimer:
      "※ ご利用の際は、必ず主治医にご相談の上でご判断ください。当サービスは医療行為ではありません。症状の治療を目的としたものではなく、セルフケアの一環としてご利用いただくものです。",
    ctaText: "まずは主治医にご相談の上、お試しください",
  },
  {
    id: "maintenance",
    label: "日常メンテナンス",
    heading: "月5,980円で、\n365日キレイな肌色をキープ",
    points: [
      {
        title: "サブスクだから圧倒的にお得",
        description:
          "都度払いだと月24,000円かかる日焼けが、サブスクなら月5,980円から。通えば通うほどお得です。",
      },
      {
        title: "仕事帰りに5分で完了",
        description:
          "24時間営業だから、深夜でも早朝でもOK。5分のタンニングをライフスタイルに組み込めます。",
      },
      {
        title: "予約で待ち時間ゼロ",
        description:
          "LINEから簡単予約。指定した時間に行くだけだから、忙しい毎日でもストレスフリーで通えます。",
      },
      {
        title: "日焼けはインフラ",
        description:
          "通い続けることで維持できる日焼け肌は、まさに携帯料金と同じ「インフラ」。だからこそサブスクが最適解です。",
      },
    ],
    ctaText: "サブスクで始める",
  },
] as const;

// --- 選ばれる4つの理由 ---
export const REASONS = [
  {
    number: "01",
    title: "安価なサブスクで満足いくまで利用",
    description:
      "1回約3,000円を週2回通うと月24,000円。しかし通わなくなると白くなっていく…。通い続けなければならない日焼けはまるで携帯料金と同じ「インフラ」。だからこそサブスクで月5,980円〜という価格を実現しました。",
    icon: "wallet",
  },
  {
    number: "02",
    title: "プロ仕様の超強力マシンだから5分で焼ける",
    description:
      "日本トップボディビルダーも愛用する業界最強のタンニングマシン「SUN SHOWER V6」を使用。通常マシンの4倍の威力で、驚くほど短時間でしっかり黒くすることが可能です。",
    icon: "zap",
  },
  {
    number: "03",
    title: "24時間365日いつでも利用可能",
    description:
      "JUST TAN 24は完全無人の日焼けサロン。すべてをシステム化しているため、24時間365日営業しています。ご自身のライフスタイルに合わせたタンニングをお楽しみください。",
    icon: "clock",
  },
  {
    number: "04",
    title: "予約システム完備で待ち時間なし",
    description:
      "これまでの日焼けサロンは予約不可、もしくは電話予約でした。JUST TAN 24ではLINEから予約ができるので、待ち時間なくスムーズにご利用いただけます。",
    icon: "calendar-check",
  },
] as const;

// --- マシン情報 ---
export const MACHINE = {
  name: "SUN SHOWER V6",
  type: "スタンディング式（タテ型）",
  wattage: "9,900W",
  lamps: "48本（200Wランプ）",
  maxTime: "15分（メーカー推奨上限）",
  features: [
    { label: "出力", value: "通常マシンの4倍", icon: "zap" },
    { label: "効率", value: "5分で通常20分相当", icon: "timer" },
    { label: "タイプ", value: "スタンディング式", icon: "user" },
    { label: "照射", value: "全方向均一照射", icon: "sun" },
  ],
  description:
    "国内最強のモンスタースペック。200Wランプを48本搭載し、合計9,900Wの圧倒的パワーで新感覚の焼き感を実現します。",
} as const;

// --- 競合比較 ---
export const COMPARISON = {
  heading: "一般的な日焼けサロンとの比較",
  items: [
    {
      label: "1回あたりの料金",
      competitor: "約3,000円",
      justtan: "実質299円〜",
      justTanNote: "※サブスク月20回利用時",
      highlight: true,
    },
    {
      label: "月額コスト（週2回）",
      competitor: "約24,000円",
      justtan: "5,980円〜",
      highlight: true,
    },
    {
      label: "マシン出力",
      competitor: "標準（20分必要）",
      justtan: "4倍の威力（5分）",
      highlight: false,
    },
    {
      label: "営業時間",
      competitor: "10:00〜22:00が多い",
      justtan: "24時間365日",
      highlight: false,
    },
    {
      label: "予約方法",
      competitor: "電話 or 予約不可",
      justtan: "LINE予約",
      highlight: false,
    },
    {
      label: "プライバシー",
      competitor: "スタッフ対応あり",
      justtan: "完全無人・完全個室",
      highlight: false,
    },
  ],
} as const;

// --- 料金プラン ---
export const PRICING_PLANS = [
  {
    id: "starter",
    name: "スターター",
    duration: "5分",
    monthlyPrice: 5980,
    monthlyPriceDisplay: "5,980",
    visitorPrice: 1200,
    visitorPriceDisplay: "1,200",
    registrationFee: 3000,
    registrationFeeDisplay: "3,000",
    recommended: false,
    description: "日焼け初心者やメンテナンスに最適",
  },
  {
    id: "advance",
    name: "アドバンス",
    duration: "10分",
    monthlyPrice: 8980,
    monthlyPriceDisplay: "8,980",
    visitorPrice: 1800,
    visitorPriceDisplay: "1,800",
    registrationFee: 3000,
    registrationFeeDisplay: "3,000",
    recommended: true,
    description: "しっかり焼きたい方に一番人気",
  },
  {
    id: "professional",
    name: "プロフェッショナル",
    duration: "15分",
    monthlyPrice: 10980,
    monthlyPriceDisplay: "10,980",
    visitorPrice: 2400,
    visitorPriceDisplay: "2,400",
    registrationFee: 3000,
    registrationFeeDisplay: "3,000",
    recommended: false,
    description: "大会出場者・プロ仕様の本格派",
  },
] as const;

// --- ご利用ステップ ---
export const STEPS = [
  {
    number: "01",
    title: "LINEでお問い合わせ",
    description: "LINE公式を友だち追加し、申込ボタンをタップ！",
    icon: "message-circle",
  },
  {
    number: "02",
    title: "サブスク申込＆決済",
    description: "申込み画面でプランとクレジットカード情報等を登録",
    icon: "credit-card",
  },
  {
    number: "03",
    title: "すぐに始めよう",
    description:
      "マイページから予約して店舗へ。QRコードをマシンにかざしてタンニング！",
    icon: "qr-code",
  },
] as const;

// --- お客様の声 ---
export const REVIEWS = [
  {
    id: "review-1",
    name: "HAGANE様",
    role: "パーソナルジム経営",
    plan: "10分プラン",
    text: "これまではコンテストに向け、月3万円ほどかけて日焼けサロンに通っていました。本来は年中日焼け肌の方が職業上見栄えが良いのですが、年中通うには金額的に難しかったです。しかし、このサブスクプランだと、その問題が解消されるので大変ありがたい！マシンも強力なので短時間でしっかり黒くすることができとても重宝しています。",
  },
  {
    id: "review-2",
    name: "Ayaka様",
    role: "アーティスト",
    plan: "5分プラン",
    text: "これまでベッド式のマシンで焼きムラができてしまったことがあったのですが、JUST TAN 24はスタンディング式なので全身均等に綺麗に焼くことができています。また、5分で焼けるという点、ネット予約で自分のスケジュールに合わせて通えるという点でタイムパフォーマンスがとても高いと感じています。",
  },
] as const;

// --- 店舗情報 ---
export const STORES = [
  {
    id: "harajuku",
    name: "東京・原宿店",
    address: "東京都渋谷区神宮前１丁目７−６ 白ゆり荘 1C",
    mapQuery: "東京都渋谷区神宮前1丁目7-6+白ゆり荘",
  },
  {
    id: "juso",
    name: "大阪・十三店",
    address: "大阪府大阪市淀川区十三本町2-10-11 カーサトレディーチ108号室",
    mapQuery: "大阪府大阪市淀川区十三本町2-10-11",
  },
  {
    id: "nagaoka",
    name: "新潟・長岡店",
    address: "新潟県長岡市西津町3805-3",
    mapQuery: "新潟県長岡市西津町3805-3",
  },
  {
    id: "takasaki",
    name: "群馬・高崎店",
    address: "群馬県高崎市飯塚町381-1 北棟106",
    mapQuery: "群馬県高崎市飯塚町381-1",
  },
] as const;

// --- FAQ ---
export const FAQ_ITEMS = [
  {
    question: "まずは試しに利用することは可能ですか？",
    answer:
      "ビジターとしてご利用いただくことが可能です。まずは一度、短時間で焼ける超強力マシンとシステム化された弊店をお試しください。",
  },
  {
    question: "サブスクプランで途中でコースを変更することは可能ですか？",
    answer:
      "日割りでの変更は承っておりませんので、次回更新日からの適用となります。",
  },
  {
    question:
      "ボディビルコンテストに出場予定ですが何分プランが良いでしょうか？",
    answer:
      "コンテスト出場の方ですと15分のプランをご契約される方が多いです。オフシーズンですと、男性は10分プラン、女性だと5分プランを選ばれるケースが多いのでご参考になれば幸いです。",
  },
  {
    question: "どのように通えばキレイに焼けますか？",
    answer:
      "サンバーン（いきなり長時間入ってヤケドすること）をしないことが大切です。直近1カ月以上タンニングマシンに入っておられない場合はまず2〜3分でお試しされるのが良いです。その後1日間隔をあけながら、3分→4分→5分→6分というように徐々に日焼け時間を延ばしていくとヤケドすることなくムラのないキレイな肌に仕上げることができます。",
  },
  {
    question: "申し込みをするにはどうすればいいですか？",
    answer:
      "LINEを友だち追加していただき、申し込みをしてください。",
  },
  {
    question: "支払い方法は何がありますか？",
    answer:
      "クレジットカードのみのお取り扱いとなっております。記載金額は全て税込です。",
  },
] as const;

// --- 代表挨拶 ---
export const REPRESENTATIVE = {
  name: "村上直也",
  title: "JUST TAN 24 代表",
  message:
    "「ずっと日焼け肌でいたい」「でも費用は抑えたい」——自分自身が使い続けたいサービスを考え、行き着いた答えが\u201C日焼けのサブスク\u201Dでした。JUST TAN 24では、令和に相応しいビジネスモデルで、誰しもが通い続けられる日焼け体験を実現します。",
} as const;
