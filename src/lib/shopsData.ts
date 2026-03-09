export interface ShopData {
    id: string;
    slug: string;
    name: string;
    region: string;
    address: string;
    mapQuery: string;
    access: string;
    hours: string;
    machines: number;
    description: string;
    features: string[];
}

export const SHOPS_DATA: ShopData[] = [
    {
        id: "harajuku",
        slug: "tokyo-harajuku",
        name: "JUST TAN 24 東京原宿店",
        region: "東京都",
        address: "東京都渋谷区神宮前１丁目７−６ 白ゆり荘 1C",
        mapQuery: "東京都渋谷区神宮前1丁目7-6+白ゆり荘",
        access: "JR山手線「原宿駅」竹下口 徒歩3分 / 東京メトロ「明治神宮前駅」徒歩5分",
        hours: "24時間営業・年中無休",
        machines: 1,
        description: "原宿・表参道エリアからのアクセス抜群。ショッピングや仕事帰りに、24時間いつでも本格的なセルフ日焼けが可能です。",
        features: ["駅近", "完全個室", "24時間営業", "SUN SHOWER V6導入"],
    },
    {
        id: "juso",
        slug: "osaka-juso",
        name: "JUST TAN 24 大阪十三店",
        region: "大阪府",
        address: "大阪府大阪市淀川区十三本町2-10-11 カーサトレディーチ108号室",
        mapQuery: "大阪府大阪市淀川区十三本町2-10-11",
        access: "阪急神戸線・宝塚線・京都線「十三駅」西口 徒歩4分",
        hours: "24時間営業・年中無休",
        machines: 1,
        description: "十三駅から徒歩圏内の好立地。梅田方面からのアクセスも良く、関西のコンテスト出場者から日常使いまで幅広くご利用いただいています。",
        features: ["駅近", "完全個室", "24時間営業", "SUN SHOWER V6導入"],
    },
    {
        id: "nagaoka",
        slug: "niigata-nagaoka",
        name: "JUST TAN 24 新潟長岡店",
        region: "新潟県",
        address: "新潟県長岡市西津町3805-3",
        mapQuery: "新潟県長岡市西津町3805-3",
        access: "長岡インターから車で約10分 / 駐車場完備",
        hours: "24時間営業・年中無休",
        machines: 1,
        description: "新潟県長岡市における本格派24時間セルフタンニングサロン。車での来店に対応し、ライフスタイルに合わせていつでも手軽に日焼けができます。",
        features: ["駐車場完備", "完全個室", "24時間営業", "SUN SHOWER V6導入"],
    },
    {
        id: "takasaki",
        slug: "gunma-takasaki",
        name: "JUST TAN 24 群馬高崎店",
        region: "群馬県",
        address: "群馬県高崎市飯塚町381-1 北棟106",
        mapQuery: "群馬県高崎市飯塚町381-1",
        access: "JR「高崎問屋町駅」から車で約5分 / 駐車場完備",
        hours: "24時間営業・年中無休",
        machines: 1,
        description: "高崎市エリア初級者からプロまで利用できる高性能マシンを完備。24時間無人で気兼ねなく、快適なタンニングライフを応援します。",
        features: ["駐車場完備", "完全個室", "24時間営業", "SUN SHOWER V6導入"],
    }
];
