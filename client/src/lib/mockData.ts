/**
 * Mock Data Layer — TikTok智能选品与市场洞察模块 MVP
 * 演示场景：美妆个护品类，美国市场，2026年Q1-Q2
 */

// ─── 1. 全网趋势监控 ─────────────────────────────────────────────────────────

export const trendingProducts = [
  { rank: 1, name: "玻尿酸精华液", category: "护肤", trendScore: 98, weeklyGrowth: 312, gmv7d: 2840000, videos: 48200, sentiment: 94, stage: "爆发期", tags: ["#SkinCare", "#HyaluronicAcid", "#GlowUp"] },
  { rank: 2, name: "防晒喷雾SPF50+", category: "防晒", trendScore: 95, weeklyGrowth: 287, gmv7d: 1920000, videos: 36700, sentiment: 91, stage: "爆发期", tags: ["#Sunscreen", "#SummerSkin", "#SPF50"] },
  { rank: 3, name: "胶原蛋白口服液", category: "健康美容", trendScore: 91, weeklyGrowth: 241, gmv7d: 1560000, videos: 29400, sentiment: 88, stage: "爆发期", tags: ["#Collagen", "#BeautyFromWithin", "#AntiAging"] },
  { rank: 4, name: "气垫BB霜", category: "彩妆", trendScore: 87, weeklyGrowth: 198, gmv7d: 1340000, videos: 24100, sentiment: 85, stage: "成长期", tags: ["#BBCream", "#NaturalMakeup", "#CushionFoundation"] },
  { rank: 5, name: "卸妆膏", category: "护肤", trendScore: 84, weeklyGrowth: 176, gmv7d: 1120000, videos: 21800, sentiment: 92, stage: "成长期", tags: ["#CleansingBalm", "#DoubleCleanser", "#KBeauty"] },
  { rank: 6, name: "维C美白精华", category: "护肤", trendScore: 81, weeklyGrowth: 154, gmv7d: 980000, videos: 18900, sentiment: 87, stage: "成长期", tags: ["#VitaminC", "#Brightening", "#GlassySkin"] },
  { rank: 7, name: "睫毛增长液", category: "彩妆", trendScore: 78, weeklyGrowth: 132, gmv7d: 860000, videos: 16200, sentiment: 79, stage: "成长期", tags: ["#LashSerum", "#LongLashes", "#LashGrowth"] },
  { rank: 8, name: "香氛身体乳", category: "身体护理", trendScore: 74, weeklyGrowth: 118, gmv7d: 740000, videos: 14500, sentiment: 90, stage: "萌芽期", tags: ["#BodyLotion", "#Fragrance", "#SelfCare"] },
  { rank: 9, name: "唇部护理套装", category: "彩妆", trendScore: 71, weeklyGrowth: 104, gmv7d: 620000, videos: 12300, sentiment: 86, stage: "萌芽期", tags: ["#LipCare", "#LipMask", "#PoutPerfect"] },
  { rank: 10, name: "头皮精华", category: "护发", trendScore: 68, weeklyGrowth: 89, gmv7d: 510000, videos: 10800, sentiment: 83, stage: "萌芽期", tags: ["#ScalpCare", "#HairGrowth", "#ScalpSerum"] },
];

export const trendTimelineData = [
  { date: "5/1", hyaluronic: 42, sunscreen: 38, collagen: 28, bbcream: 22 },
  { date: "5/3", hyaluronic: 58, sunscreen: 44, collagen: 35, bbcream: 28 },
  { date: "5/5", hyaluronic: 71, sunscreen: 52, collagen: 42, bbcream: 31 },
  { date: "5/7", hyaluronic: 85, sunscreen: 61, collagen: 51, bbcream: 38 },
  { date: "5/9", hyaluronic: 94, sunscreen: 74, collagen: 63, bbcream: 44 },
  { date: "5/11", hyaluronic: 98, sunscreen: 82, collagen: 72, bbcream: 51 },
  { date: "5/13", hyaluronic: 96, sunscreen: 88, collagen: 79, bbcream: 58 },
  { date: "5/15", hyaluronic: 98, sunscreen: 91, collagen: 84, bbcream: 63 },
  { date: "5/17", hyaluronic: 97, sunscreen: 93, collagen: 88, bbcream: 69 },
  { date: "5/19", hyaluronic: 98, sunscreen: 95, collagen: 91, bbcream: 74 },
  { date: "5/21", hyaluronic: 98, sunscreen: 95, collagen: 91, bbcream: 87 },
];

