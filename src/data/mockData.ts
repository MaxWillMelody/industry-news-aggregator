import type { Category, NewsItem } from '@/types';

export const categories: Category[] = [
  {
    id: '1',
    name: '数据中心',
    slug: 'data-center',
    description: '数据中心建设、运营、技术动态',
    color: '#1e40af',
  },
  {
    id: '2',
    name: 'IDC',
    slug: 'idc',
    description: '互联网数据中心行业资讯',
    color: '#059669',
  },
  {
    id: '3',
    name: 'CDN',
    slug: 'cdn',
    description: '内容分发网络技术与市场',
    color: '#7c3aed',
  },
  {
    id: '4',
    name: '云计算',
    slug: 'cloud-computing',
    description: '云计算服务与技术趋势',
    color: '#0891b2',
  },
  {
    id: '5',
    name: '政策法规',
    slug: 'policy',
    description: '行业政策、监管动态、法规解读',
    color: '#ea580c',
  },
  {
    id: '6',
    name: '风险提示',
    slug: 'risk',
    description: '行业风险、安全预警、市场警示',
    color: '#dc2626',
  },
];

export const mockNews: NewsItem[] = [
  {
    id: '1',
    title: '算力市场进入试运营阶段，关注国产替代方案',
    content: '近期，算力租赁价格持续上涨，引发市场关注。数据显示，H100租赁价格5个月涨40%。分析指出，有利于行业长期健康发展。专家建议，关注国产替代方案。',
    summary: '近期，算力租赁价格持续上涨，引发市场关注。数据显示，H100租赁价格5个月涨40%。分析指出，有利于行业长期健康发展。专家建议，关注国产替代方案。...',
    source: 'SemiAnalysis',
    sourceUrl: 'https://www.semianalysis.com/',
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop',
    categoryId: '6',
    tags: [
      '风险提示',
      '算力租赁'
    ],
    publishedAt: '2026-11-21T18:49:00Z',
    viewCount: 1865
  },
  {
    id: '2',
    title: '广东发布云计算服务管理办法，提升产业竞争力',
    content: '据国家数据局报道，2026-11-21，工信部正式发布《云计算服务管理办法》。该政策明确提出实现数据中心绿色化转型，将重点推进算力网络协同发展。分析人士指出，此举将提升产业竞争力，预计行业将迎来新一轮发展机遇。',
    summary: '据国家数据局报道，2026-11-21，工信部正式发布《云计算服务管理办法》。该政策明确提出实现数据中心绿色化转型，将重点推进算力网络协同发展。分析人士指出，此...',
    source: '国家数据局',
    sourceUrl: 'http://www.snda.gov.cn/',
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop',
    categoryId: '5',
    tags: [
      '政策',
      '工信部',
      '算力'
    ],
    publishedAt: '2026-11-21T15:42:00Z',
    viewCount: 3478
  },
  {
    id: '3',
    title: '云计算市场竞争白热化，推动技术创新',
    content: '近期，算力租赁价格持续上涨，引发市场关注。数据显示，H100租赁价格5个月涨40%。分析指出，有利于行业长期健康发展。专家建议，提前锁定长期合约。',
    summary: '近期，算力租赁价格持续上涨，引发市场关注。数据显示，H100租赁价格5个月涨40%。分析指出，有利于行业长期健康发展。专家建议，提前锁定长期合约。...',
    source: 'SemiAnalysis',
    sourceUrl: 'https://www.semianalysis.com/',
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop',
    categoryId: '6',
    tags: [
      '风险提示',
      '算力租赁',
      '涨价',
      '供需错配'
    ],
    publishedAt: '2026-11-21T13:50:00Z',
    viewCount: 4167
  },
  {
    id: '4',
    title: '江苏智算中心正式开工，超大规模投产',
    content: '微软云宣布产品价格调整通知，计划布局边缘计算节点。该项目新增多项AI功能，预计未来两年逐步落地。此举将提升产业竞争力，标志着行业进入涨价周期。',
    summary: '微软云宣布产品价格调整通知，计划布局边缘计算节点。该项目新增多项AI功能，预计未来两年逐步落地。此举将提升产业竞争力，标志着行业进入涨价周期。...',
    source: '润泽科技',
    sourceUrl: 'https://www.zeroidc.com/',
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop',
    categoryId: '2',
    tags: [
      'IDC',
      '数据中心'
    ],
    publishedAt: '2026-11-20T13:16:00Z',
    viewCount: 8409
  },
  {
    id: '5',
    title: '京东云宣布CDN波动，提升产业竞争力',
    content: '京东云今日宣布，新一代产品正式发布。新功能将实现秒级扩容，可降低中小企业算力门槛。目前该服务已覆盖全球50+区域，预计行业将迎来新一轮发展机遇。',
    summary: '京东云今日宣布，新一代产品正式发布。新功能将实现秒级扩容，可降低中小企业算力门槛。目前该服务已覆盖全球50+区域，预计行业将迎来新一轮发展机遇。...',
    source: 'Google Cloud',
    sourceUrl: 'https://cloud.google.com/',
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop',
    categoryId: '3',
    tags: [
      'CDN',
      '边缘计算',
      '网宿科技',
      '加速'
    ],
    publishedAt: '2026-11-19T18:07:00Z',
    viewCount: 2531
  },
  {
    id: '6',
    title: '算力租赁支持智能调度，微软云下调',
    content: '微软云宣布新一代产品正式发布，计划扩建现有智算中心。该项目价格上调5%-34%，预计2026年底前投产。此举将显著降低运营成本，企业需优化算力使用策略。',
    summary: '微软云宣布新一代产品正式发布，计划扩建现有智算中心。该项目价格上调5%-34%，预计2026年底前投产。此举将显著降低运营成本，企业需优化算力使用策略。...',
    source: 'AWS',
    sourceUrl: 'https://aws.amazon.com/',
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop',
    categoryId: '2',
    tags: [
      'IDC',
      '数据中心'
    ],
    publishedAt: '2026-11-18T13:03:00Z',
    viewCount: 4019
  },
  {
    id: '7',
    title: '微软云IDC支持智能调度，推动行业数字化转型',
    content: '微软云宣布产品价格调整通知，计划新建3个数据中心区域。该项目价格上调5%-34%，预计2026年底前投产。此举将提升产业竞争力，有利于行业长期健康发展。',
    summary: '微软云宣布产品价格调整通知，计划新建3个数据中心区域。该项目价格上调5%-34%，预计2026年底前投产。此举将提升产业竞争力，有利于行业长期健康发展。...',
    source: '润泽科技',
    sourceUrl: 'https://www.zeroidc.com/',
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop',
    categoryId: '2',
    tags: [
      'IDC',
      '数据中心',
      '算力租赁'
    ],
    publishedAt: '2026-11-17T18:38:00Z',
    viewCount: 5355
  },
  {
    id: '8',
    title: '算力市场进入试运营阶段，提前锁定长期合约',
    content: '近期，云厂商集体调价，引发市场关注。数据显示，日均Token调用量突破140万亿。分析指出，将推动云服务商差异化竞争。专家建议，提前锁定长期合约。',
    summary: '近期，云厂商集体调价，引发市场关注。数据显示，日均Token调用量突破140万亿。分析指出，将推动云服务商差异化竞争。专家建议，提前锁定长期合约。...',
    source: 'SemiAnalysis',
    sourceUrl: 'https://www.semianalysis.com/',
    coverImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=400&fit=crop',
    categoryId: '6',
    tags: [
      '风险提示',
      '算力租赁'
    ],
    publishedAt: '2026-11-17T18:31:00Z',
    viewCount: 7651
  },
  {
    id: '9',
    title: '腾讯云CDN加速正式商用，提供全栈解决方案',
    content: '腾讯云于2026-11-16发布公告，宣布产品价格调整通知。此次调整涉及核心云服务组件，新增多项AI功能。公司表示，核心硬件成本上涨。业内专家认为，标志着行业进入涨价周期。',
    summary: '腾讯云于2026-11-16发布公告，宣布产品价格调整通知。此次调整涉及核心云服务组件，新增多项AI功能。公司表示，核心硬件成本上涨。业内专家认为，标志着行业进...',
    source: '京东云',
    sourceUrl: 'https://www.jdcloud.com/',
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop',
    categoryId: '4',
    tags: [
      '阿里云',
      '腾讯云'
    ],
    publishedAt: '2026-11-16T18:13:00Z',
    viewCount: 5726
  },
  {
    id: '10',
    title: 'AWS数据中心PUE降至1.15，刷新行业记录',
    content: '随着双碳目标推进，液冷成为数据中心运维效率提升关键。2026-11-16，AWS发布对象存储，支持智能调度。业内预计，到2026年底初见成效。',
    summary: '随着双碳目标推进，液冷成为数据中心运维效率提升关键。2026-11-16，AWS发布对象存储，支持智能调度。业内预计，到2026年底初见成效。...',
    source: 'IDC圈',
    sourceUrl: 'https://www.idcquan.com/',
    categoryId: '1',
    tags: [
      '数据中心',
      '液冷',
      'PUE',
      '绿色数据中心'
    ],
    publishedAt: '2026-11-16T16:00:00Z',
    viewCount: 8035
  },
  {
    id: '11',
    title: 'CDN加速价格波动7%，提升产业竞争力',
    content: '近期，算力租赁价格持续上涨，引发市场关注。数据显示，H100租赁价格5个月涨40%。分析指出，将推动云服务商差异化竞争。专家建议，企业应优化算力使用策略。',
    summary: '近期，算力租赁价格持续上涨，引发市场关注。数据显示，H100租赁价格5个月涨40%。分析指出，将推动云服务商差异化竞争。专家建议，企业应优化算力使用策略。...',
    source: 'SemiAnalysis',
    sourceUrl: 'https://www.semianalysis.com/',
    categoryId: '6',
    tags: [
      '风险提示',
      '算力租赁'
    ],
    publishedAt: '2026-11-16T14:53:00Z',
    viewCount: 3117
  },
  {
    id: '12',
    title: '算力产业成本压力传导，推动技术创新',
    content: '近期，算力租赁价格持续上涨，引发市场关注。数据显示，算力成本占企业支出比例上升至30%。分析指出，将推动云服务商差异化竞争。专家建议，企业应优化算力使用策略。',
    summary: '近期，算力租赁价格持续上涨，引发市场关注。数据显示，算力成本占企业支出比例上升至30%。分析指出，将推动云服务商差异化竞争。专家建议，企业应优化算力使用策略。...',
    source: 'SemiAnalysis',
    sourceUrl: 'https://www.semianalysis.com/',
    categoryId: '6',
    tags: [
      '风险提示',
      '算力租赁',
      '涨价',
      '供需错配'
    ],
    publishedAt: '2026-11-14T08:14:00Z',
    viewCount: 3336
  }
];

export const getNewsWithCategory = (): NewsItem[] => {
  return mockNews.map(news => ({
    ...news,
    category: categories.find(c => c.id === news.categoryId),
  }));
};

export const getCategoryBySlug = (slug: string): Category | undefined => {
  return categories.find(c => c.slug === slug);
};

export const getNewsByCategory = (categorySlug: string): NewsItem[] => {
  const category = getCategoryBySlug(categorySlug);
  if (!category) return [];
  return getNewsWithCategory().filter(news => news.categoryId === category.id);
};

export const getNewsById = (id: string): NewsItem | undefined => {
  return getNewsWithCategory().find(news => news.id === id);
};

export const searchNews = (query: string): NewsItem[] => {
  const lowercaseQuery = query.toLowerCase();
  return getNewsWithCategory().filter(
    news =>
      news.title.toLowerCase().includes(lowercaseQuery) ||
      news.summary.toLowerCase().includes(lowercaseQuery) ||
      news.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
};
