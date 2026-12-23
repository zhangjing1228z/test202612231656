export interface Product {
  id: number;
  name: string;
  origin: string;
  category: string;
  price: number;
  weight: string;
  roast: string;
  description: string;
  flavorNotes: string[];
  altitude: string;
  process: string;
  color: string;
  emoji: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "耶加雪菲 · 日晒",
    origin: "埃塞俄比亚",
    category: "单品",
    price: 128,
    weight: "227g",
    roast: "浅度烘焙",
    description: "来自埃塞俄比亚耶加雪菲产区的精品咖啡豆，采用日晒处理法。拥有浓郁的蓝莓果酱香气，伴随着茉莉花的芬芳和蜂蜜般的甜感。口感丝滑，余韵悠长，是精品咖啡爱好者的不二之选。",
    flavorNotes: ["蓝莓", "茉莉花", "蜂蜜", "柑橘"],
    altitude: "1,800-2,200m",
    process: "日晒处理",
    color: "from-amber-100 to-orange-200",
    emoji: "🫐"
  },
  {
    id: 2,
    name: "瑰夏 · 水洗",
    origin: "巴拿马",
    category: "单品",
    price: 268,
    weight: "150g",
    roast: "浅度烘焙",
    description: "巴拿马翡翠庄园的瑰夏品种，被誉为咖啡界的'香槟'。水洗处理保留了其纯净透明的风味特质，入口即感受到热带水果的奔放香气，佛手柑的优雅酸质，以及如丝绸般细腻的口感。",
    flavorNotes: ["佛手柑", "百香果", "玫瑰", "蜂蜜"],
    altitude: "1,600-1,800m",
    process: "水洗处理",
    color: "from-rose-100 to-pink-200",
    emoji: "🌹"
  },
  {
    id: 3,
    name: "曼特宁 · 湿刨",
    origin: "印度尼西亚",
    category: "单品",
    price: 98,
    weight: "227g",
    roast: "中深烘焙",
    description: "苏门答腊曼特宁黄金产区出品，采用传统的湿刨处理法。醇厚的body如同天鹅绒般包裹口腔，带有黑巧克力的浓郁、雪松木的沉稳和焦糖的甘甜。低酸度，适合喜欢浓郁口感的咖啡爱好者。",
    flavorNotes: ["黑巧克力", "雪松", "焦糖", "烟草"],
    altitude: "1,200-1,500m",
    process: "湿刨处理",
    color: "from-stone-200 to-amber-300",
    emoji: "🍫"
  },
  {
    id: 4,
    name: "晨曦拼配",
    origin: "多产区拼配",
    category: "拼配",
    price: 88,
    weight: "227g",
    roast: "中度烘焙",
    description: "由巴西、哥伦比亚和埃塞俄比亚三地精品豆精心拼配而成。平衡度极佳，既有坚果的温暖，又有水果的明亮，还有焦糖的甜感。适合作为日常口粮咖啡，无论手冲还是意式都表现出色。",
    flavorNotes: ["榛果", "红苹果", "焦糖", "可可"],
    altitude: "混合产区",
    process: "混合处理",
    color: "from-yellow-100 to-amber-200",
    emoji: "☀️"
  },
  {
    id: 5,
    name: "月光低因",
    origin: "哥伦比亚",
    category: "低因",
    price: 108,
    weight: "227g",
    roast: "中度烘焙",
    description: "采用瑞士水处理法去除咖啡因，完整保留了哥伦比亚咖啡的优雅风味。牛奶巧克力的柔滑、核桃的香脆和红糖的温暖甜感。即使深夜享用也不会影响睡眠，是晚间咖啡时光的完美选择。",
    flavorNotes: ["牛奶巧克力", "核桃", "红糖", "香草"],
    altitude: "1,500-1,800m",
    process: "瑞士水处理法",
    color: "from-indigo-100 to-purple-200",
    emoji: "🌙"
  },
  {
    id: 6,
    name: "肯尼亚 AA · 水洗",
    origin: "肯尼亚",
    category: "单品",
    price: 158,
    weight: "227g",
    roast: "中浅烘焙",
    description: "肯尼亚最高等级AA级咖啡豆，产自海拔1,800米以上的高原。以明亮活泼的酸质著称，黑醋栗的浓郁果香、番茄般的鲜爽酸度和黑糖的深层甜感交织，层次丰富，令人回味无穷。",
    flavorNotes: ["黑醋栗", "番茄", "黑糖", "葡萄柚"],
    altitude: "1,800-2,100m",
    process: "水洗处理",
    color: "from-red-100 to-orange-200",
    emoji: "🍇"
  }
];

export const categories = ["全部", "单品", "拼配", "低因"];