export const platformCrossValidation = [
  { platform: "TikTok", hyaluronic: 98, sunscreen: 95, collagen: 91 },
  { platform: "Google Trends", hyaluronic: 87, sunscreen: 92, collagen: 76 },
  { platform: "Amazon BSR", hyaluronic: 82, sunscreen: 88, collagen: 71 },
  { platform: "Instagram", hyaluronic: 91, sunscreen: 84, collagen: 68 },
  { platform: "Pinterest", hyaluronic: 79, sunscreen: 77, collagen: 62 },
];

export const trendAlerts = [
  { id: 1, product: "玻尿酸精华液", type: "爆款预警", message: "过去24小时热度上升 +312%，建议立即备货", severity: "high", time: "10分钟前" },
  { id: 2, product: "防晒喷雾SPF50+", type: "趋势加速", message: "进入爆发期，竞品库存告急，窗口期约7天", severity: "high", time: "32分钟前" },
  { id: 3, product: "胶原蛋白口服液", type: "新趋势", message: "健康美容品类整体热度上升，关联品类机会", severity: "medium", time: "1小时前" },
  { id: 4, product: "气垫BB霜", type: "竞品动态", message: "主要竞品 BeautyPro 新品上架，需关注", severity: "medium", time: "2小时前" },
  { id: 5, product: "头皮精华", type: "萌芽信号", message: "搜索量7日增长89%，建议纳入观察列表", severity: "low", time: "3小时前" },
];

// ─── 2. 竞品数据追踪 ─────────────────────────────────────────────────────────

export const competitors = [
  {
    id: 1,
    name: "GlowLab Beauty",
    avatar: "GL",
    color: "#FE2C55",
    followers: 2840000,
    monthlyGmv: 4200000,
    skuCount: 47,
    avgPrice: 38.9,
    returnRate: 3.2,
    rating: 4.8,
    topProduct: "玻尿酸精华液Pro",
    creatorCount: 284,
    recentChange: "+18%",
    changeType: "up",
  },
  {
    id: 2,
    name: "SkinFirst US",
    avatar: "SF",
    color: "#25F4EE",
    followers: 1920000,
    monthlyGmv: 2800000,
    skuCount: 32,
    avgPrice: 42.5,
    returnRate: 4.1,
    rating: 4.6,
    topProduct: "防晒精华两用液",
    creatorCount: 196,
    recentChange: "+7%",
    changeType: "up",
  },
  {
    id: 3,
    name: "NaturalGlow Co.",
    avatar: "NG",
    color: "#FF9500",
    followers: 1450000,
    monthlyGmv: 1960000,
    skuCount: 28,
    avgPrice: 29.8,
    returnRate: 5.8,
    rating: 4.3,
    topProduct: "有机卸妆膏",
    creatorCount: 142,
    recentChange: "-3%",
    changeType: "down",
  },
  {
    id: 4,
    name: "BeautyPro Store",
    avatar: "BP",
    color: "#A855F7",
    followers: 980000,
    monthlyGmv: 1340000,
    skuCount: 21,
    avgPrice: 35.2,
    returnRate: 3.9,
    rating: 4.5,
    topProduct: "气垫BB霜新款",
    creatorCount: 108,
    recentChange: "+24%",
    changeType: "up",
  },
];

export const competitorGmvTrend = [
  { month: "12月", glowlab: 2800, skinfirst: 2100, naturalglow: 2200, beautypro: 800 },
  { month: "1月", glowlab: 3100, skinfirst: 2300, naturalglow: 2100, beautypro: 900 },
  { month: "2月", glowlab: 3400, skinfirst: 2500, naturalglow: 2000, beautypro: 1000 },
  { month: "3月", glowlab: 3700, skinfirst: 2600, naturalglow: 1950, beautypro: 1100 },
  { month: "4月", glowlab: 3900, skinfirst: 2700, naturalglow: 1970, beautypro: 1200 },
  { month: "5月", glowlab: 4200, skinfirst: 2800, naturalglow: 1960, beautypro: 1340 },
];

export const creatorMatrix = [
  { tier: "纳米达人 (1K-10K)", count: 142, avgRoi: 3.2, avgGmv: 8400, percentage: 45 },
  { tier: "微型达人 (10K-100K)", count: 98, avgRoi: 4.8, avgGmv: 24600, percentage: 31 },
  { tier: "中型达人 (100K-1M)", count: 38, avgRoi: 6.1, avgGmv: 84000, percentage: 12 },
  { tier: "宏观达人 (1M+)", count: 6, avgRoi: 8.4, avgGmv: 420000, percentage: 2 },
];

export const reviewInsights = [
  { keyword: "保湿效果好", count: 2847, sentiment: "positive", percentage: 34 },
  { keyword: "上脸清爽", count: 1923, sentiment: "positive", percentage: 23 },
  { keyword: "性价比高", count: 1654, sentiment: "positive", percentage: 20 },
  { keyword: "包装精美", count: 1102, sentiment: "positive", percentage: 13 },
  { keyword: "发货速度慢", count: 486, sentiment: "negative", percentage: 6 },
  { keyword: "容量偏小", count: 312, sentiment: "negative", percentage: 4 },
];

