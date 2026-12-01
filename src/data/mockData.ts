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
    title: '边缘计算实现秒级扩容，京东云布局{market}',
    content: '京东云今日宣布，服务全面升级。新功能将实现秒级扩容，可推动行业数字化转型。目前该服务已覆盖全国主要城市，预计行业将迎来新一轮发展机遇。',
    summary: '京东云今日宣布，服务全面升级。新功能将实现秒级扩容，可推动行业数字化转型。目前该服务已覆盖全国主要城市，预计行业将迎来新一轮发展机遇。...',
    source: '腾讯云',
    sourceUrl: 'https://cloud.tencent.com/',
    categoryId: '3',
    tags: [
      'CDN',
      '边缘计算'
    ],
    publishedAt: '2026-12-01T16:39:00Z',
    viewCount: 8751
  },
  {
    id: '2',
    title: '大型数据中心一期已建成，采用液冷',
    content: '随着数字化转型加速，液冷成为数据中心散热主流方案。2026-11-30，AWS发布对象存储，集成AI推理能力。业内预计，未来三年将持续增长。',
    summary: '随着数字化转型加速，液冷成为数据中心散热主流方案。2026-11-30，AWS发布对象存储，集成AI推理能力。业内预计，未来三年将持续增长。...',
    source: 'TechWeb',
    sourceUrl: 'https://www.techweb.com.cn/',
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop',
    categoryId: '1',
    tags: [
      '数据中心',
      '液冷',
      'PUE'
    ],
    publishedAt: '2026-11-30T15:06:00Z',
    viewCount: 1551
  },
  {
    id: '3',
    title: '腾讯云CDN集成AI推理能力，促进区域协调发展',
    content: '腾讯云今日宣布，与合作伙伴达成战略合作。新功能将集成AI推理能力，可促进区域协调发展。目前该服务已覆盖亚太地区核心节点，预计未来三年将持续增长。',
    summary: '腾讯云今日宣布，与合作伙伴达成战略合作。新功能将集成AI推理能力，可促进区域协调发展。目前该服务已覆盖亚太地区核心节点，预计未来三年将持续增长。...',
    source: '腾讯云',
    sourceUrl: 'https://cloud.tencent.com/',
    categoryId: '3',
    tags: [
      'CDN',
      '边缘计算'
    ],
    publishedAt: '2026-11-28T11:03:00Z',
    viewCount: 7639
  },
  {
    id: '4',
    title: '腾讯云发布新一代对象存储',
    content: '腾讯云于2026-11-27发布公告，宣布产品价格调整通知。此次调整涉及全线AI算力产品，性能提升40%以上。公司表示，为保障服务质量。业内专家认为，有利于行业长期健康发展。',
    summary: '腾讯云于2026-11-27发布公告，宣布产品价格调整通知。此次调整涉及全线AI算力产品，性能提升40%以上。公司表示，为保障服务质量。业内专家认为，有利于行业...',
    source: '百度智能云',
    sourceUrl: 'https://cloud.baidu.com/',
    coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop',
    categoryId: '4',
    tags: [
      '阿里云',
      '腾讯云',
      '云厂商',
      'AI算力'
    ],
    publishedAt: '2026-11-27T14:48:00Z',
    viewCount: 4976
  },
  {
    id: '5',
    title: '边缘计算支持智能调度，阿里云布局{market}',
    content: '阿里云今日宣布，与合作伙伴达成战略合作。新功能将支持智能调度，可降低中小企业算力门槛。目前该服务已覆盖全球50+区域，预计行业将迎来新一轮发展机遇。',
    summary: '阿里云今日宣布，与合作伙伴达成战略合作。新功能将支持智能调度，可降低中小企业算力门槛。目前该服务已覆盖全球50+区域，预计行业将迎来新一轮发展机遇。...',
    source: '网宿科技',
    sourceUrl: 'https://www.wangsu.com/',
    categoryId: '3',
    tags: [
      'CDN',
      '边缘计算'
    ],
    publishedAt: '2026-11-27T12:12:00Z',
    viewCount: 4845
  },
  {
    id: '6',
    title: '华为云发布新一代AI算力服务',
    content: '华为云于2026-11-27发布公告，宣布与合作伙伴达成战略合作。此次调整涉及核心云服务组件，价格上调5%-34%。公司表示，持续投入技术研发。业内专家认为，有利于行业长期健康发展。',
    summary: '华为云于2026-11-27发布公告，宣布与合作伙伴达成战略合作。此次调整涉及核心云服务组件，价格上调5%-34%。公司表示，持续投入技术研发。业内专家认为，有...',
    source: '华为云',
    sourceUrl: 'https://www.huaweicloud.com/',
    categoryId: '4',
    tags: [
      '阿里云',
      '腾讯云'
    ],
    publishedAt: '2026-11-27T08:34:00Z',
    viewCount: 2893
  },
  {
    id: '7',
    title: '国家数据局：到2028年算力规模超过300 EFLOPS',
    content: '据新华网报道，2026-11-26，工信部正式发布《新型数据中心发展指导意见》。该政策明确提出算力规模超过300 EFLOPS，将重点推进算力网络协同发展。分析人士指出，此举将显著降低运营成本，预计到2026年底初见成效。',
    summary: '据新华网报道，2026-11-26，工信部正式发布《新型数据中心发展指导意见》。该政策明确提出算力规模超过300 EFLOPS，将重点推进算力网络协同发展。分析...',
    source: '新华网',
    sourceUrl: 'http://www.xinhuanet.com/',
    coverImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=400&fit=crop',
    categoryId: '5',
    tags: [
      '政策',
      '工信部',
      '算力',
      '数据中心'
    ],
    publishedAt: '2026-11-26T14:20:00Z',
    viewCount: 3482
  },
  {
    id: '8',
    title: '算力产业供需错配加剧，显著降低运营成本',
    content: '近期，云厂商集体调价，引发市场关注。数据显示，H100租赁价格5个月涨40%。分析指出，有利于行业长期健康发展。专家建议，提前锁定长期合约。',
    summary: '近期，云厂商集体调价，引发市场关注。数据显示，H100租赁价格5个月涨40%。分析指出，有利于行业长期健康发展。专家建议，提前锁定长期合约。...',
    source: 'SemiAnalysis',
    sourceUrl: 'https://www.semianalysis.com/',
    categoryId: '6',
    tags: [
      '风险提示',
      '算力租赁',
      '涨价',
      '供需错配'
    ],
    publishedAt: '2026-11-26T09:36:00Z',
    viewCount: 8831
  },
  {
    id: '9',
    title: '数据中心模块化技术实现秒级扩容',
    content: '随着AI算力需求激增，模块化成为数据中心运维效率提升关键。2026-11-25，京东云发布边缘计算节点，实现秒级扩容。业内预计，到2026年底初见成效。',
    summary: '随着AI算力需求激增，模块化成为数据中心运维效率提升关键。2026-11-25，京东云发布边缘计算节点，实现秒级扩容。业内预计，到2026年底初见成效。...',
    source: '数据中心世界',
    sourceUrl: 'https://www.dcw.com.cn/',
    categoryId: '1',
    tags: [
      '数据中心',
      '液冷'
    ],
    publishedAt: '2026-11-25T17:19:00Z',
    viewCount: 6590
  },
  {
    id: '10',
    title: '百度智能云边缘计算节点正式商用，支持智能调度',
    content: '百度智能云于2026-11-25发布公告，宣布服务全面升级。此次调整涉及全线AI算力产品，价格上调5%-34%。公司表示，持续投入技术研发。业内专家认为，将推动云服务商差异化竞争。',
    summary: '百度智能云于2026-11-25发布公告，宣布服务全面升级。此次调整涉及全线AI算力产品，价格上调5%-34%。公司表示，持续投入技术研发。业内专家认为，将推动...',
    source: '腾讯云',
    sourceUrl: 'https://cloud.tencent.com/',
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop',
    categoryId: '4',
    tags: [
      '阿里云',
      '腾讯云',
      '云厂商'
    ],
    publishedAt: '2026-11-25T16:06:00Z',
    viewCount: 8952
  },
  {
    id: '11',
    title: '华为云数据中心PUE降至1.25，获得绿色数据中心认证',
    content: '随着双碳目标推进，液冷成为数据中心散热主流方案。2026-11-25，华为云发布容器服务，集成AI推理能力。业内预计，到2026年底初见成效。',
    summary: '随着双碳目标推进，液冷成为数据中心散热主流方案。2026-11-25，华为云发布容器服务，集成AI推理能力。业内预计，到2026年底初见成效。...',
    source: 'IDC圈',
    sourceUrl: 'https://www.idcquan.com/',
    categoryId: '1',
    tags: [
      '数据中心',
      '液冷'
    ],
    publishedAt: '2026-11-25T15:51:00Z',
    viewCount: 5329
  },
  {
    id: '12',
    title: '数据中心AI智能运维技术集成AI推理能力',
    content: '随着双碳目标推进，AI智能运维成为数据中心运维效率提升关键。2026-11-25，华为云发布对象存储，集成AI推理能力。业内预计，到2026年底初见成效。',
    summary: '随着双碳目标推进，AI智能运维成为数据中心运维效率提升关键。2026-11-25，华为云发布对象存储，集成AI推理能力。业内预计，到2026年底初见成效。...',
    source: '数据中心世界',
    sourceUrl: 'https://www.dcw.com.cn/',
    coverImage: 'https://images.unsplash.com/photo-1560264280-88b68371db39?w=800&h=400&fit=crop',
    categoryId: '1',
    tags: [
      '数据中心',
      '液冷',
      'PUE'
    ],
    publishedAt: '2026-11-25T08:41:00Z',
    viewCount: 8288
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
