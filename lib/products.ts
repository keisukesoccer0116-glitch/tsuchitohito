export type Product = {
  id: string;
  name: string;
  price: number;
  origin: string;
  category: string;
  description: string;
  maxQuantity?: number;
  images: string[];

  // 商品仕様
  size: string;

  // 使用可否
  oven: boolean;
  microwave: boolean;
  dishwasher: boolean;
  directFire: boolean;
};

export const products: Product[] = [
 {
    id: "mug-a-001",
    name: "マグカップ（窯変白）",
    price: 2400,
    origin: "益子焼（山口慶祐）",
    category: "湯呑・カップ",
    description:
      "コーヒーはもちろん、紅茶などにも。白は全ての色を受け止めます。",
    maxQuantity: 2,

    size: "直径9.5cm × 高さ7cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/mug-a-001.jpg",
      "/products/mug-a-001-1.jpg",
      "/products/mug-a-001-2.jpg",
      "/products/mug-a-001-3.jpg",
    ],
  },
  {
    id: "mug-b-001",
    name: "マグカップ大（窯変白）",
    price: 2800,
    origin: "益子焼（山口慶祐）",
    category: "湯呑・カップ",
    description:
      "カフェオレや牛乳など、たっぷり飲みたいときに",
    maxQuantity: 2,

    size: "直径10cm × 高さ10cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/mug-b-001.jpg",
      "/products/mug-b-001-1.jpg",
      "/products/mug-b-001-2.jpg",
      "/products/mug-b-001-3.jpg",
    ],
  },

  {
    id: "rockcup-001",
    name: "ロックカップ・湯呑（黒）",
    price: 2200,
    origin: "益子焼（山口慶祐）",
    category: "湯呑・カップ",
    description:
      "小さめのカップです。暖かいものでも冷たいものでも色々なシーンで利用できます。",
    maxQuantity: 4,

    size: "直径9cm × 高さ6.5cm",
    oven: false,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/rockcup-001.jpg",
      "/products/rockcup-001-1.jpg",
      "/products/rockcup-001-2.jpg",
      "/products/rockcup-001-4.jpg",
    ],
  },

  {
    id: "rockcupwhite-001",
    name: "ロックカップ・湯呑（白）",
    price: 2200,
    origin: "益子焼（山口慶祐）",
    category: "湯呑・カップ",
    description:
      "小さめのカップです。暖かいものでも冷たいものでも色々なシーンで利用できます。",
    maxQuantity: 4,

    size: "直径9cm × 高さ6.5cm",
    oven: false,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/rockcupwhite-001.jpg",
      "/products/rockcupwhite-001-1.jpg",
      "/products/rockcupwhite-001-2.jpg",
      "/products/rockcupwhite-001-4.jpg",
    ],
  },
{
    id: "tonsui-001",
    name: "とんすい（鍋取り皿）",
    price: 2400,
    origin: "益子焼（山口慶祐）",
    category: "飯碗・丼",
    description:
      "鍋やすき焼きなどの取り皿用に",
    maxQuantity: 3,

    size: "直径14.5cm × 高さ5.5cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/tonsui-001.jpg",
      "/products/tonsui-001-1.jpg",
      "/products/tonsui-001-2.jpg",
      "/products/tonsui-001-3.jpg",
    ],
  },
  {
    id: "meshiwan-flat-001",
    name: "飯碗（大きめ・平形）",
    price: 2200,
    origin: "益子焼（山口慶祐）",
    category: "飯碗・丼",
    description:
      "白いごはんが引き立つ黒釉。開いた形は、卵かけごはんが食べやすい。また他にも何かを盛れるように少し大きめの飯碗です。",
    maxQuantity: 1,

    size: "直径15.5cm × 高さ6.5cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/meshiwan-flat-001.jpg",
      "/products/meshiwan-flat-001-1.jpg",
      "/products/meshiwan-flat-001-2.jpg",
      "/products/meshiwan-flat-001-3.jpg",
      "/products/meshiwan-flat-001-4.jpg",
    ],
  },

  {
    id: "meshiwan-bowl-001",
    name: "飯碗（小さめ・椀形）",
    price: 2000,
    origin: "益子焼（山口慶祐）",
    category: "飯碗・丼",
    description:
      "おわん型の飯碗、小さめのサイズが好みの方へ",
    maxQuantity: 5,

    size: "直径11.5cm × 高さ5.5cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/meshiwan-bowl-001.jpg",
      "/products/meshiwan-bowl-001-1.jpg",
      "/products/meshiwan-bowl-001-2.jpg",
      "/products/meshiwan-bowl-001-3.jpg",
      "/products/meshiwan-bowl-001-4.jpg",
    ],
  },
{
    id: "chubachi-hiiro-001",
    name: "小どんぶり（緋色）",
    price: 3300,
    origin: "益子焼（山口慶祐）",
    category: "鉢・ボウル",
    description:
      "益子の土が見える緋色の刷毛目を施しました",
    maxQuantity: 3,

    size: "直径15cm × 高さ6.5cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/chubachi-hiiro-001.jpg",
      "/products/chubachi-hiiro-001-1.jpg",
      "/products/chubachi-hiiro-001-2.jpg",
      "/products/chubachi-hiiro-001-3.jpg",
    ],
  },
  {
    id: "chubachiao-001",
    name: "中鉢（青霞）",
    price: 3300,
    origin: "益子焼（山口慶祐）",
    category: "鉢・ボウル",
    description:
      "何でも乗せられる器を目指しました。",
    maxQuantity: 2,

    size: "直径18cm × 高さ6.5cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/chubachiao-001.jpg",
      "/products/chubachiao-001-1.jpg",
      "/products/chubachiao-001-2.jpg",
      "/products/chubachiao-001-3.jpg",
      "/products/chubachiao-001-4.jpg",
    ],
  },
{
    id: "chubachihakusui-001",
    name: "中鉢（白翠）",
    price: 3300,
    origin: "益子焼（山口慶祐）",
    category: "鉢・ボウル",
    description:
      "何でも乗せられる器を目指しました。",
    maxQuantity: 2,

    size: "直径18cm × 高さ6.5cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/chubachihakusui-001.jpg",
      "/products/chubachihakusui-001-1.jpg",
      "/products/chubachihakusui-001-2.jpg",
      "/products/chubachihakusui-001-3.jpg",
      "/products/chubachihakusui-001-4.jpg",
    ],
  },
  
  {
    id: "square-small-001",
    name: "角皿（小）",
    price: 1100,
    origin: "益子焼（山口慶祐）",
    category: "皿・プレート",
    description:
      "お漬物やちょっとしたものを盛るときに重宝します。",
    maxQuantity: 4,

    size: "約9cm × 6.5cm × 高さ2.5cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/square-small-001.jpg",
      "/products/square-small-001-1.jpg",
      "/products/square-small-001-2.jpg",
      "/products/square-small-001-3.jpg",
    ],
  },

  {
    id: "square-medium-001",
    name: "角皿",
    price: 3300,
    origin: "益子焼（山口慶祐）",
    category: "皿・プレート",
    description:
      "切り身魚やカプレーゼなど趣向を変えてたまには長方形の器を。",
    maxQuantity: 1,

    size: "約21cm × 12cm × 高さ2.5cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/square-medium-001.jpg",
      "/products/square-medium-001-1.jpg",
      "/products/square-medium-001-2.jpg",
      "/products/square-medium-001-3.jpg",
      "/products/square-medium-001-4.jpg",
    ],
  },

  {
    id: "plate-medium-001",
    name: "取り皿",
    price: 2200,
    origin: "益子焼（山口慶祐）",
    category: "皿・プレート",
    description:
      "料理を取り分けるのはもちろん、前菜やお菓子を盛る一皿としても使いやすいサイズ。",
    maxQuantity: 2,

    size: "直径21cm × 高さ3.5cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/plate-medium-001.jpg",
      "/products/plate-medium-001-1.jpg",
      "/products/plate-medium-001-2.jpg",
      "/products/plate-medium-001-3.jpg",
      "/products/plate-medium-001-4.jpg",
    ],
  },
  
  {
    id: "cake-large-001",
    name: "平らな器（大）",
    price: 5500,
    origin: "益子焼（山口慶祐）",
    category: "皿・プレート",
    description:
      "まったいらな器です。ホールケーキを盛るイメージで作りました。パンや焼き菓子などを飾るときにいいかもしれません。",
    maxQuantity: 1,

    size: "直径27cm × 高さ1.5cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/cake-large-001.jpg",
      "/products/cake-large-001-1.jpg",
      "/products/cake-large-001-2.jpg",
      "/products/cake-large-001-3.jpg",
      "/products/cake-large-001-4.jpg",
    ],
  },
{
    id: "pastaao-001",
    name: "パスタ皿・カレー皿（青霞）",
    price: 4400,
    origin: "益子焼（山口慶祐）",
    category: "鉢・ボウル",
    description:
      "パスタやカレーなどのメイン料理とともに。煮物などのシェア料理にも。",
    maxQuantity: 1,

    size: "直径24cm × 高さ7cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/pastaao-001.jpg",
      "/products/pastaao-001-1.jpg",
      "/products/pastaao-001-2.jpg",
      "/products/pastaao-001-3.jpg",
    ],
  },


  {
    id: "plate-large-001",
    name: "大皿（リム皿）",
    price: 4400,
    origin: "益子焼（山口慶祐）",
    category: "皿・プレート",
    description:
      "メイン料理、ワンプレート料理、何かをシェアする時の大皿としても重宝します。",
    maxQuantity: 1,

    size: "直径27cm × 高さ2cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/plate-large-001.jpg",
      "/products/plate-large-001-1.jpg",
      "/products/plate-large-001-2.jpg",
      "/products/plate-large-001-4.jpg",
    ],
  },
  {
    id: "owan-white-001",
    name: "中鉢（貫入白色）",
    price: 3300,
    origin: "益子焼（山口慶祐）",
    category: "鉢・ボウル",
    description:
      "亀甲状に貫入が入っております。使うほどに少しずつ表情が変化していきます。器を育てる、その景色をお楽しみください。開いた形で使いやすく、ほどよい深さがあり、サラダや煮物やスープ料理にも合います。",
    maxQuantity: 1,

    size: "直径15.5cm × 高さ6.5cm",
    oven: false,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/owan-white-001.jpg",
      "/products/owan-white-001-1.jpg",
      "/products/owan-white-001-2.jpg",
      "/products/owan-white-001-3.jpg",
      "/products/owan-white-001-4.jpg",
    ],
  },


  {
    id: "gratin-black-001",
    name: "グラタン皿（黒）",
    price: 3300,
    origin: "益子焼（山口慶祐）",
    category: "鉢・ボウル",
    description:
      "オーブン料理をそのまま食卓へ運べるグラタン皿。グラタンやドリアはもちろん、焼き野菜やオーブン料理にも。熱々の料理と器の表情を一緒に楽しめます。",
    maxQuantity: 2,

    size: "直径14cm × 高さ5.5cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/gratin-black-001.jpg",
      "/products/gratin-black-001-1.jpg",
      "/products/gratin-black-001-2.jpg",
      "/products/gratin-black-001-3.jpg",
      "/products/gratin-black-001-4.jpg",
    ],
  },

  {
    id: "gratin-white-001",
    name: "グラタン皿（白）",
    price: 3300,
    origin: "益子焼（山口慶祐）",
    category: "鉢・ボウル",
    description:
      "オーブン料理をそのまま食卓へ運べるグラタン皿。グラタンやドリアはもちろん、焼き野菜やオーブン料理にも。熱々の料理と器の表情を一緒に楽しめます。",
    maxQuantity: 1,

    size: "直径14cm × 高さ6cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/gratin-white-001.jpg",
      "/products/gratin-white-001-1.jpg",
      "/products/gratin-white-001-2.jpg",
      "/products/gratin-white-001-3.jpg",
      "/products/gratin-white-001-4.jpg",
    ],
  },

  {
    id: "choko-a-001",
    name: "おちょこ（黒色）",
    price: 1500,
    origin: "益子焼（山口慶祐）",
    category: "その他",
    description:
      "日本酒もさらに美味しく味わえます",
    maxQuantity: 1,

    size: "直径10cm × 高さ4cm",
    oven: false,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/choko-a-001.jpg",
      "/products/choko-a-001-1.jpg",
      "/products/choko-a-001-2.jpg",
    ],
  },

 {
    id: "choko-b-001",
    name: "おちょこ（翡翠色）",
    price: 2200,
    origin: "益子焼（山口慶祐）",
    category: "その他",
    description:
      "日本酒もさらに美味しく味わえます",
    maxQuantity: 2,

    size: "直径10cm × 高さ4cm",
    oven: false,
    microwave: false,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/choko-b-001.jpg",
      "/products/choko-b-001-1.jpg",
      "/products/choko-b-001-2.jpg",
    ],
  },

  {
  id: "katakuchi-b-001",
    name: "片口（白）",
    price: 2800,
    origin: "益子焼（山口慶祐）",
    category: "その他",
    description:
      "日本酒は、酒瓶から注ぐより片口から注ぐと気持ちが高まります。もちろんオリジナルのドレッシングを注ぐ時にも重宝します。",
    maxQuantity: 1,

    size: "15cm × 11cm  × 高さ7.5cm",
    oven: false,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/katakuchi-b-001.jpg",
      "/products/katakuchi-b-001-1.jpg",
      "/products/katakuchi-b-001-2.jpg",
    ],
  },

  {
  id: "katakuchi-a-001",
    name: "片口（黒）",
    price: 2800,
    origin: "益子焼（山口慶祐）",
    category: "その他",
    description:
      "日本酒は、酒瓶から注ぐより片口から注ぐと気持ちが高まります。もちろんオリジナルのドレッシングを注ぐ時にも重宝します。",
    maxQuantity: 1,

    size: "15cm × 11cm  × 高さ7.5cm",
    oven: false,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/katakuchi-a-001.jpg",
      "/products/katakuchi-a-001-1.jpg",
      "/products/katakuchi-a-001-2.jpg",
    ],
  },
{
    id: "flower-pink-a-001",
    name: "花器つぼみ型（薄ピンク）",
    price: 6600,
    origin: "益子焼（山口慶祐）",
    category: "花器",
    description:
      "束でお花を生けたいときに。※長時間水を入れたままにすると滲みることがあります。花台や敷物をご利用ください。",
    maxQuantity: 1,

    size: "上部直径7cm × 高さ25cm",
    oven: false,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/flower-pink-a-001.jpg",
      "/products/flower-pink-a-001-1.jpg",
      "/products/flower-pink-a-001-2.jpg",
    ],
  },
  {
    id: "flower-pink-b-001",
    name: "花器鶴首（薄ピンク）",
    price: 5500,
    origin: "益子焼（山口慶祐）",
    category: "花器",
    description:
      "枝ものなどを生けたいときに。※長時間水を入れたままにすると滲みることがあります。花台や敷物をご利用ください。",
    maxQuantity: 1,

    size: "上部直径5cm × 高さ24cm",
    oven: false,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/flower-pink-b-001.jpg",
      "/products/flower-pink-b-001-1.jpg",
      "/products/flower-pink-b-001-2.jpg",
    ],
  },

   {
    id: "katori-a-001",
    name: "蚊取り線香（棒付き）",
    price: 2400,
    origin: "益子焼（山口慶祐）",
    category: "その他",
    description:
      "蚊取り線香置きに",
    maxQuantity: 2,

    size: "17.5cm × 10cm × 高さ11cm",
    oven: false,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/katori-a-001.jpg",
      "/products/katori-a-001-1.jpg",
      "/products/katori-a-001-2.jpg",
      "/products/katori-a-001-3.jpg",
    ],
  },
  {
    id: "tannka-chawan-001",
    name: "飯碗・抹茶碗（炭化焼無釉）",
    price: 5500,
    origin: "益子焼（山口慶祐）",
    category: "その他",
    description:
      "抹茶碗・ご飯茶碗でも。※こちらは無釉のため使用後は乾燥状態で保管してください。長時間水分を入れますと滲みることがあります。",
    maxQuantity: 4,

    size: "直径15cm × 高さ6.5cm",
    oven: false,
    microwave: false,
    dishwasher: false,
    directFire: false,

    images: [
      "/products/tannka-chawan-001.jpg",
      "/products/tannka-chawan-001-1.jpg",
      "/products/tannka-chawan-001-2.jpg",
      "/products/tannka-chawan-001-3.jpg",
    ],
  },
  {
    id: "tannkachoko-001",
    name: "おちょこ（炭化焼無釉）",
    price: 4400,
    origin: "益子焼（山口慶祐）",
    category: "その他",
    description:
      "日本酒や小物入れでも。※こちらは無釉のため使用後は乾燥状態で保管してください。長時間水分を入れますと滲みることがあります。",
    maxQuantity: 2,

    size: "直径9cm × 高さ3.5cm",
    oven: false,
    microwave: false,
    dishwasher: false,
    directFire: false,

    images: [
      "/products/tannkachoko-001.jpg",
      "/products/tannkachoko-001-1.jpg",
      "/products/tannkachoko-001-2.jpg",
    ],
  },
  {
    id: "tannkacup-001",
    name: "ビアカップ（炭化焼無釉）",
    price: 5500,
    origin: "益子焼（山口慶祐）",
    category: "その他",
    description:
      "細かい気泡でビールがさらに美味しくなります。※こちらは無釉のため使用後は乾燥状態で保管してください。長時間水分を入れますと滲みることがあります。",
    maxQuantity: 2,

    size: "直径9cm × 高さ10cm",
    oven: false,
    microwave: false,
    dishwasher: false,
    directFire: false,

    images: [
      "/products/tannkacup-001.jpg",
      "/products/tannkacup-001-1.jpg",
      "/products/tannkacup-001-2.jpg",
    ],
  },
  {
    id: "tannkadaenn-001",
    name: "楕円皿（炭化焼無釉）",
    price: 5500,
    origin: "益子焼（山口慶祐）",
    category: "その他",
    description:
      "おつまみやくだもの、メガネなどの小物入れにも。※こちらは無釉のため使用後は乾燥状態で保管してください。長時間水分を入れますと滲みることがあります。",
    maxQuantity: 2,

    size: "17.5cm × 10.5cm × 高さ2.5cm",
    oven: false,
    microwave: false,
    dishwasher: false,
    directFire: false,

    images: [
      "/products/tannkadaenn-001.jpg",
      "/products/tannkadaenn-001-1.jpg",
      "/products/tannkadaenn-001-2.jpg",
    ],
  },
  {
    id: "tannkaplate-001",
    name: "丸皿（炭化焼無釉）",
    price: 5500,
    origin: "益子焼（山口慶祐）",
    category: "その他",
    description:
      "おつまみやくだもの、小物入れにも。※こちらは無釉のため使用後は乾燥状態で保管してください。長時間水分を入れますと滲みることがあります。",
    maxQuantity: 2,

    size: "18cm × 高さ2cm",
    oven: false,
    microwave: false,
    dishwasher: false,
    directFire: false,

    images: [
      "/products/tannkaplate-001.jpg",
      "/products/tannkaplate-001-1.jpg",
      "/products/tannkaplate-001-2.jpg",
    ],
  },

  {
    id: "tannkashikaku-small-001",
    name: "角皿小（炭化焼無釉）",
    price: 5500,
    origin: "益子焼（山口慶祐）",
    category: "その他",
    description:
      "おつまみやくだもの、小物入れにも。※こちらは無釉のため使用後は乾燥状態で保管してください。長時間水分を入れますと滲みることがあります。",
    maxQuantity: 1,

    size: "長辺21cm ×短辺7cm× 高さ2cm",
    oven: false,
    microwave: false,
    dishwasher: false,
    directFire: false,

    images: [
      "/products/tannkashikaku-small-001.jpg",
      "/products/tannkashikaku-small-001-1.jpg",
      "/products/tannkashikaku-small-001-2.jpg",
      "/products/tannkashikaku-small-001-3.jpg",
    ],
  },

  {
    id: "tannkashikaku-001",
    name: "角皿（炭化焼無釉）",
    price: 6600,
    origin: "益子焼（山口慶祐）",
    category: "その他",
    description:
      "おつまみやくだもの、小物入れにも。※こちらは無釉のため使用後は乾燥状態で保管してください。長時間水分を入れますと滲みることがあります。",
    maxQuantity: 1,

    size: "長辺31.5cm ×短辺9.5cm× 高さ2.5cm",
    oven: false,
    microwave: false,
    dishwasher: false,
    directFire: false,

    images: [
      "/products/tannkashikaku-001.jpg",
      "/products/tannkashikaku-001-1.jpg",
      "/products/tannkashikaku-001-2.jpg",
      "/products/tannkashikaku-001-3.jpg",
    ],
  },

  {
    id: "tannkamaru-001",
    name: "角皿（炭化焼無釉）",
    price: 6600,
    origin: "益子焼（山口慶祐）",
    category: "その他",
    description:
      "おつまみやくだもの、小物入れにも。※こちらは無釉のため使用後は乾燥状態で保管してください。長時間水分を入れますと滲みることがあります。",
    maxQuantity: 1,

    size: "長辺31.5cm ×短辺9.5cm× 高さ2.5cm",
    oven: false,
    microwave: false,
    dishwasher: false,
    directFire: false,

    images: [
      "/products/tannkamaru-001.jpg",
      "/products/tannkamaru-001-1.jpg",
      "/products/tannkamaru-001-2.jpg",
      "/products/tannkamaru-001-3.jpg",
    ],
  },

  {
    id: "tannkatsubo-001",
    name: "壺（炭化焼無釉）",
    price: 48000,
    origin: "益子焼（山口慶祐）",
    category: "その他",
    description:
      "※亀裂が入っておりますが水は漏れません。※こちらは無釉のため使用後は乾燥状態で保管してください。長時間水分を入れますと滲みることがあります。",
    maxQuantity: 1,

    size: "口径15.5cm × 高さ26.5cm",
    oven: false,
    microwave: false,
    dishwasher: false,
    directFire: false,

    images: [
      "/products/tannkatsubo-001.jpg",
      "/products/tannkatsubo-001-1.jpg",
      "/products/tannkatsubo-001-2.jpg",
      "/products/tannkatsubo-001-3.jpg",
    ],
  },
  {
    id: "uekibachi-tanka-001",
    name: "植木鉢（炭化焼無釉）",
    price: 28000,
    origin: "益子焼（山口慶祐）",
    category: "その他",
    description:
      "無釉のため、植木の根腐れ予防にもなります",
    maxQuantity: 1,

    size: "口径24.5cm × 高さ26cm",
    oven: false,
    microwave: false,
    dishwasher: false,
    directFire: false,

    images: [
      "/products/uekibachi-tanka-001.jpg",
      "/products/uekibachi-tanka-001-1.jpg",
      "/products/uekibachi-tanka-001-2.jpg",
      "/products/uekibachi-tanka-001-3.jpg",
    ],
  },
    {
    id: "gift-card-7000",
    name: "ギフトカード 7,000円",
    price: 7000,
    origin: "つちとひと",
    category: "ギフトカード",
    description: "大切な方への贈り物に、つちとひとのギフトカードはいかがでしょうか。",
    maxQuantity: 2,
    size: "ギフトカード",
    oven: false,
    microwave: false,
    dishwasher: false,
    directFire: false,
    images: [
  "/products/gift-card-7000-01.jpg",
  "/products/gift-card-7000-02.jpg",
  "/products/gift-card-7000-03.jpg",
],
  },
  {
    id: "gift-card-15000",
    name: "ギフトカード 15,000円",
    price: 15000,
    origin: "つちとひと",
    category: "ギフトカード",
    description: "大切な方への贈り物に、つちとひとのギフトカードはいかがでしょうか。",
    maxQuantity: 3,
    size: "ギフトカード",
    oven: false,
    microwave: false,
    dishwasher: false,
    directFire: false,
    images: [
  "/products/gift-card-15000-01.jpg",
  "/products/gift-card-7000-02.jpg",
  "/products/gift-card-7000-03.jpg",
],
  },
  {
    id: "gift-card-30000",
    name: "ギフトカード 30,000円",
    price: 30000,
    origin: "つちとひと",
    category: "ギフトカード",
    description: "大切な方への贈り物に、つちとひとのギフトカードはいかがでしょうか。",
    maxQuantity: 3,
    size: "ギフトカード",
    oven: false,
    microwave: false,
    dishwasher: false,
    directFire: false,
    images: [
  "/products/gift-card-30000-01.jpg",
  "/products/gift-card-7000-02.jpg",
  "/products/gift-card-7000-03.jpg",
],
  },
  {
    id: "kakuzara-hiiro-001",
    name: "角皿（緋色）",
    price: 3300,
    origin: "益子焼（山口慶祐）",
    category:  "皿・プレート",
    description:
      "フラットな面に台が付いているため、料理が映えます。※こちらは無釉のため使用後は乾燥状態で保管してください。長時間水分を入れますと滲みることがあります。",
    maxQuantity: 0,

    size: "長辺21cm × 短辺12.5cm ×高さ2.5cm",
    oven: false,
    microwave: false,
    dishwasher: false,
    directFire: false,

    images: [
      "/products/kakuzara-hiiro-001.jpg",
      "/products/kakuzara-hiiro-001-1.jpg",
      "/products/kakuzara-hiiro-001-2.jpg",
      "/products/kakuzara-hiiro-001-3.jpg",
    ],
  },
    {
    id: "coffee-a-001",
    name: "コーヒーカップ（窯変白）",
    price: 2400,
    origin: "益子焼（山口慶祐）",
    category: "湯呑・カップ",
    description:
      "コーヒーはもちろん、紅茶などにも。白は全ての色を受け止めます。",
    maxQuantity: 0,

    size: "直径8cm × 高さ6cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/coffee-a-001.jpg",
      "/products/coffee-a-001-1.jpg",
      "/products/coffee-a-001-2.jpg",
      "/products/coffee-a-001-3.jpg",
      "/products/coffee-a-001-4.jpg",
    ],
  },
  {
    id: "soup-white-001",
    name: "スープカップ",
    price: 2200,
    origin: "益子焼（山口慶祐）",
    category: "湯呑・カップ",
    description:
      "白は全ての色を受け止めます。",
    maxQuantity: 0,

    size: "直径10cm × 高さ4cm",
    oven: false,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/soup-white-001.jpg",
      "/products/soup-white-001-1.jpg",
      "/products/soup-white-001-2.jpg",
      "/products/soup-white-001-3.jpg",
      "/products/soup-white-001-4.jpg",
    ],
  },

  {
    id: "nandemo-a-001",
    name: "中鉢（白）",
    price: 2800,
    origin: "益子焼（山口慶祐）",
    category: "鉢・ボウル",
    description:
      "何でも乗せられる器を目指しました。洗い物を減らしたい朝ごはんやお昼ごはん、サッと済ませたいときにも重宝します。",
    maxQuantity: 0,

    size: "直径18cm × 高さ6.5cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/nandemo-a-001.jpg",
      "/products/nandemo-a-001-1.jpg",
      "/products/nandemo-a-001-2.jpg",
      "/products/nandemo-a-001-3.jpg",
      "/products/nandemo-a-001-4.jpg",
    ],
  },

  {
    id: "soup-001",
    name: "スープカップ",
    price: 2200,
    origin: "益子焼（山口慶祐）",
    category: "湯呑・カップ",
    description:
      "飴色のスープカップです。",
    maxQuantity: 0,

    size: "直径12cm × 高さ4.5cm",
    oven: false,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/soup-001.jpg",
      "/products/soup-001-1.jpg",
      "/products/soup-001-2.jpg",
      "/products/soup-001-4.jpg",
    ],
  },
  {
    id: "ramen-001",
    name: "どんぶり",
    price: 3800,
    origin: "益子焼（山口慶祐）",
    category: "飯碗・丼",
    description:
      "ご家庭で作るインスタントラーメンもこの器で満足感たっぷり。もちろん、かつ丼・牛丼・親子丼などごはんものも合います。",
    maxQuantity: 0,

    size: "直径19.5cm × 高さ8cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/ramen-001.jpg",
      "/products/ramen-001-1.jpg",
      "/products/ramen-001-2.jpg",
      "/products/ramen-001-4.jpg",
    ],
  },

  {
    id: "platewhite-001",
    name: "中皿",
    price: 5500,
    origin: "益子焼（山口慶祐）",
    category: "皿・プレート",
    description:
      "ワンプレートや皆さんでシェアする時に",
    maxQuantity: 0,

    size: "直径25.5cm × 高さ1.5cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/platewhite-001.jpg",
      "/products/platewhite-001-1.jpg",
      "/products/platewhite-001-2.jpg",
      "/products/platewhite-001-3.jpg",
      "/products/platewhite-001-4.jpg",
    ],
  },

   {
    id: "cake-small-001",
    name: "平らな器（小）",
    price: 2800,
    origin: "益子焼（山口慶祐）",
    category: "皿・プレート",
    description:
      "まったいらな器です。ケーキを盛るイメージで作りました。高級ステーキなどもいいかもしれません。",
    maxQuantity: 0,

    size: "直径20.5cm × 高さ2.5cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/cake-small-001.jpg",
      "/products/cake-small-001-1.jpg",
      "/products/cake-small-001-2.jpg",
      "/products/cake-small-001-3.jpg",
      "/products/cake-small-001-4.jpg",
    ],
  },
  {
    id: "bowl-small-001",
    name: "ボウル",
    price: 2400,
    origin: "益子焼（山口慶祐）",
    category: "鉢・ボウル",
    description:
      "ほどよい深さがあり、サラダや煮物、アサイーなど幅広い料理に使えるボウル。",
    maxQuantity: 0,

    size: "直径14.5cm × 高さ6.5cm",
    oven: false,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/bowl-small-001.jpg",
      "/products/bowl-small-001-1.jpg",
      "/products/bowl-small-001-2.jpg",
      "/products/bowl-small-001-3.jpg",
      "/products/bowl-small-001-4.jpg",
    ],
  },

 {
    id: "owan-green-001",
    name: "中鉢（貫入緑色）",
    price: 3300,
    origin: "益子焼（山口慶祐）",
    category: "鉢・ボウル",
    description:
      "亀甲状に貫入が入っております。使うほどに少しずつ表情が変化していきます。器を育てる、その景色をお楽しみください。開いた形で使いやすく、ほどよい深さがあり、サラダや煮物やスープ料理にも合います。",
    maxQuantity: 0,

    size: "直径15.5cm × 高さ6.5cm",
    oven: false,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/owan-green-001.jpg",
      "/products/owan-green-001-1.jpg",
      "/products/owan-green-001-2.jpg",
      "/products/owan-green-001-3.jpg",
      "/products/owan-green-001-4.jpg",
    ],
  },

  {
    id: "owan-sakura-001",
    name: "中鉢（貫入桜色）",
    price: 3300,
    origin: "益子焼（山口慶祐）",
    category: "鉢・ボウル",
    description:
      "亀甲状に貫入が入っております。使うほどに少しずつ表情が変化していきます。器を育てる、その景色をお楽しみください。開いた形で使いやすく、ほどよい深さがあり、サラダや煮物やスープ料理にも合います。",
    maxQuantity: 0,

    size: "直径15.5cm × 高さ6.5cm",
    oven: false,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/owan-sakura-001.jpg",
      "/products/owan-sakura-001-1.jpg",
      "/products/owan-sakura-001-2.jpg",
      "/products/owan-sakura-001-3.jpg",
      "/products/owan-sakura-001-4.jpg",
    ],
  },
  {
    id: "pasta-001",
    name: "パスタ皿・カレー皿",
    price: 3800,
    origin: "益子焼（山口慶祐）",
    category: "鉢・ボウル",
    description:
      "パスタやカレーなどのメイン料理とともに。煮物などシェア料理にも。",
    maxQuantity: 0,

    size: "直径23.5cm × 高さ5.5cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/pasta-001.jpg",
      "/products/pasta-001-1.jpg",
      "/products/pasta-001-2.jpg",
      "/products/pasta-001-4.jpg",
    ],
  },
  {
    id: "nandemo-b-001",
    name: "リム皿（黒・緑釉流れ）",
    price: 3300,
    origin: "益子焼（山口慶祐）",
    category: "鉢・ボウル",
    description:
      "何でも乗せられる器を目指しました。洗い物を減らしたい朝ごはんやお昼ごはん、サッと済ませたいときにも重宝します。",
    maxQuantity: 0,

    size: "直径21cm × 高さ5cm",
    oven: true,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/nandemo-b-001.jpg",
      "/products/nandemo-b-001-1.jpg",
      "/products/nandemo-b-001-2.jpg",
      "/products/nandemo-b-001-4.jpg",
    ],
  },
  {
    id: "teapot-a-001",
    name: "ティーポット",
    price: 5500,
    origin: "益子焼（山口慶祐）",
    category: "その他",
    description:
      "茶漉し穴になっておりますので、茶漉し網不要でこのまま淹れることができます。",
    maxQuantity: 0,

    size: "胴体最大直径12cm × 高さ10.5cm",
    oven: false,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/teapot-a-001.jpg",
      "/products/teapot-a-001-1.jpg",
      "/products/teapot-a-001-2.jpg",
      "/products/teapot-a-001-3.jpg",
      "/products/teapot-a-001-4.jpg",
    ],
  },
    {
    id: "flower-small-a-001",
    name: "一輪挿し（飴色）",
    price: 2400,
    origin: "益子焼（山口慶祐）",
    category: "花器",
    description:
      "一輪の草花をそっと受け止める小さな花器。※長時間水を入れたままにすると滲みることがあります。花台や敷物をご利用ください。",
    maxQuantity: 0,

    size: "最大直径9cm × 高さ13cm",
    oven: false,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/flower-small-a-001.jpg",
      "/products/flower-small-a-001-1.jpg",
      "/products/flower-small-a-001-2.jpg",
    ],
  },

  {
    id: "flower-small-b-001",
    name: "一輪挿し（瑠璃色）",
    price: 2400,
    origin: "益子焼（山口慶祐）",
    category: "花器",
    description:
      "一輪の草花をそっと受け止める小さな花器。※長時間水を入れたままにすると滲みることがあります。花台や敷物をご利用ください。",
    maxQuantity: 0,

    size: "最大直径9cm × 高さ13cm",
    oven: false,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/flower-small-b-001.jpg",
      "/products/flower-small-b-001-1.jpg",
      "/products/flower-small-b-001-2.jpg",
    ],
  },
  {
    id: "flower-small-c-001",
    name: "一輪挿し",
    price: 2400,
    origin: "益子焼（山口慶祐）",
    category: "花器",
    description:
      "一輪の草花をそっと受け止める小さな花器。※長時間水を入れたままにすると滲みることがあります。花台や敷物をご利用ください。",
    maxQuantity: 0,

    size: "最大直径7cm × 高さ14cm",
    oven: false,
    microwave: true,
    dishwasher: true,
    directFire: false,

    images: [
      "/products/flower-small-c-001.jpg",
      "/products/flower-small-c-001-1.jpg",
      "/products/flower-small-c-001-2.jpg",
    ],
  },
];