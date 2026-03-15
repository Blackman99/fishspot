export interface CatchPost {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  fishSpecies: string;
  weight: string;
  spotName: string;
  spotId: string;
  gearUsed: string;
  description: string;
  likes: number;
  comments: number;
  date: string;
  emoji: string;
  color: string;
}

export const catches: CatchPost[] = [
  {
    id: 'c1', userId: 'u1', userName: '老王钓鱼', userAvatar: '🧔',
    fishSpecies: '大鲤鱼', weight: '8.6斤', spotName: '千岛湖', spotId: 'qiandaohu',
    gearUsed: '6.3米综合竿 + 3号主线 + 1.5号子线 + 伊势尼6号钩',
    description: '今天千岛湖大丰收！用玉米打窝等了两小时，突然来了个大弯弓，遛了十分钟才上岸。这条大鲤鱼体型完美，金鳞闪闪，太开心了！',
    likes: 234, comments: 45, date: '2025-03-14', emoji: '🐟', color: 'bg-amber-100'
  },
  {
    id: 'c2', userId: 'u2', userName: '江南渔翁', userAvatar: '👴',
    fishSpecies: '大板鲫', weight: '1.2斤', spotName: '太湖', spotId: 'taihu',
    gearUsed: '4.5米鲫鱼竿 + 1.0号主线 + 0.6号子线 + 袖钩4号',
    description: '太湖的鲫鱼就是肥！今天钓了12条大板鲫，最大的1.2斤，拉力十足。用的红虫拉饵，鱼口特别好，基本竿竿有口。',
    likes: 189, comments: 32, date: '2025-03-13', emoji: '🐡', color: 'bg-blue-100'
  },
  {
    id: 'c3', userId: 'u7', userName: '路亚小王子', userAvatar: '🕶️',
    fishSpecies: '翘嘴鲌', weight: '3.8斤', spotName: '千岛湖', spotId: 'qiandaohu',
    gearUsed: 'ML调路亚竿 + 2000型纺车轮 + 1.0号PE线 + 米诺',
    description: '路亚翘嘴爽翻了！清晨5点出发，炸水不断。用7cm米诺匀速收线，连中三条翘嘴，最大的3.8斤，手感无敌！路亚的魅力就在于此！',
    likes: 312, comments: 67, date: '2025-03-12', emoji: '🎣', color: 'bg-cyan-100'
  },
  {
    id: 'c4', userId: 'u8', userName: '夜钓侠客', userAvatar: '🌙',
    fishSpecies: '大青鱼', weight: '22.5斤', spotName: '密云水库', spotId: 'miyunshuiku',
    gearUsed: '7.2米大物竿 + 5号主线 + 3号子线 + 伊势尼12号钩',
    description: '昨晚密云水库夜钓，凌晨2点中了个大家伙！遛了整整半小时才抄上来，22.5斤的大青鱼！手臂都酸了，但这种感觉太爽了！今年的目标鱼达成！',
    likes: 567, comments: 123, date: '2025-03-11', emoji: '🐋', color: 'bg-indigo-100'
  },
  {
    id: 'c5', userId: 'u3', userName: '小李飞钩', userAvatar: '🧑',
    fishSpecies: '鳜鱼', weight: '2.1斤', spotName: '东江', spotId: 'dongjiang',
    gearUsed: 'M调路亚竿 + 水滴轮 + 2号PE线 + 软虫',
    description: '东江路亚鳜鱼太过瘾了！德州钓组挂软虫慢拖，在石堆区连中两条鳜鱼。鳜鱼的咬口很猛，一口闷下去，刺激！',
    likes: 198, comments: 38, date: '2025-03-10', emoji: '🐠', color: 'bg-green-100'
  },
  {
    id: 'c6', userId: 'u6', userName: '野钓达人', userAvatar: '🧢',
    fishSpecies: '草鱼', weight: '12.3斤', spotName: '南湾湖', spotId: 'nanwanhu',
    gearUsed: '6.3米综合竿 + 4号主线 + 2号子线 + 新关东2号钩',
    description: '南湾湖的草鱼真猛！用嫩玉米挂钩，浮漂一个黑漂直接打下去，12斤的大草鱼！中午还在湖边农家乐吃了顿鱼头汤，美滋滋。',
    likes: 276, comments: 51, date: '2025-03-09', emoji: '🌿', color: 'bg-lime-100'
  },
  {
    id: 'c7', userId: 'u10', userName: '海钓王', userAvatar: '⛵',
    fishSpecies: '黄鳍鲷', weight: '1.8斤', spotName: '万山群岛', spotId: 'taihu',
    gearUsed: '2.1米船竿 + 4000型纺车轮 + 3号PE线 + 虾饵',
    description: '周末去万山群岛船钓，黄鳍鲷、黑鲷轮番上钩。海水清澈见底，鱼群清晰可见。最大的黄鳍鲷1.8斤，肉质鲜美，回家做了一顿清蒸。',
    likes: 167, comments: 29, date: '2025-03-08', emoji: '🐡', color: 'bg-sky-100'
  },
  {
    id: 'c8', userId: 'u5', userName: '湖畔独钓', userAvatar: '🎣',
    fishSpecies: '大头鲢鳙', weight: '15.7斤', spotName: '千岛湖', spotId: 'qiandaohu',
    gearUsed: '7.2米大物竿 + 5号主线 + 3号子线 + 大号浮漂',
    description: '千岛湖的鲢鳙就是大！用酸臭味饵料打了重窝，等了一上午终于来了。15.7斤的大鲢鳙，差点没拉上来。千岛湖不愧是鲢鳙的天堂！',
    likes: 345, comments: 78, date: '2025-03-07', emoji: '🐳', color: 'bg-teal-100'
  },
  {
    id: 'c9', userId: 'u4', userName: '钓鱼小白', userAvatar: '👦',
    fishSpecies: '鲫鱼', weight: '0.4斤', spotName: '五环池钓场', spotId: 'wuhuanchi',
    gearUsed: '3.6米鲫鱼竿 + 0.8号主线 + 0.4号子线 + 袖钩3号',
    description: '新手第一次钓到鱼！虽然只是一条小鲫鱼，但从抛竿到上鱼的那一刻，真的太兴奋了！感谢旁边大哥的指导，明天还来！',
    likes: 423, comments: 89, date: '2025-03-06', emoji: '🎉', color: 'bg-yellow-100'
  },
  {
    id: 'c10', userId: 'u9', userName: '溪流猎人', userAvatar: '🏔️',
    fishSpecies: '虹鳟', weight: '1.5斤', spotName: '松花湖支流', spotId: 'songhuahu',
    gearUsed: 'UL调溪流竿 + 1000型轮 + 0.6号PE线 + 小型亮片',
    description: '吉林山里的溪流太美了！清澈见底的溪水里，虹鳟在石缝间穿梭。用小亮片逆流抛投，中了条1.5斤的虹鳟，颜色太漂亮了！',
    likes: 201, comments: 42, date: '2025-03-05', emoji: '🌈', color: 'bg-violet-100'
  },
  {
    id: 'c11', userId: 'u2', userName: '江南渔翁', userAvatar: '👴',
    fishSpecies: '黑鱼', weight: '4.2斤', spotName: '阳澄湖', spotId: 'yangchenghu',
    gearUsed: 'MH调路亚竿 + 雷蛙',
    description: '阳澄湖水草区打黑太过瘾了！雷蛙丢进草洞，炸水声震耳欲聋。4.2斤的大黑鱼，力道十足，差点被拉进草丛。雷强的刺激感无与伦比！',
    likes: 289, comments: 56, date: '2025-03-04', emoji: '🐊', color: 'bg-emerald-100'
  },
  {
    id: 'c12', userId: 'u1', userName: '老王钓鱼', userAvatar: '🧔',
    fishSpecies: '鲶鱼', weight: '6.8斤', spotName: '密云水库', spotId: 'miyunshuiku',
    gearUsed: '5.4米综合竿 + 3号主线 + 2号子线 + 鸡肝饵',
    description: '密云水库用鸡肝钓鲶鱼，晚上8点开竿，9点就来了第一条。6.8斤的大鲶鱼，黏糊糊的但是力气大得很。今晚炖鲶鱼汤！',
    likes: 156, comments: 28, date: '2025-03-03', emoji: '🐱', color: 'bg-stone-100'
  },
  {
    id: 'c13', userId: 'u6', userName: '野钓达人', userAvatar: '🧢',
    fishSpecies: '鳊鱼', weight: '2.3斤', spotName: '鄱阳湖', spotId: 'poyanghu',
    gearUsed: '5.4米综合竿 + 2号主线 + 1号子线 + 新关东1号',
    description: '鄱阳湖的鳊鱼又大又肥！连竿了一下午，钓了20多条鳊鱼，最大的2.3斤。用商品饵加拉丝粉，鱼口好到停不下来。爆护了！',
    likes: 234, comments: 47, date: '2025-03-02', emoji: '🐟', color: 'bg-orange-100'
  },
  {
    id: 'c14', userId: 'u3', userName: '小李飞钩', userAvatar: '🧑',
    fishSpecies: '罗非鱼', weight: '1.6斤', spotName: '东江', spotId: 'dongjiang',
    gearUsed: '4.5米综合竿 + 1.5号主线 + 0.8号子线 + 冻虾饵',
    description: '东江的罗非太好钓了！冻虾挂钩直接干，基本没有空竿。一下午钓了三十多条，最大的1.6斤。南方钓友的快乐就是这么简单！',
    likes: 145, comments: 25, date: '2025-03-01', emoji: '☀️', color: 'bg-red-100'
  },
  {
    id: 'c15', userId: 'u5', userName: '湖畔独钓', userAvatar: '🎣',
    fishSpecies: '弓鱼', weight: '0.8斤', spotName: '洱海', spotId: 'erhai',
    gearUsed: '4.5米鲫鱼竿 + 1.0号主线 + 0.6号子线 + 蚯蚓',
    description: '洱海边看着苍山雪钓弓鱼，人生一大乐事！弓鱼虽然不大，但肉质极其鲜美。苍山洱海的美景配上一竿在手的悠闲，神仙日子也不过如此。',
    likes: 378, comments: 63, date: '2025-02-28', emoji: '🏔️', color: 'bg-purple-100'
  },
  {
    id: 'c16', userId: 'u8', userName: '夜钓侠客', userAvatar: '🌙',
    fishSpecies: '翘嘴', weight: '5.2斤', spotName: '鄱阳湖', spotId: 'poyanghu',
    gearUsed: '路亚竿 + 夜光米诺',
    description: '鄱阳湖夜路亚翘嘴，用夜光米诺在桥墩附近抽停结合，5.2斤的大翘嘴一口吞下。月光下遛鱼的感觉太浪漫了！',
    likes: 298, comments: 54, date: '2025-02-27', emoji: '🌙', color: 'bg-indigo-100'
  }
];
