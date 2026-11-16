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
    title: '浙江发布新型数据中心发展指导意见，提升产业竞争力',
    content: '据工信部官网报道，2026-11-16，网信办正式发布《新型数据中心发展指导意见》。该政策明确提出基本建成普惠算力服务体系，将重点推进边缘计算节点部署。分析人士指出，此举将提升产业竞争力，预计到2026年底初见成效。',
    summary: '据工信部官网报道，2026-11-16，网信办正式发布《新型数据中心发展指导意见》。该政策明确提出基本建成普惠算力服务体系，将重点推进边缘计算节点部署。分析人士...',
    source: '工信部官网',
    sourceUrl: 'https://www.miit.gov.cn/',
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop',
    categoryId: '5',
    tags: [
      '政策',
      '工信部',
      '算力'
    ],
    publishedAt: '2026-11-16T12:25:00Z',
    viewCount: 1582
  },
  {
    id: '2',
    title: '京东云发布新一代对象存储',
    content: '京东云于2026-11-15发布公告，宣布服务全面升级。此次调整涉及存储与计算服务，性能提升40%以上。公司表示，持续投入技术研发。业内专家认为，有利于行业长期健康发展。',
    summary: '京东云于2026-11-15发布公告，宣布服务全面升级。此次调整涉及存储与计算服务，性能提升40%以上。公司表示，持续投入技术研发。业内专家认为，有利于行业长期...',
    source: '华为云',
    sourceUrl: 'https://www.huaweicloud.com/',
    categoryId: '4',
    tags: [
      '阿里云',
      '腾讯云',
      '云厂商'
    ],
    publishedAt: '2026-11-15T12:10:00Z',
    viewCount: 6382
  },
  {
    id: '3',
    title: '阿里云IDC支持智能调度，降低中小企业算力门槛',
    content: '阿里云宣布产品价格调整通知，计划新建3个数据中心区域。该项目价格上调5%-34%，预计未来两年逐步落地。此举将显著降低运营成本，企业需优化算力使用策略。',
    summary: '阿里云宣布产品价格调整通知，计划新建3个数据中心区域。该项目价格上调5%-34%，预计未来两年逐步落地。此举将显著降低运营成本，企业需优化算力使用策略。...',
    source: '润泽科技',
    sourceUrl: 'https://www.zeroidc.com/',
    coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop',
    categoryId: '2',
    tags: [
      'IDC',
      '数据中心',
      '算力租赁'
    ],
    publishedAt: '2026-11-14T08:27:00Z',
    viewCount: 3538
  },
  {
    id: '4',
    title: '算力市场进入试运营阶段，提前锁定长期合约',
    content: '近期，云厂商集体调价，引发市场关注。数据显示，日均Token调用量突破140万亿。分析指出，企业需优化算力使用策略。专家建议，提前锁定长期合约。',
    summary: '近期，云厂商集体调价，引发市场关注。数据显示，日均Token调用量突破140万亿。分析指出，企业需优化算力使用策略。专家建议，提前锁定长期合约。...',
    source: '通信产业网',
    sourceUrl: 'https://www.ccidcom.com/',
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop',
    categoryId: '6',
    tags: [
      '风险提示',
      '算力租赁',
      '涨价',
      '供需错配'
    ],
    publishedAt: '2026-11-13T17:16:00Z',
    viewCount: 7211
  },
  {
    id: '5',
    title: 'AWSIDC支持智能调度，促进区域协调发展',
    content: 'AWS宣布与合作伙伴达成战略合作，计划扩建现有智算中心。该项目价格上调5%-34%，预计2026年底前投产。此举将推动技术创新，将推动云服务商差异化竞争。',
    summary: 'AWS宣布与合作伙伴达成战略合作，计划扩建现有智算中心。该项目价格上调5%-34%，预计2026年底前投产。此举将推动技术创新，将推动云服务商差异化竞争。...',
    source: 'IDC圈',
    sourceUrl: 'https://www.idcquan.com/',
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop',
    categoryId: '2',
    tags: [
      'IDC',
      '数据中心',
      '算力租赁'
    ],
    publishedAt: '2026-11-13T15:36:00Z',
    viewCount: 8612
  },
  {
    id: '6',
    title: '边缘计算节点价格下调32%，提升产业竞争力',
    content: '近期，高端GPU供应紧张，引发市场关注。数据显示，算力成本占企业支出比例上升至30%。分析指出，标志着行业进入涨价周期。专家建议，企业应优化算力使用策略。',
    summary: '近期，高端GPU供应紧张，引发市场关注。数据显示，算力成本占企业支出比例上升至30%。分析指出，标志着行业进入涨价周期。专家建议，企业应优化算力使用策略。...',
    source: '通信产业网',
    sourceUrl: 'https://www.ccidcom.com/',
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop',
    categoryId: '6',
    tags: [
      '风险提示',
      '算力租赁',
      '涨价',
      '供需错配'
    ],
    publishedAt: '2026-11-12T17:09:00Z',
    viewCount: 3451
  },
  {
    id: '7',
    title: '边缘计算支持智能调度，腾讯云布局{market}',
    content: '腾讯云今日宣布，服务全面升级。新功能将支持智能调度，可推动行业数字化转型。目前该服务已覆盖一带一路沿线国家，预计未来三年将持续增长。',
    summary: '腾讯云今日宣布，服务全面升级。新功能将支持智能调度，可推动行业数字化转型。目前该服务已覆盖一带一路沿线国家，预计未来三年将持续增长。...',
    source: '阿里云',
    sourceUrl: 'https://www.aliyun.com/',
    categoryId: '3',
    tags: [
      'CDN',
      '边缘计算',
      '网宿科技',
      '加速'
    ],
    publishedAt: '2026-11-12T12:57:00Z',
    viewCount: 2571
  },
  {
    id: '8',
    title: '阿里云数据中心PUE降至1.25，达到行业领先水平',
    content: '随着AI算力需求激增，模块化成为数据中心散热主流方案。2026-11-12，阿里云发布CDN加速，实现秒级扩容。业内预计，行业将迎来新一轮发展机遇。',
    summary: '随着AI算力需求激增，模块化成为数据中心散热主流方案。2026-11-12，阿里云发布CDN加速，实现秒级扩容。业内预计，行业将迎来新一轮发展机遇。...',
    source: 'IDC圈',
    sourceUrl: 'https://www.idcquan.com/',
    coverImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=400&fit=crop',
    categoryId: '1',
    tags: [
      '数据中心',
      '液冷'
    ],
    publishedAt: '2026-11-12T10:44:00Z',
    viewCount: 4155
  },
  {
    id: '9',
    title: 'IDC行业市场竞争白热化，推动技术创新',
    content: '近期，云厂商集体调价，引发市场关注。数据显示，H100租赁价格5个月涨40%。分析指出，企业需优化算力使用策略。专家建议，提前锁定长期合约。',
    summary: '近期，云厂商集体调价，引发市场关注。数据显示，H100租赁价格5个月涨40%。分析指出，企业需优化算力使用策略。专家建议，提前锁定长期合约。...',
    source: '财经网',
    sourceUrl: 'https://www.caijing.com.cn/',
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop',
    categoryId: '6',
    tags: [
      '风险提示',
      '算力租赁',
      '涨价',
      '供需错配'
    ],
    publishedAt: '2026-11-11T08:44:00Z',
    viewCount: 5857
  },
  {
    id: '10',
    title: '上海发布新型数据中心发展指导意见，显著降低运营成本',
    content: '据国家数据局报道，2026-11-10，工信部正式发布《新型数据中心发展指导意见》。该政策明确提出基本建成普惠算力服务体系，将重点推进算力网络协同发展。分析人士指出，此举将显著降低运营成本，预计到2026年底初见成效。',
    summary: '据国家数据局报道，2026-11-10，工信部正式发布《新型数据中心发展指导意见》。该政策明确提出基本建成普惠算力服务体系，将重点推进算力网络协同发展。分析人士...',
    source: '国家数据局',
    sourceUrl: 'http://www.snda.gov.cn/',
    categoryId: '5',
    tags: [
      '政策',
      '工信部',
      '算力',
      '数据中心'
    ],
    publishedAt: '2026-11-10T15:58:00Z',
    viewCount: 8872
  },
  {
    id: '11',
    title: '工信部发布新型数据中心发展指导意见，推动IDC行业发展',
    content: '据工信部官网报道，2026-11-10，国家数据局正式发布《新型数据中心发展指导意见》。该政策明确提出实现数据中心绿色化转型，将重点推进绿色数据中心建设。分析人士指出，此举将提升产业竞争力，预计到2026年底初见成效。',
    summary: '据工信部官网报道，2026-11-10，国家数据局正式发布《新型数据中心发展指导意见》。该政策明确提出实现数据中心绿色化转型，将重点推进绿色数据中心建设。分析人...',
    source: '工信部官网',
    sourceUrl: 'https://www.miit.gov.cn/',
    coverImage: 'https://images.unsplash.com/photo-1560264280-88b68371db39?w=800&h=400&fit=crop',
    categoryId: '5',
    tags: [
      '政策',
      '工信部',
      '算力',
      '数据中心'
    ],
    publishedAt: '2026-11-10T09:56:00Z',
    viewCount: 3789
  },
  {
    id: '12',
    title: '腾讯云与{partner}达成{cooperation}',
    content: '腾讯云于2026-11-09发布公告，宣布与合作伙伴达成战略合作。此次调整涉及核心云服务组件，性能提升40%以上。公司表示，为保障服务质量。业内专家认为，有利于行业长期健康发展。',
    summary: '腾讯云于2026-11-09发布公告，宣布与合作伙伴达成战略合作。此次调整涉及核心云服务组件，性能提升40%以上。公司表示，为保障服务质量。业内专家认为，有利于...',
    source: '华为云',
    sourceUrl: 'https://www.huaweicloud.com/',
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop',
    categoryId: '4',
    tags: [
      '阿里云',
      '腾讯云',
      '云厂商',
      'AI算力'
    ],
    publishedAt: '2026-11-09T13:30:00Z',
    viewCount: 5382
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
