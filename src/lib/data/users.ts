export interface User {
  id: string;
  name: string;
  avatar: string;
  level: string;
  catches: number;
  joined: string;
}

export const users: User[] = [
  { id: 'u1', name: '老王钓鱼', avatar: '🧔', level: '钓神', catches: 328, joined: '2022-03' },
  { id: 'u2', name: '江南渔翁', avatar: '👴', level: '大师', catches: 256, joined: '2022-06' },
  { id: 'u3', name: '小李飞钩', avatar: '🧑', level: '高手', catches: 189, joined: '2023-01' },
  { id: 'u4', name: '钓鱼小白', avatar: '👦', level: '新手', catches: 23, joined: '2024-08' },
  { id: 'u5', name: '湖畔独钓', avatar: '🎣', level: '大师', catches: 215, joined: '2022-09' },
  { id: 'u6', name: '野钓达人', avatar: '🧢', level: '高手', catches: 167, joined: '2023-03' },
  { id: 'u7', name: '路亚小王子', avatar: '🕶️', level: '高手', catches: 142, joined: '2023-05' },
  { id: 'u8', name: '夜钓侠客', avatar: '🌙', level: '大师', catches: 198, joined: '2022-11' },
  { id: 'u9', name: '溪流猎人', avatar: '🏔️', level: '高手', catches: 134, joined: '2023-07' },
  { id: 'u10', name: '海钓王', avatar: '⛵', level: '钓神', catches: 301, joined: '2022-04' },
];
