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
    title: '边缘计算实现秒级扩容，AWS布局{market}',
    content: 'AWS今日宣布，与合作伙伴达成战略合作。新功能将实现秒级扩容，可推动行业数字化转型。目前该服务已覆盖全球50+区域，预计未来三年将持续增长。',
    summary: 'AWS今日宣布，与合作伙伴达成战略合作。新功能将实现秒级扩容，可推动行业数字化转型。目前该服务已覆盖全球50+区域，预计未来三年将持续增长。...',
    source: 'Google Cloud',
    sourceUrl: 'https://cloud.google.com/',
    coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop',
    categoryId: '3',
    tags: [
      'CDN',
      '边缘计算',
      '网宿科技',
      '加速'
    ],
    publishedAt: '2026-12-10T09:44:00Z',
    viewCount: 1913
  },
  {
    id: '2',
    title: '腾讯云新建大型数据中心，投资30亿美元',
    content: '腾讯云宣布服务全面升级，计划新建3个数据中心区域。该项目价格上调5%-34%，预计分三期建设完成。此举将推动技术创新，有利于行业长期健康发展。',
    summary: '腾讯云宣布服务全面升级，计划新建3个数据中心区域。该项目价格上调5%-34%，预计分三期建设完成。此举将推动技术创新，有利于行业长期健康发展。...',
    source: '润泽科技',
    sourceUrl: 'https://www.zeroidc.com/',
    coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop',
    categoryId: '2',
    tags: [
      'IDC',
      '数据中心',
      '算力租赁',
      '智算中心'
    ],
    publishedAt: '2026-12-09T16:56:00Z',
    viewCount: 6914
  },
  {
    id: '3',
    title: '京东云新建大型数据中心，投资50亿美元',
    content: '京东云宣布服务全面升级，计划新建3个数据中心区域。该项目新增多项AI功能，预计2026年底前投产。此举将推动技术创新，将推动云服务商差异化竞争。',
    summary: '京东云宣布服务全面升级，计划新建3个数据中心区域。该项目新增多项AI功能，预计2026年底前投产。此举将推动技术创新，将推动云服务商差异化竞争。...',
    source: '东方国信',
    sourceUrl: 'https://www.bonc.com.cn/',
    categoryId: '2',
    tags: [
      'IDC',
      '数据中心',
      '算力租赁'
    ],
    publishedAt: '2026-12-08T16:42:00Z',
    viewCount: 4625
  },
  {
    id: '4',
    title: '边缘计算支持智能调度，京东云布局{market}',
    content: '京东云今日宣布，服务全面升级。新功能将支持智能调度，可推动行业数字化转型。目前该服务已覆盖全国主要城市，预计未来三年将持续增长。',
    summary: '京东云今日宣布，服务全面升级。新功能将支持智能调度，可推动行业数字化转型。目前该服务已覆盖全国主要城市，预计未来三年将持续增长。...',
    source: '阿里云',
    sourceUrl: 'https://www.aliyun.com/',
    categoryId: '3',
    tags: [
      'CDN',
      '边缘计算',
      '网宿科技'
    ],
    publishedAt: '2026-12-08T11:22:00Z',
    viewCount: 5581
  },
  {
    id: '5',
    title: '算力市场进入试运营阶段，企业应优化算力使用策略',
    content: '近期，云厂商集体调价，引发市场关注。数据显示，日均Token调用量突破140万亿。分析指出，标志着行业进入涨价周期。专家建议，企业应优化算力使用策略。',
    summary: '近期，云厂商集体调价，引发市场关注。数据显示，日均Token调用量突破140万亿。分析指出，标志着行业进入涨价周期。专家建议，企业应优化算力使用策略。...',
    source: '通信产业网',
    sourceUrl: 'https://www.ccidcom.com/',
    categoryId: '6',
    tags: [
      '风险提示',
      '算力租赁',
      '涨价'
    ],
    publishedAt: '2026-12-08T11:07:00Z',
    viewCount: 4481
  },
  {
    id: '6',
    title: '数据中心成本压力传导，推动技术创新',
    content: '近期，算力租赁价格持续上涨，引发市场关注。数据显示，算力成本占企业支出比例上升至30%。分析指出，标志着行业进入涨价周期。专家建议，企业应优化算力使用策略。',
    summary: '近期，算力租赁价格持续上涨，引发市场关注。数据显示，算力成本占企业支出比例上升至30%。分析指出，标志着行业进入涨价周期。专家建议，企业应优化算力使用策略。...',
    source: '通信产业网',
    sourceUrl: 'https://www.ccidcom.com/',
    categoryId: '6',
    tags: [
      '风险提示',
      '算力租赁',
      '涨价',
      '供需错配'
    ],
    publishedAt: '2026-12-07T18:46:00Z',
    viewCount: 6268
  },
  {
    id: '7',
    title: '华为云发布新一代边缘计算节点',
    content: '华为云于2026-12-07发布公告，宣布新一代产品正式发布。此次调整涉及全线AI算力产品，价格上调5%-34%。公司表示，全球AI算力需求激增。业内专家认为，标志着行业进入涨价周期。',
    summary: '华为云于2026-12-07发布公告，宣布新一代产品正式发布。此次调整涉及全线AI算力产品，价格上调5%-34%。公司表示，全球AI算力需求激增。业内专家认为，...',
    source: '华为云',
    sourceUrl: 'https://www.huaweicloud.com/',
    categoryId: '4',
    tags: [
      '阿里云',
      '腾讯云',
      '云厂商',
      'AI算力'
    ],
    publishedAt: '2026-12-07T12:46:00Z',
    viewCount: 2382
  },
  {
    id: '8',
    title: '边缘计算节点价格上涨26%，显著降低运营成本',
    content: '近期，算力租赁价格持续上涨，引发市场关注。数据显示，H100租赁价格5个月涨40%。分析指出，标志着行业进入涨价周期。专家建议，提前锁定长期合约。',
    summary: '近期，算力租赁价格持续上涨，引发市场关注。数据显示，H100租赁价格5个月涨40%。分析指出，标志着行业进入涨价周期。专家建议，提前锁定长期合约。...',
    source: 'SemiAnalysis',
    sourceUrl: 'https://www.semianalysis.com/',
    categoryId: '6',
    tags: [
      '风险提示',
      '算力租赁',
      '涨价'
    ],
    publishedAt: '2026-12-05T16:08:00Z',
    viewCount: 6395
  },
  {
    id: '9',
    title: '数据中心全栈自研技术实现秒级扩容',
    content: '随着双碳目标推进，全栈自研成为数据中心运维效率提升关键。2026-12-05，百度智能云发布边缘计算节点，实现秒级扩容。业内预计，到2026年底初见成效。',
    summary: '随着双碳目标推进，全栈自研成为数据中心运维效率提升关键。2026-12-05，百度智能云发布边缘计算节点，实现秒级扩容。业内预计，到2026年底初见成效。...',
    source: 'TechWeb',
    sourceUrl: 'https://www.techweb.com.cn/',
    coverImage: 'https://images.unsplash.com/photo-1560264280-88b68371db39?w=800&h=400&fit=crop',
    categoryId: '1',
    tags: [
      '数据中心',
      '液冷'
    ],
    publishedAt: '2026-12-05T12:50:00Z',
    viewCount: 7639
  },
  {
    id: '10',
    title: '微软云CDN支持智能调度，降低中小企业算力门槛',
    content: '微软云今日宣布，产品价格调整通知。新功能将支持智能调度，可降低中小企业算力门槛。目前该服务已覆盖亚太地区核心节点，预计到2026年底初见成效。',
    summary: '微软云今日宣布，产品价格调整通知。新功能将支持智能调度，可降低中小企业算力门槛。目前该服务已覆盖亚太地区核心节点，预计到2026年底初见成效。...',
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
    publishedAt: '2026-12-05T11:59:00Z',
    viewCount: 2238
  },
  {
    id: '11',
    title: '边缘计算节点价格上涨37%，显著降低运营成本',
    content: '近期，算力租赁价格持续上涨，引发市场关注。数据显示，日均Token调用量突破140万亿。分析指出，将推动云服务商差异化竞争。专家建议，企业应优化算力使用策略。',
    summary: '近期，算力租赁价格持续上涨，引发市场关注。数据显示，日均Token调用量突破140万亿。分析指出，将推动云服务商差异化竞争。专家建议，企业应优化算力使用策略。...',
    source: '通信产业网',
    sourceUrl: 'https://www.ccidcom.com/',
    coverImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=400&fit=crop',
    categoryId: '6',
    tags: [
      '风险提示',
      '算力租赁',
      '涨价'
    ],
    publishedAt: '2026-12-04T15:57:00Z',
    viewCount: 2497
  },
  {
    id: '12',
    title: '边缘计算支持智能调度，百度智能云布局{market}',
    content: '百度智能云今日宣布，与合作伙伴达成战略合作。新功能将支持智能调度，可促进区域协调发展。目前该服务已覆盖一带一路沿线国家，预计行业将迎来新一轮发展机遇。',
    summary: '百度智能云今日宣布，与合作伙伴达成战略合作。新功能将支持智能调度，可促进区域协调发展。目前该服务已覆盖一带一路沿线国家，预计行业将迎来新一轮发展机遇。...',
    source: 'Google Cloud',
    sourceUrl: 'https://cloud.google.com/',
    coverImage: 'https://images.unsplash.com/photo-1560264280-88b68371db39?w=800&h=400&fit=crop',
    categoryId: '3',
    tags: [
      'CDN',
      '边缘计算',
      '网宿科技'
    ],
    publishedAt: '2026-12-04T11:35:00Z',
    viewCount: 6730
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
