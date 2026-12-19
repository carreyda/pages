export const coverThemes = ['tangerine', 'cobalt', 'lime', 'lilac'] as const;

export type CoverTheme = (typeof coverThemes)[number];

export interface Work {
  /** 卡片标题；建议 4–12 个字。 */
  title: string;
  /** 一两句话介绍它能做什么、怎么玩。 */
  description: string;
  /** 相对站点 base 的作品目录，例如 demos/my-tool/；不要以 / 开头。 */
  path: string;
  /** 可选：用于首页标签筛选。 */
  tags?: string[];
  /** 可选：发布日期，格式 YYYY-MM-DD。 */
  date?: string;
  /** 可选：封面配色；不填则按顺序自动轮换。 */
  theme?: CoverTheme;
  /** 可选：封面截图，相对 public/ 的文件路径，例如 covers/my-tool.jpg；填写后优先于 theme。 */
  cover?: string;
}

/**
 * 首页唯一的数据来源。
 * 新增作品时，在 public/demos/<英文短名>/ 放入页面与资源，然后在这里追加一条。
 */
export const works: Work[] = [
  {
    title: '纸上旅行',
    description:
      '搭上纸艺小火车，在立体纸雕车站里选择目的地，逛展览馆、护照和邮局，发现博客、作品与联系方式。',
    path: 'demos/paper-travel/',
    tags: ['3D', '互动', '个人主页'],
    date: '2026-12-18',
    theme: 'tangerine',
    cover: 'covers/paper-travel.jpg',
  },
  {
    title: '事件循环小工厂',
    description:
      '走进一座手绘 JavaScript 小工厂，跟着包裹在调用栈、Web APIs、微任务和宏任务队列间流转，一步步看懂事件循环。',
    path: 'demos/event-loop/',
    tags: ['JavaScript', '互动', '可视化'],
    date: '2026-12-18',
    theme: 'lime',
    cover: 'covers/event-loop.jpg',
  },
  {
    title: '身体里的工厂：消化之旅',
    description:
      '跟着一口饭团走进手绘等距消化工厂，从口腔到肠道，边看边弄懂身体怎样拆解、吸收和回收食物。',
    path: 'demos/digestion/',
    tags: ['科普', '互动', '可视化', '消化'],
    date: '2026-12-19',
    theme: 'lime',
    cover: 'covers/digestion.jpg',
  },
  {
    title: '身体里的工厂：疫苗特训',
    description:
      '走进手绘免疫训练基地，陪一支疫苗经历抗原呈递、抗体生产和免疫记忆特训，看身体如何迎战真正的病毒。',
    path: 'demos/vaccine/',
    tags: ['科普', '互动', '可视化', '免疫'],
    date: '2026-12-19',
    theme: 'lilac',
    cover: 'covers/vaccine.jpg',
  },
];
