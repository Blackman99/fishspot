export interface GearItem {
  id: string;
  name: string;
  brand: string;
  category: '鱼竿' | '鱼线' | '鱼饵' | '配件';
  rating: number;
  priceRange: string;
  reviewExcerpt: string;
  emoji: string;
}

export const gear: GearItem[] = [
  {
    id: 'g1', name: '飞鲨 6.3米综合竿', brand: '达瓦', category: '鱼竿',
    rating: 4.8, priceRange: '¥800-1200',
    reviewExcerpt: '手感轻盈，腰力十足，大小鱼通杀。碳素材质重量控制极好，长时间作钓不累手。性价比之王！',
    emoji: '🎋'
  },
  {
    id: 'g2', name: '烈火 ML调路亚竿', brand: '禧玛诺', category: '鱼竿',
    rating: 4.7, priceRange: '¥600-900',
    reviewExcerpt: '灵敏度极高，抛投手感流畅。适合淡水路亚翘嘴、鳜鱼等，传导性好，鱼口清晰可辨。',
    emoji: '🎋'
  },
  {
    id: 'g3', name: '碧波 3.6米鲫鱼竿', brand: '光威', category: '鱼竿',
    rating: 4.5, priceRange: '¥200-400',
    reviewExcerpt: '入门级鲫鱼竿的标杆，37调手感舒适。钓小鲫鱼特别有手感，护线性好，不容易切线。新手必备！',
    emoji: '🎋'
  },
  {
    id: 'g4', name: '钛合金 1.0号尼龙线', brand: '西格', category: '鱼线',
    rating: 4.6, priceRange: '¥50-80',
    reviewExcerpt: '线径均匀，拉力值稳定，耐磨性好。透明色在水下隐蔽性强，结节强度高，综合性能优秀。',
    emoji: '🧵'
  },
  {
    id: 'g5', name: '战斗 2号PE线', brand: 'YGK', category: '鱼线',
    rating: 4.9, priceRange: '¥120-180',
    reviewExcerpt: '8编PE线，极致顺滑。拉力值远超同线径尼龙线，无延展性让信号传导极为灵敏，路亚必备。',
    emoji: '🧵'
  },
  {
    id: 'g6', name: '天元鲫 腥香饵料', brand: '天元', category: '鱼饵',
    rating: 4.4, priceRange: '¥25-40',
    reviewExcerpt: '腥香味型，状态好开饵方便。雾化适中，对鲫鱼诱惑力极强。搭配拉丝粉使用效果更佳，四季通用。',
    emoji: '🪱'
  },
  {
    id: 'g7', name: '疯钓鲫 本味香', brand: '钓鱼王', category: '鱼饵',
    rating: 4.6, priceRange: '¥20-35',
    reviewExcerpt: '经典配方，淡淡的谷物香味。自然水域效果出众，大小鲫鱼通杀。性价比极高，钓友圈口碑爆棚。',
    emoji: '🪱'
  },
  {
    id: 'g8', name: '7cm沉水米诺', brand: 'DUO', category: '鱼饵',
    rating: 4.7, priceRange: '¥60-90',
    reviewExcerpt: '泳姿逼真，铸造精良。对翘嘴、鲈鱼有致命诱惑力，抛投距离远，操控性好，路亚人的最爱。',
    emoji: '🐛'
  },
  {
    id: 'g9', name: '纳米浮漂 枣核型', brand: '阿卢', category: '配件',
    rating: 4.5, priceRange: '¥80-150',
    reviewExcerpt: '灵敏度极高，翻身快，信号清晰。枣核造型抗风浪能力强，适合各种水情。涂装精美，经久耐用。',
    emoji: '🔴'
  },
  {
    id: 'g10', name: '碳素抄网 可折叠', brand: '佳钓尼', category: '配件',
    rating: 4.3, priceRange: '¥100-200',
    reviewExcerpt: '轻量碳素材质，折叠后方便携带。网兜深度适中，抄大鱼稳当。伸缩设计灵活，外出钓鱼必带装备。',
    emoji: '🥅'
  },
  {
    id: 'g11', name: '多功能钓箱 36L', brand: '恒冠', category: '配件',
    rating: 4.4, priceRange: '¥300-500',
    reviewExcerpt: '坐着舒服，收纳空间大。自带拉杆和轮子，方便搬运。四脚可调节高度，适应各种地形。钓鱼人的移动基地。',
    emoji: '🧰'
  },
  {
    id: 'g12', name: '头灯 强光充电款', brand: '神火', category: '配件',
    rating: 4.6, priceRange: '¥80-150',
    reviewExcerpt: '亮度高，续航持久，夜钓必备神器。三挡调节，红光模式不惊鱼。防水设计，下雨也不怕。充电方便。',
    emoji: '🔦'
  }
];
