
import { GameLevel, LevelConfig } from './types';

export const TARGET_VALUE = 24;

export const LEVELS: LevelConfig[] = [
  {
    id: GameLevel.LEVEL_1,
    rank: 1,
    title: '入门：口算达人',
    description: '基础乘法练习 (3×8, 4×6, 2×12)',
    color: 'bg-emerald-500',
    problems: [
      [3, 8, 1, 1], [4, 6, 1, 1], [2, 10, 4, 1], [6, 4, 2, 2],
      [3, 7, 3, 1], [8, 2, 1, 2], [6, 3, 1, 2], [4, 5, 4, 1],
      [9, 2, 3, 3], [5, 5, 1, 1] // 5*5-1
    ]
  },
  {
    id: GameLevel.LEVEL_2,
    rank: 2,
    title: '进阶：逻辑工匠',
    description: '涉及加减微调的整数运算',
    color: 'bg-sky-500',
    problems: [
      [5, 5, 2, 4], [7, 7, 3, 1], [9, 3, 2, 1], [8, 4, 2, 2],
      [10, 2, 2, 2], [6, 6, 3, 2], [4, 4, 4, 4], [5, 4, 3, 1],
      [8, 8, 2, 1], [10, 5, 2, 4]
    ]
  },
  {
    id: GameLevel.LEVEL_3,
    rank: 3,
    title: '高手：整数猎人',
    description: '需要大数除法或巧妙分配律',
    color: 'bg-indigo-600',
    problems: [
      [10, 10, 4, 4], [2, 4, 10, 10], [9, 9, 3, 1], [8, 8, 8, 1],
      [7, 5, 2, 1], [3, 3, 3, 3], [10, 7, 3, 1], [9, 5, 4, 1],
      [8, 6, 4, 2], [7, 7, 4, 2]
    ]
  },
  {
    id: GameLevel.LEVEL_4,
    rank: 4,
    title: '大师：数感巅峰',
    description: '极其罕见的纯整数高难题目',
    color: 'bg-rose-600',
    problems: [
      [1, 1, 1, 8], [3, 3, 8, 8], [10, 4, 4, 1], [10, 10, 10, 2],
      [9, 9, 6, 2], [7, 3, 3, 1], [8, 5, 4, 4], [6, 6, 6, 6],
      [2, 2, 2, 3], [5, 5, 5, 5]
    ]
  }
];
