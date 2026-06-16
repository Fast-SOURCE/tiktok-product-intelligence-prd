/**
 * Dashboard — 概览总览
 * 核心KPI + 活动流 + 快速入口
 */

import { Link } from "wouter";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import {
  dashboardKPIs, recentActivities, trendTimelineData,
  trendingProducts, competitors,
} from "@/lib/mockData";

const moduleCards = [
  {
    path: "/trends",
    icon: "📡",
    title: "全网趋势监控",
    desc: "实时扫描TikTok热门标签、挑战赛、音频趋势，发现潜在爆款品类",
    stat: "2,847 品类监控中",
    color: "#FE2C55",
    bg: "from-red-50 to-rose-50",
    border: "border-red-100",
  },
  {
    path: "/competitors",
    icon: "🔍",
    title: "竞品数据追踪",
    desc: "监控竞品销量、价格变动、达人矩阵，识别市场空白与差异化机会",
    stat: "4 家竞品实时监控",
    color: "#0ea5e9",
    bg: "from-sky-50 to-cyan-50",
    border: "border-sky-100",
  },
  {
    path: "/pricing",
    icon: "💰",
    title: "智能定价策略",
    desc: "基于成本、竞品价格和市场需求，动态调整商品价格实现利润最大化",
    stat: "7 个调价建议待确认",
    color: "#FF9500",
    bg: "from-orange-50 to-amber-50",
    border: "border-orange-100",
  },
  {
    path: "/roi",
    icon: "📈",
    title: "选品ROI预测",
    desc: "机器学习预测新品转化率和ROI，辅助选品决策，降低试错成本",
    stat: "3 个强烈推荐新品",
    color: "#A855F7",
    bg: "from-purple-50 to-violet-50",
    border: "border-purple-100",
  },
];

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Welcome banner */}
      <div
        className="rounded-2xl p-6 text-white relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0a0a0f 0%, #1a0a0f 50%, #0a1a1a 100%)" }}
      >
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(circle at 20% 50%, #FE2C55 0%, transparent 50%), radial-gradient(circle at 80% 50%, #25F4EE 0%, transparent 50%)",
          }}
        />
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <div className="text-sm text-white/60 mb-1">TikTok电商全链路AI智能体 · 模块 3.1</div>
            <h2 className="text-2xl font-extrabold mb-2" style={{ fontFamily: "Syne, sans-serif" }}>
              智能选品与市场洞察
              <span className="ml-3 text-sm font-normal px-2 py-0.5 rounded-full border border-white/20 bg-white/10">
                MVP Demo
              </span>
            </h2>
            <p className="text-white/70 text-sm max-w-xl">
              当前监控 <span className="text-[#FE2C55] font-semibold">2,847</span> 个品类 ·
              追踪 <span className="text-[#25F4EE] font-semibold">4</span> 家竞品 ·
              今日发现 <span className="text-[#FF9500] font-semibold">3</span> 个爆款机会
            </p>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <div className="text-center">
              <div className="text-3xl font-extrabold text-[#FE2C55]" style={{ fontFamily: "Syne, sans-serif" }}>$112B</div>
              <div className="text-xs text-white/50">2026全球GMV预测</div>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="text-center">
              <div className="text-3xl font-extrabold text-[#25F4EE]" style={{ fontFamily: "Syne, sans-serif" }}>207%</div>
              <div className="text-xs text-white/50">美国市场同比增长</div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {dashboardKPIs.map((kpi) => (
          <div key={kpi.label} className="metric-card">
            <div className="flex items-start justify-between mb-3">
              <span className="text-2xl">{kpi.icon}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  kpi.changeType === "up"
                    ? "bg-green-50 text-green-600"
                    : kpi.changeType === "warning"
                    ? "bg-orange-50 text-orange-600"
                    : "bg-gray-50 text-gray-500"
                }`}
              >
                {kpi.change}
              </span>
            </div>
            <div className="text-2xl font-extrabold text-gray-900 mb-1" style={{ fontFamily: "Syne, sans-serif" }}>
              {kpi.value}
            </div>
            <div className="text-xs text-gray-500">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Module cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {moduleCards.map((card) => (
          <Link key={card.path} href={card.path}>
            <div className={`bg-gradient-to-br ${card.bg} border ${card.border} rounded-2xl p-5 cursor-pointer transition-all duration-200 hover:shadow-md hover:-translate-y-1 h-full`}>
              <div className="text-2xl mb-3">{card.icon}</div>
              <h3 className="font-bold text-gray-900 text-sm mb-2" style={{ fontFamily: "Syne, sans-serif" }}>
                {card.title}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed mb-3">{card.desc}</p>
              <div className="text-xs font-semibold" style={{ color: card.color }}>
                {card.stat} →
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* Trend chart */}
        <div className="lg:col-span-2 chart-container">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-gray-900 text-sm" style={{ fontFamily: "Syne, sans-serif" }}>
                热门品类趋势热度（近21天）
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">趋势评分 0-100</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-green-600 bg-green-50 px-2 py-1 rounded-lg border border-green-100">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 pulse-live" />
              实时更新
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={trendTimelineData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FE2C55" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#FE2C55" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#25F4EE" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#25F4EE" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="g3" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF9500" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#FF9500" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#9CA3AF" }} />
              <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} domain={[0, 100]} />
              <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #E5E7EB", fontSize: "12px" }} />
              <Legend iconType="circle" iconSize={6} wrapperStyle={{ fontSize: "11px" }} />
              <Area type="monotone" dataKey="hyaluronic" name="玻尿酸精华" stroke="#FE2C55" strokeWidth={2} fill="url(#g1)" />
              <Area type="monotone" dataKey="sunscreen" name="防晒喷雾" stroke="#25F4EE" strokeWidth={2} fill="url(#g2)" />
              <Area type="monotone" dataKey="collagen" name="胶原蛋白" stroke="#FF9500" strokeWidth={2} fill="url(#g3)" />
              <Area type="monotone" dataKey="bbcream" name="气垫BB霜" stroke="#A855F7" strokeWidth={2} fill="none" strokeDasharray="4 2" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Activity feed */}
        <div className="chart-container">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900 text-sm" style={{ fontFamily: "Syne, sans-serif" }}>
              实时活动流
            </h3>
            <span className="text-xs text-gray-400">今日</span>
          </div>
          <div className="space-y-3 overflow-y-auto" style={{ maxHeight: "220px" }}>
            {recentActivities.map((act, i) => (
              <div key={i} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style={{ background: act.color }} />
                  {i < recentActivities.length - 1 && (
                    <div className="w-px flex-1 mt-1" style={{ background: "rgba(0,0,0,0.06)" }} />
                  )}
                </div>
                <div className="pb-3 flex-1">
                  <div className="text-xs text-gray-500 mb-0.5">{act.time}</div>
                  <div className="text-xs text-gray-700 leading-relaxed">{act.message}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top products table */}
      <div className="chart-container">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-gray-900 text-sm" style={{ fontFamily: "Syne, sans-serif" }}>
              今日趋势热榜 Top 5
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">按趋势评分排序</p>
          </div>
          <Link href="/trends">
            <span className="text-xs text-[#FE2C55] font-medium hover:underline cursor-pointer">查看全部 →</span>
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                {["排名", "商品名称", "品类", "趋势评分", "7日增长", "7日GMV", "情感分", "阶段"].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-400 pb-2 pr-4 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {trendingProducts.slice(0, 5).map((p) => (
                <tr key={p.rank} className="border-b border-gray-50 table-row-hover">
                  <td className="py-3 pr-4">
                    <span className={`text-sm font-bold ${p.rank <= 3 ? "text-[#FE2C55]" : "text-gray-400"}`}>
                      #{p.rank}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-sm font-medium text-gray-900 whitespace-nowrap">{p.name}</td>
                  <td className="py-3 pr-4">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{p.category}</span>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${p.trendScore}%`, background: "linear-gradient(90deg, #FE2C55, #ff6b8a)" }} />
                      </div>
                      <span className="text-xs font-bold text-gray-700">{p.trendScore}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-sm font-semibold text-green-600">+{p.weeklyGrowth}%</td>
                  <td className="py-3 pr-4 text-sm text-gray-700">${(p.gmv7d / 1000000).toFixed(1)}M</td>
                  <td className="py-3 pr-4">
                    <span className={`text-xs font-medium ${p.sentiment >= 90 ? "text-green-600" : p.sentiment >= 80 ? "text-orange-500" : "text-red-500"}`}>
                      {p.sentiment}%
                    </span>
                  </td>
                  <td className="py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium stage-${p.stage}`}>
                      {p.stage}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
