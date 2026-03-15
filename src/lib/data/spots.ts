export interface FishingSpot {
  id: string;
  name: string;
  location: string;
  province: string;
  description: string;
  fishSpecies: string[];
  rating: number;
  reviewCount: number;
  bestSeasons: string[];
  tips: string[];
  color: string;
  emoji: string;
  type: string;
  difficulty: string;
}

export const spots: FishingSpot[] = [
  {
    id: 'qiandaohu',
    name: '千岛湖',
    location: '浙江省杭州市淳安县',
    province: '浙江',
    description: '千岛湖水质清澈，面积广阔，是华东地区最负盛名的钓鱼胜地之一。湖中鱼种丰富，尤以大头鲢鳙闻名全国。湖区周围群山环绕，风景秀丽，是休闲垂钓的绝佳去处。水库型湖泊，水深变化大，适合多种钓法。',
    fishSpecies: ['鲢鳙', '翘嘴', '鲈鱼', '鳜鱼', '草鱼', '鲤鱼'],
    rating: 4.8,
    reviewCount: 1256,
    bestSeasons: ['春季', '秋季'],
    tips: ['建议船钓，岸钓点位有限', '鲢鳙推荐使用雾化饵料', '秋季翘嘴活性最高，路亚效果好', '需提前办理钓鱼许可证'],
    color: 'from-emerald-400 to-cyan-500',
    emoji: '🏔️',
    type: '水库',
    difficulty: '中等'
  },
  {
    id: 'taihu',
    name: '太湖',
    location: '江苏省无锡市/苏州市',
    province: '江苏',
    description: '太湖是中国第三大淡水湖，湖面辽阔，水产资源极为丰富。太湖白鱼、银鱼、白虾被誉为"太湖三白"。沿岸钓点众多，交通便利，周末钓鱼爱好者络绎不绝。',
    fishSpecies: ['白鱼', '鲫鱼', '鲤鱼', '草鱼', '鳊鱼', '翘嘴'],
    rating: 4.6,
    reviewCount: 2034,
    bestSeasons: ['春季', '夏季', '秋季'],
    tips: ['岸钓推荐无锡鼋头渚附近', '春季鲫鱼开口好', '夏季注意防晒和补水', '台钓效果最佳'],
    color: 'from-blue-400 to-indigo-500',
    emoji: '🌊',
    type: '湖泊',
    difficulty: '简单'
  },
  {
    id: 'erhai',
    name: '洱海',
    location: '云南省大理白族自治州',
    province: '云南',
    description: '洱海位于苍山之麓，水质优良，风光旖旎。湖中盛产弓鱼、鲤鱼等，是西南地区著名的垂钓天堂。在洱海边钓鱼，可同时欣赏苍山雪、洱海月的绝美风景。',
    fishSpecies: ['弓鱼', '鲤鱼', '鲫鱼', '草鱼', '鲢鱼'],
    rating: 4.7,
    reviewCount: 876,
    bestSeasons: ['春季', '秋季', '冬季'],
    tips: ['部分区域禁钓，请提前了解', '推荐使用蚯蚓等活饵', '冬季鲤鱼个体大', '注意高原紫外线防护'],
    color: 'from-sky-400 to-blue-600',
    emoji: '🏯',
    type: '湖泊',
    difficulty: '中等'
  },
  {
    id: 'dongjiang',
    name: '东江',
    location: '广东省河源市/惠州市',
    province: '广东',
    description: '东江是珠江水系的重要支流，水质优良，鱼种繁多。万绿湖（新丰江水库）是东江上游的大型水库，以盛产大鱼闻名。南方钓友的首选目的地之一。',
    fishSpecies: ['鲮鱼', '罗非鱼', '鲤鱼', '草鱼', '鲈鱼', '鳜鱼'],
    rating: 4.5,
    reviewCount: 1567,
    bestSeasons: ['全年'],
    tips: ['万绿湖船钓体验极佳', '南方四季均可作钓', '鲮鱼推荐使用花生麸打窝', '路亚鲈鱼最佳时段为清晨和傍晚'],
    color: 'from-green-400 to-emerald-600',
    emoji: '🌿',
    type: '河流',
    difficulty: '简单'
  },
  {
    id: 'miyunshuiku',
    name: '密云水库',
    location: '北京市密云区',
    province: '北京',
    description: '密云水库是北京最大的水库，被誉为"燕山明珠"。水库鱼种丰富，大物频出，是北京及周边钓友的圣地。近年来钓到20斤以上大鱼的记录屡见不鲜。',
    fishSpecies: ['鲤鱼', '草鱼', '鲢鳙', '鲫鱼', '翘嘴', '鲶鱼'],
    rating: 4.4,
    reviewCount: 2345,
    bestSeasons: ['春季', '秋季'],
    tips: ['水库管理严格，注意禁钓区域', '建议提前踩点选钓位', '秋季大鲤鱼活跃', '夜钓需要注意安全'],
    color: 'from-slate-400 to-blue-700',
    emoji: '🏙️',
    type: '水库',
    difficulty: '中等'
  },
  {
    id: 'yangchenghu',
    name: '阳澄湖',
    location: '江苏省苏州市',
    province: '江苏',
    description: '阳澄湖以大闸蟹闻名于世，但其实也是一个优质的钓鱼场所。湖水清澈，水草丰茂，鲫鱼、鳊鱼等资源丰富。秋季蟹肥鱼美，是苏州钓友的后花园。',
    fishSpecies: ['鲫鱼', '鳊鱼', '草鱼', '鲤鱼', '昂刺鱼', '黑鱼'],
    rating: 4.3,
    reviewCount: 987,
    bestSeasons: ['春季', '秋季'],
    tips: ['蟹季期间部分区域限制垂钓', '水草区域鲫鱼密度高', '推荐传统钓法', '注意区分养殖区和野钓区'],
    color: 'from-amber-400 to-orange-500',
    emoji: '🦀',
    type: '湖泊',
    difficulty: '简单'
  },
  {
    id: 'songhuahu',
    name: '松花湖',
    location: '吉林省吉林市',
    province: '吉林',
    description: '松花湖是东北地区最大的人工湖泊，水域面积广阔，鱼种丰富。以盛产"三花一岛"（鳌花、鳊花、鲫花、岛子鱼）闻名。冬季冰钓更是一大特色。',
    fishSpecies: ['鳌花鱼', '鳊花鱼', '鲫鱼', '鲤鱼', '狗鱼', '白鱼'],
    rating: 4.6,
    reviewCount: 756,
    bestSeasons: ['夏季', '冬季'],
    tips: ['冬季冰钓体验独特，注意冰层厚度安全', '夏季船钓效果好', '东北大鱼多，线组要粗一些', '冬天注意保暖装备'],
    color: 'from-cyan-300 to-blue-500',
    emoji: '❄️',
    type: '水库',
    difficulty: '困难'
  },
  {
    id: 'nanwanhu',
    name: '南湾湖',
    location: '河南省信阳市',
    province: '河南',
    description: '南湾湖又称"中原第一湖"，水质优良，环境清幽。盛产南湾鱼，肉质鲜美。湖区钓位众多，既有岸钓也有船钓，是中原地区钓友的天堂。',
    fishSpecies: ['鲢鳙', '鲫鱼', '鲤鱼', '草鱼', '鳊鱼', '翘嘴'],
    rating: 4.5,
    reviewCount: 1123,
    bestSeasons: ['春季', '夏季', '秋季'],
    tips: ['南湾鱼味道鲜美，可以现钓现烹', '鲢鳙用大浮漂深水作钓', '春季是鲫鱼的黄金季节', '景区内有农家乐可住宿'],
    color: 'from-teal-400 to-green-600',
    emoji: '🌾',
    type: '水库',
    difficulty: '简单'
  },
  {
    id: 'poyanghu',
    name: '鄱阳湖',
    location: '江西省九江市/上饶市',
    province: '江西',
    description: '鄱阳湖是中国最大的淡水湖，水域辽阔，渔业资源极其丰富。湖区季节性水位变化大，丰水期和枯水期钓法各异。大型野生鱼类资源丰富，是追求大物的钓友圣地。',
    fishSpecies: ['鲤鱼', '草鱼', '鲢鳙', '鲶鱼', '翘嘴', '鳜鱼', '青鱼'],
    rating: 4.7,
    reviewCount: 1890,
    bestSeasons: ['春季', '秋季'],
    tips: ['注意水位变化，安全第一', '枯水期鱼群集中，容易爆护', '大物多，装备要结实', '最好有当地钓友带路'],
    color: 'from-blue-300 to-teal-500',
    emoji: '🦅',
    type: '湖泊',
    difficulty: '困难'
  },
  {
    id: 'wuhuanchi',
    name: '五环池钓场',
    location: '四川省成都市',
    province: '四川',
    description: '成都周边知名的收费钓场，管理规范，鱼种放养密度高。适合新手练竿和老手竞技，是成都钓友工作日下班后的热门去处。周边餐饮配套完善。',
    fishSpecies: ['鲫鱼', '鲤鱼', '草鱼', '罗非鱼'],
    rating: 4.2,
    reviewCount: 654,
    bestSeasons: ['全年'],
    tips: ['收费钓场，按小时或天收费', '鱼密度高，适合新手', '竞技钓推荐细线小钩', '周末人多建议早到占位'],
    color: 'from-rose-400 to-pink-500',
    emoji: '🎯',
    type: '钓场',
    difficulty: '简单'
  }
];
