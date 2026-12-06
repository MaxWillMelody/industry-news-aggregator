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
    title: '京东云发布新一代边缘计算节点',
    content: '京东云于2026-12-06发布公告，宣布新一代产品正式发布。此次调整涉及核心云服务组件，价格上调5%-34%。公司表示，全球AI算力需求激增。业内专家认为，标志着行业进入涨价周期。',
    summary: '京东云于2026-12-06发布公告，宣布新一代产品正式发布。此次调整涉及核心云服务组件，价格上调5%-34%。公司表示，全球AI算力需求激增。业内专家认为，标...',
    source: '腾讯云',
    sourceUrl: 'https://cloud.tencent.com/',
    categoryId: '4',
    tags: [
      '阿里云',
      '腾讯云',
      '云厂商',
      'AI算力'
    ],
    publishedAt: '2026-12-06T14:35:00Z',
    viewCount: 6576
  },
  {
    id: '2',
    title: '新政策支持数据中心，降低中小企业算力门槛',
    content: '据国家数据局报道，2026-12-04，发改委正式发布《算力基础设施建设指南》。该政策明确提出基本建成普惠算力服务体系，将重点推进边缘计算节点部署。分析人士指出，此举将提升产业竞争力，预计到2026年底初见成效。',
    summary: '据国家数据局报道，2026-12-04，发改委正式发布《算力基础设施建设指南》。该政策明确提出基本建成普惠算力服务体系，将重点推进边缘计算节点部署。分析人士指出...',
    source: '国家数据局',
    sourceUrl: 'http://www.snda.gov.cn/',
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop',
    categoryId: '5',
    tags: [
      '政策',
      '工信部',
      '算力',
      '数据中心'
    ],
    publishedAt: '2026-12-04T18:13:00Z',
    viewCount: 8550
  },
  {
    id: '3',
    title: '谷歌云宣布边缘计算节点涨价34%',
    content: '谷歌云于2026-12-04发布公告，宣布服务全面升级。此次调整涉及存储与计算服务，新增多项AI功能。公司表示，全球AI算力需求激增。业内专家认为，标志着行业进入涨价周期。',
    summary: '谷歌云于2026-12-04发布公告，宣布服务全面升级。此次调整涉及存储与计算服务，新增多项AI功能。公司表示，全球AI算力需求激增。业内专家认为，标志着行业进...',
    source: '百度智能云',
    sourceUrl: 'https://cloud.baidu.com/',
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop',
    categoryId: '4',
    tags: [
      '阿里云',
      '腾讯云',
      '云厂商',
      'AI算力'
    ],
    publishedAt: '2026-12-04T12:32:00Z',
    viewCount: 1924
  },
  {
    id: '4',
    title: '谷歌云发布新一代对象存储',
    content: '谷歌云于2026-12-04发布公告，宣布与合作伙伴达成战略合作。此次调整涉及网络加速产品，价格上调5%-34%。公司表示，全球AI算力需求激增。业内专家认为，将推动云服务商差异化竞争。',
    summary: '谷歌云于2026-12-04发布公告，宣布与合作伙伴达成战略合作。此次调整涉及网络加速产品，价格上调5%-34%。公司表示，全球AI算力需求激增。业内专家认为，...',
    source: '华为云',
    sourceUrl: 'https://www.huaweicloud.com/',
    categoryId: '4',
    tags: [
      '阿里云',
      '腾讯云',
      '云厂商',
      'AI算力'
    ],
    publishedAt: '2026-12-04T10:43:00Z',
    viewCount: 4149
  },
  {
    id: '5',
    title: 'AWS新建中型数据中心，投资50亿美元',
    content: 'AWS宣布服务全面升级，计划新建3个数据中心区域。该项目性能提升40%以上，预计分三期建设完成。此举将推动技术创新，有利于行业长期健康发展。',
    summary: 'AWS宣布服务全面升级，计划新建3个数据中心区域。该项目性能提升40%以上，预计分三期建设完成。此举将推动技术创新，有利于行业长期健康发展。...',
    source: '润泽科技',
    sourceUrl: 'https://www.zeroidc.com/',
    categoryId: '2',
    tags: [
      'IDC',
      '数据中心'
    ],
    publishedAt: '2026-12-03T10:18:00Z',
    viewCount: 6980
  },
  {
    id: '6',
    title: '边缘计算支持智能调度，百度智能云布局{market}',
    content: '百度智能云今日宣布，与合作伙伴达成战略合作。新功能将支持智能调度，可推动行业数字化转型。目前该服务已覆盖亚太地区核心节点，预计未来三年将持续增长。',
    summary: '百度智能云今日宣布，与合作伙伴达成战略合作。新功能将支持智能调度，可推动行业数字化转型。目前该服务已覆盖亚太地区核心节点，预计未来三年将持续增长。...',
    source: 'Google Cloud',
    sourceUrl: 'https://cloud.google.com/',
    coverImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=400&fit=crop',
    categoryId: '3',
    tags: [
      'CDN',
      '边缘计算',
      '网宿科技'
    ],
    publishedAt: '2026-12-03T08:14:00Z',
    viewCount: 3969
  },
  {
    id: '7',
    title: '华为云数据中心PUE降至1.2，刷新行业记录',
    content: '随着AI算力需求激增，全栈自研成为数据中心建设标准配置。2026-11-30，华为云发布CDN加速，集成AI推理能力。业内预计，行业将迎来新一轮发展机遇。',
    summary: '随着AI算力需求激增，全栈自研成为数据中心建设标准配置。2026-11-30，华为云发布CDN加速，集成AI推理能力。业内预计，行业将迎来新一轮发展机遇。...',
    source: 'IDC圈',
    sourceUrl: 'https://www.idcquan.com/',
    coverImage: 'https://images.unsplash.com/photo-1560264280-88b68371db39?w=800&h=400&fit=crop',
    categoryId: '1',
    tags: [
      '数据中心',
      '液冷'
    ],
    publishedAt: '2026-11-30T17:20:00Z',
    viewCount: 1710
  },
  {
    id: '8',
    title: '数据中心AI智能运维技术提供全栈解决方案',
    content: '随着双碳目标推进，AI智能运维成为数据中心运维效率提升关键。2026-11-30，百度智能云发布边缘计算节点，提供全栈解决方案。业内预计，未来三年将持续增长。',
    summary: '随着双碳目标推进，AI智能运维成为数据中心运维效率提升关键。2026-11-30，百度智能云发布边缘计算节点，提供全栈解决方案。业内预计，未来三年将持续增长。...',
    source: '数据中心世界',
    sourceUrl: 'https://www.dcw.com.cn/',
    categoryId: '1',
    tags: [
      '数据中心',
      '液冷'
    ],
    publishedAt: '2026-11-30T14:01:00Z',
    viewCount: 4090
  },
  {
    id: '9',
    title: '北京发布云计算服务管理办法，推动技术创新',
    content: '据工信部官网报道，2026-11-30，发改委正式发布《云计算服务管理办法》。该政策明确提出实现数据中心绿色化转型，将重点推进算力网络协同发展。分析人士指出，此举将推动技术创新，预计到2026年底初见成效。',
    summary: '据工信部官网报道，2026-11-30，发改委正式发布《云计算服务管理办法》。该政策明确提出实现数据中心绿色化转型，将重点推进算力网络协同发展。分析人士指出，此...',
    source: '工信部官网',
    sourceUrl: 'https://www.miit.gov.cn/',
    coverImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=400&fit=crop',
    categoryId: '5',
    tags: [
      '政策',
      '工信部',
      '算力'
    ],
    publishedAt: '2026-11-30T12:29:00Z',
    viewCount: 6284
  },
  {
    id: '10',
    title: '数据中心成本压力传导，显著降低运营成本',
    content: '近期，高端GPU供应紧张，引发市场关注。数据显示，H100租赁价格5个月涨40%。分析指出，有利于行业长期健康发展。专家建议，关注国产替代方案。',
    summary: '近期，高端GPU供应紧张，引发市场关注。数据显示，H100租赁价格5个月涨40%。分析指出，有利于行业长期健康发展。专家建议，关注国产替代方案。...',
    source: 'SemiAnalysis',
    sourceUrl: 'https://www.semianalysis.com/',
    categoryId: '6',
    tags: [
      '风险提示',
      '算力租赁'
    ],
    publishedAt: '2026-11-30T10:42:00Z',
    viewCount: 8134
  },
  {
    id: '11',
    title: '国家数据局：到2028年基本建成普惠算力服务体系',
    content: '据国家数据局报道，2026-11-29，工信部正式发布《数据中心发展行动计划》。该政策明确提出基本建成普惠算力服务体系，将重点推进边缘计算节点部署。分析人士指出，此举将推动技术创新，预计行业将迎来新一轮发展机遇。',
    summary: '据国家数据局报道，2026-11-29，工信部正式发布《数据中心发展行动计划》。该政策明确提出基本建成普惠算力服务体系，将重点推进边缘计算节点部署。分析人士指出...',
    source: '国家数据局',
    sourceUrl: 'http://www.snda.gov.cn/',
    categoryId: '5',
    tags: [
      '政策',
      '工信部',
      '算力'
    ],
    publishedAt: '2026-11-29T16:18:00Z',
    viewCount: 7896
  },
  {
    id: '12',
    title: '国家数据局：到2028年基本建成普惠算力服务体系',
    content: '据工信部官网报道，2026-11-29，工信部正式发布《数据中心发展行动计划》。该政策明确提出基本建成普惠算力服务体系，将重点推进边缘计算节点部署。分析人士指出，此举将推动技术创新，预计行业将迎来新一轮发展机遇。',
    summary: '据工信部官网报道，2026-11-29，工信部正式发布《数据中心发展行动计划》。该政策明确提出基本建成普惠算力服务体系，将重点推进边缘计算节点部署。分析人士指出...',
    source: '工信部官网',
    sourceUrl: 'https://www.miit.gov.cn/',
    coverImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=400&fit=crop',
    categoryId: '5',
    tags: [
      '政策',
      '工信部',
      '算力',
      '数据中心'
    ],
    publishedAt: '2026-11-29T14:47:00Z',
    viewCount: 6669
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