export const priceChangeLogs = [
  { competitor: "GlowLab Beauty", product: "玻尿酸精华液Pro", oldPrice: 42.9, newPrice: 38.9, change: -9.3, time: "今天 09:24" },
  { competitor: "BeautyPro Store", product: "气垫BB霜新款", oldPrice: 28.9, newPrice: 35.2, change: +21.8, time: "昨天 16:45" },
  { competitor: "SkinFirst US", product: "防晒精华两用液", oldPrice: 45.0, newPrice: 42.5, change: -5.6, time: "昨天 11:30" },
  { competitor: "NaturalGlow Co.", product: "有机卸妆膏", oldPrice: 32.0, newPrice: 29.8, change: -6.9, time: "2天前 14:20" },
];

// ─── 3. 智能定价策略 ─────────────────────────────────────────────────────────

export const costBreakdown = {
  product: "玻尿酸精华液 (30ml)",
  purchaseCost: 8.5,
  platformFee: 2.8,    // 7% of 40
  shippingCost: 3.2,
  returnCost: 1.4,     // 3.5% return rate * handling
  adCost: 4.8,
  creatorCommission: 2.4,
  totalCost: 23.1,
  currentPrice: 39.9,
  currentMargin: 42.1,
  suggestedPrice: 42.9,
  suggestedMargin: 46.2,
  competitorAvgPrice: 40.8,
};

export const pricingSimulation = [
  { price: 29.9, margin: 22.8, convRate: 8.4, dailySales: 142, dailyProfit: 968 },
  { price: 32.9, margin: 29.8, convRate: 7.8, dailySales: 128, dailyProfit: 1254 },
  { price: 35.9, margin: 35.7, convRate: 7.1, dailySales: 118, dailyProfit: 1501 },
  { price: 38.9, margin: 40.6, convRate: 6.4, dailySales: 104, dailyProfit: 1685 },
  { price: 39.9, margin: 42.1, convRate: 6.1, dailySales: 98, dailyProfit: 1731 },
  { price: 42.9, margin: 46.2, convRate: 5.6, dailySales: 89, dailyProfit: 1844, recommended: true },
  { price: 45.9, margin: 49.7, convRate: 4.8, dailySales: 74, dailyProfit: 1823 },
  { price: 49.9, margin: 53.7, convRate: 3.9, dailySales: 58, dailyProfit: 1700 },
  { price: 54.9, margin: 57.9, convRate: 2.8, dailySales: 41, dailyProfit: 1381 },
];

export const abTestData = [
  { name: "方案A: $39.9", convRate: 6.1, gmv: 3904, profit: 1731, orders: 98, status: "running" },
  { name: "方案B: $42.9", convRate: 5.6, gmv: 3818, profit: 1844, orders: 89, status: "running" },
  { name: "方案C: $45.9", convRate: 4.8, gmv: 3396, profit: 1823, orders: 74, status: "paused" },
];

export const dynamicPricingHistory = [
  { time: "00:00", price: 39.9, sales: 12, event: null },
  { time: "04:00", price: 39.9, sales: 8, event: null },
  { time: "08:00", price: 41.9, sales: 18, event: "早高峰调价" },
  { time: "10:00", price: 42.9, sales: 24, event: "竞品降价响应" },
  { time: "12:00", price: 42.9, sales: 31, event: null },
  { time: "14:00", price: 44.9, sales: 28, event: "午间需求高峰" },
  { time: "16:00", price: 42.9, sales: 35, event: null },
  { time: "18:00", price: 43.9, sales: 42, event: "晚高峰调价" },
  { time: "20:00", price: 44.9, sales: 48, event: "黄金时段溢价" },
  { time: "22:00", price: 42.9, sales: 38, event: null },
  { time: "23:59", price: 39.9, sales: 22, event: "夜间促销" },
];

// ─── 4. 选品ROI预测 ─────────────────────────────────────────────────────────

