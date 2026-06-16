/**
 * TrendMonitor — 全网趋势监控
 * 趋势热榜 + 跨平台验证 + 爆款预警 + 趋势时间线
 */

import { useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, RadarChart, Radar,
  PolarGrid, PolarAngleAxis, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import {
  trendingProducts, trendTimelineData, platformCrossValidation, trendAlerts,
} from "@/lib/mockData";

const stageColors: Record<string, string> = {
  "爆发期": "#FE2C55",
  "成长期": "#FF9500",
  "萌芽期": "#3B82F6",
  "衰退期": "#94A3B8",
};

export default function TrendMonitor() {
  const [selectedProduct, setSelectedProduct] = useState(trendingProducts[0]);
  const [filterStage, setFilterStage] = useState("全部");

  const stages = ["全部", "爆发期", "成长期", "萌芽期"];
  const filtered = filterStage === "全部" ? trendingProducts : trendingProducts.filter((p) => p.stage === filterStage);

  return (
    <div className="p-6 space-y-5">
      {/* Alerts strip */}
      <div className="space-y-2">
        {trendAlerts.slice(0, 2).map((alert) => (
          <div
            key={alert.id}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-sm ${
              alert.severity === "high"
                ? "bg-red-50 border-red-100 text-red-800"
                : alert.severity === "medium"
                ? "bg-orange-50 border-orange-100 text-orange-800"
                : "bg-blue-50 border-blue-100 text-blue-800"
            }`}
          >
            <span className="text-base">
              {alert.severity === "high" ? "🔴" : alert.severity === "medium" ? "🟡" : "🔵"}
            </span>
            <span className="font-semibold">{alert.product}</span>
            <span className="text-gray-600 flex-1">{alert.message}</span>
            <span className="text-xs text-gray-400 flex-shrink-0">{alert.time}</span>
          </div>
        ))}
      </div>

      {/* Top section: trend timeline + cross-platform radar */}
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 chart-container">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-gray-900 text-sm" style={{ fontFamily: "Syne, sans-serif" }}>
                趋势热度时间线（近21天）
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">趋势评分 0-100，实时更新</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={trendTimelineData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                {[
                  { id: "t1", color: "#FE2C55" },
                  { id: "t2", color: "#25F4EE" },
                  { id: "t3", color: "#FF9500" },
                  { id: "t4", color: "#A855F7" },
                ].map(({ id, color }) => (
                  <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={color} stopOpacity={0.2} />
                    <stop offset="95%" stopColor={color} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#9CA3AF" }} />
              <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} domain={[0, 100]} />
              <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #E5E7EB", fontSize: "12px" }} />
              <Legend iconType="circle" iconSize={6} wrapperStyle={{ fontSize: "11px" }} />
              <Area type="monotone" dataKey="hyaluronic" name="玻尿酸精华" stroke="#FE2C55" strokeWidth={2.5} fill="url(#t1)" />
              <Area type="monotone" dataKey="sunscreen" name="防晒喷雾" stroke="#25F4EE" strokeWidth={2} fill="url(#t2)" />
              <Area type="monotone" dataKey="collagen" name="胶原蛋白" stroke="#FF9500" strokeWidth={2} fill="url(#t3)" />
              <Area type="monotone" dataKey="bbcream" name="气垫BB霜" stroke="#A855F7" strokeWidth={2} fill="url(#t4)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Cross-platform radar */}
        <div className="chart-container">
          <h3 className="font-bold text-gray-900 text-sm mb-1" style={{ fontFamily: "Syne, sans-serif" }}>
            跨平台趋势验证
          </h3>
          <p className="text-xs text-gray-400 mb-3">多平台热度交叉验证（信号可靠性↑）</p>
          <ResponsiveContainer width="100%" height={240}>
            <RadarChart data={platformCrossValidation}>
              <PolarGrid stroke="#E5E7EB" />
              <PolarAngleAxis dataKey="platform" tick={{ fontSize: 10, fill: "#6B7280" }} />
              <Radar name="玻尿酸精华" dataKey="hyaluronic" stroke="#FE2C55" fill="#FE2C55" fillOpacity={0.15} strokeWidth={2} />
              <Radar name="防晒喷雾" dataKey="sunscreen" stroke="#25F4EE" fill="#25F4EE" fillOpacity={0.1} strokeWidth={2} />
              <Radar name="胶原蛋白" dataKey="collagen" stroke="#FF9500" fill="#FF9500" fillOpacity={0.1} strokeWidth={2} />
              <Legend iconType="circle" iconSize={6} wrapperStyle={{ fontSize: "10px" }} />
              <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #E5E7EB", fontSize: "11px" }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Trend leaderboard */}
      <div className="chart-container">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-gray-900 text-sm" style={{ fontFamily: "Syne, sans-serif" }}>
              趋势热榜 Top 10
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">点击行查看详情</p>
          </div>
          {/* Stage filter */}
          <div className="flex gap-1.5">
            {stages.map((s) => (
              <button
                key={s}
                onClick={() => setFilterStage(s)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all duration-150 ${
                  filterStage === s
                    ? "text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
                style={filterStage === s ? { background: stageColors[s] || "#FE2C55" } : {}}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                {["排名", "商品名称", "品类", "趋势评分", "7日增长", "7日GMV", "视频数", "情感分", "阶段", "热门标签"].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-400 pb-2 pr-3 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr
                  key={p.rank}
                  onClick={() => setSelectedProduct(p)}
                  className={`border-b border-gray-50 cursor-pointer transition-colors ${
                    selectedProduct.rank === p.rank ? "bg-red-50/50" : "hover:bg-gray-50"
                  }`}
                >
                  <td className="py-3 pr-3">
                    <span className={`text-sm font-bold ${p.rank <= 3 ? "text-[#FE2C55]" : "text-gray-400"}`}>
                      #{p.rank}
                    </span>
                  </td>
                  <td className="py-3 pr-3 text-sm font-medium text-gray-900 whitespace-nowrap">{p.name}</td>
                  <td className="py-3 pr-3">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{p.category}</span>
                  </td>
                  <td className="py-3 pr-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${p.trendScore}%`, background: `linear-gradient(90deg, ${stageColors[p.stage]}, ${stageColors[p.stage]}88)` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-gray-700">{p.trendScore}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-3 text-sm font-semibold text-green-600">+{p.weeklyGrowth}%</td>
                  <td className="py-3 pr-3 text-sm text-gray-700">${(p.gmv7d / 1000000).toFixed(2)}M</td>
                  <td className="py-3 pr-3 text-sm text-gray-600">{(p.videos / 1000).toFixed(1)}K</td>
                  <td className="py-3 pr-3">
                    <div className="flex items-center gap-1">
                      <div className="w-8 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                        <div className="h-full rounded-full bg-green-400" style={{ width: `${p.sentiment}%` }} />
                      </div>
                      <span className="text-xs text-gray-600">{p.sentiment}%</span>
                    </div>
                  </td>
                  <td className="py-3 pr-3">
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-medium"
                      style={{
                        background: `${stageColors[p.stage]}15`,
                        color: stageColors[p.stage],
                        border: `1px solid ${stageColors[p.stage]}30`,
                      }}
                    >
                      {p.stage}
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="flex gap-1 flex-wrap">
                      {p.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="text-xs px-1.5 py-0.5 rounded bg-gray-100 text-gray-500">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Selected product detail */}
      <div className="chart-container">
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
            style={{ background: `linear-gradient(135deg, ${stageColors[selectedProduct.stage]}, ${stageColors[selectedProduct.stage]}88)` }}
          >
            #{selectedProduct.rank}
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-base" style={{ fontFamily: "Syne, sans-serif" }}>
              {selectedProduct.name}
            </h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-gray-400">{selectedProduct.category}</span>
              <span
                className="text-xs px-2 py-0.5 rounded-full font-medium"
                style={{
                  background: `${stageColors[selectedProduct.stage]}15`,
                  color: stageColors[selectedProduct.stage],
                  border: `1px solid ${stageColors[selectedProduct.stage]}30`,
                }}
              >
                {selectedProduct.stage}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "趋势评分", value: `${selectedProduct.trendScore}/100`, color: "#FE2C55" },
            { label: "7日增长", value: `+${selectedProduct.weeklyGrowth}%`, color: "#22C55E" },
            { label: "7日GMV", value: `$${(selectedProduct.gmv7d / 1000000).toFixed(2)}M`, color: "#FF9500" },
            { label: "情感评分", value: `${selectedProduct.sentiment}%`, color: "#25F4EE" },
          ].map((m) => (
            <div key={m.label} className="bg-gray-50 rounded-xl p-3 border border-gray-100">
              <div className="text-xs text-gray-500 mb-1">{m.label}</div>
              <div className="text-xl font-extrabold" style={{ color: m.color, fontFamily: "Syne, sans-serif" }}>
                {m.value}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {selectedProduct.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 rounded-lg text-sm font-medium"
              style={{ background: `${stageColors[selectedProduct.stage]}10`, color: stageColors[selectedProduct.stage], border: `1px solid ${stageColors[selectedProduct.stage]}20` }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* All alerts */}
      <div className="chart-container">
        <h3 className="font-bold text-gray-900 text-sm mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
          爆款预警中心
        </h3>
        <div className="space-y-2">
          {trendAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-sm ${
                alert.severity === "high"
                  ? "bg-red-50 border-red-100"
                  : alert.severity === "medium"
                  ? "bg-orange-50 border-orange-100"
                  : "bg-blue-50 border-blue-100"
              }`}
            >
              <span className="text-base flex-shrink-0">
                {alert.severity === "high" ? "🔴" : alert.severity === "medium" ? "🟡" : "🔵"}
              </span>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-semibold text-gray-900">{alert.product}</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      alert.severity === "high" ? "badge-high" : alert.severity === "medium" ? "badge-medium" : "badge-low"
                    }`}
                  >
                    {alert.type}
                  </span>
                </div>
                <div className="text-xs text-gray-600">{alert.message}</div>
              </div>
              <span className="text-xs text-gray-400 flex-shrink-0">{alert.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