export const roiPredictions = [
  {
    id: 1,
    product: "玻尿酸精华液",
    category: "护肤",
    price: 42.9,
    trendScore: 98,
    competitionScore: 72,
    profitScore: 88,
    predictionScore: 94,
    overallScore: 91,
    predictedMonthlySales: 2840,
    predictedMonthlyGmv: 121836,
    predictedRoas: 4.8,
    predictedRoi: 182,
    confidence: 94,
    recommendation: "强烈推荐",
    recColor: "#22C55E",
  },
  {
    id: 2,
    product: "防晒喷雾SPF50+",
    category: "防晒",
    price: 28.9,
    trendScore: 95,
    competitionScore: 68,
    profitScore: 74,
    predictionScore: 89,
    overallScore: 84,
    predictedMonthlySales: 3120,
    predictedMonthlyGmv: 90168,
    predictedRoas: 4.2,
    predictedRoi: 156,
    confidence: 89,
    recommendation: "推荐",
    recColor: "#22C55E",
  },
  {
    id: 3,
    product: "胶原蛋白口服液",
    category: "健康美容",
    price: 54.9,
    trendScore: 91,
    competitionScore: 81,
    profitScore: 91,
    predictionScore: 85,
    overallScore: 88,
    predictedMonthlySales: 1680,
    predictedMonthlyGmv: 92232,
    predictedRoas: 5.1,
    predictedRoi: 198,
    confidence: 85,
    recommendation: "推荐",
    recColor: "#22C55E",
  },
  {
    id: 4,
    product: "气垫BB霜",
    category: "彩妆",
    price: 34.9,
    trendScore: 87,
    competitionScore: 54,
    profitScore: 68,
    predictionScore: 76,
    overallScore: 72,
    predictedMonthlySales: 1240,
    predictedMonthlyGmv: 43276,
    predictedRoas: 3.4,
    predictedRoi: 112,
    confidence: 76,
    recommendation: "谨慎",
    recColor: "#FF9500",
  },
  {
    id: 5,
    product: "睫毛增长液",
    category: "彩妆",
    price: 29.9,
    trendScore: 78,
    competitionScore: 45,
    profitScore: 62,
    predictionScore: 71,
    overallScore: 64,
    predictedMonthlySales: 920,
    predictedMonthlyGmv: 27508,
    predictedRoas: 2.8,
    predictedRoi: 84,
    confidence: 71,
    recommendation: "观望",
    recColor: "#EF4444",
  },
];

export const salesForecastData = [
  { week: "第1周", predicted: 420, lower: 380, upper: 460, actual: 408 },
  { week: "第2周", predicted: 580, lower: 530, upper: 630, actual: 612 },
  { week: "第3周", predicted: 720, lower: 660, upper: 780, actual: 748 },
  { week: "第4周", predicted: 840, lower: 770, upper: 910, actual: 824 },
  { week: "第5周", predicted: 920, lower: 840, upper: 1000, actual: null },
  { week: "第6周", predicted: 980, lower: 890, upper: 1070, actual: null },
  { week: "第7周", predicted: 1020, lower: 920, upper: 1120, actual: null },
  { week: "第8周", predicted: 1040, lower: 930, upper: 1150, actual: null },
];

export const adSimulationData = [
  { budget: 500, impressions: 48000, clicks: 2880, orders: 144, gmv: 6178, roas: 12.4 },
  { budget: 1000, impressions: 92000, clicks: 5520, orders: 264, gmv: 11330, roas: 11.3 },
  { budget: 2000, impressions: 176000, clicks: 10560, orders: 475, gmv: 20378, roas: 10.2 },
  { budget: 5000, impressions: 420000, clicks: 25200, orders: 1058, gmv: 45389, roas: 9.1 },
  { budget: 10000, impressions: 800000, clicks: 48000, orders: 1872, gmv: 80309, roas: 8.0 },
];

// ─── 5. 概览Dashboard ────────────────────────────────────────────────────────

export const dashboardKPIs = [
  { label: "今日趋势监控品类", value: "2,847", change: "+12%", changeType: "up", icon: "📡" },
  { label: "竞品价格变动告警", value: "4", change: "需处理", changeType: "warning", icon: "🔔" },
  { label: "智能调价建议", value: "7", change: "+$2.0 利润/单", changeType: "up", icon: "💰" },
  { label: "待决策新品", value: "23", change: "3个强烈推荐", changeType: "up", icon: "📈" },
];

export const recentActivities = [
  { time: "10:24", type: "alert", message: "玻尿酸精华液热度突增 +312%，触发爆款预警", color: "#FE2C55" },
  { time: "09:58", type: "price", message: "GlowLab Beauty 将玻尿酸精华液降价 9.3%", color: "#FF9500" },
  { time: "09:31", type: "predict", message: "胶原蛋白口服液ROI预测完成，评分88分", color: "#22C55E" },
  { time: "08:45", type: "price", message: "系统建议将玻尿酸精华液调价至 $42.9", color: "#25F4EE" },
  { time: "08:12", type: "trend", message: "防晒品类进入爆发期，建议加速备货", color: "#A855F7" },
  { time: "07:30", type: "alert", message: "BeautyPro Store 新品上架，达人合作数量激增", color: "#FF9500" },
];
