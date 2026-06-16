/**
 * CompetitorTracker — 竞品数据追踪
 * 竞品概览卡 + GMV趋势对比 + 达人矩阵 + 评价挖掘 + 价格变动日志
 */

import { useState } from "react";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import {
  competitors, competitorGmvTrend, creatorMatrix, reviewInsights, priceChangeLogs,
} from "@/lib/mockData";

export default function CompetitorTracker() {
  const [selectedComp, setSelectedComp] = useState(competitors[0]);
  const [activeTab, setActiveTab] = useState<"gmv" | "creators" | "reviews">("gmv");

  return (
    <div className="p-6 space-y-5">
      {/* Competitor cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {competitors.map((comp) => (
          <div
            key={comp.id}
            onClick={() => setSelectedComp(comp)}
            className={`bg-white rounded-2xl border p-4 cursor-pointer transition-all duration-200 ${
              selectedComp.id === comp.id
                ? "shadow-md -translate-y-0.5"
                : "border-gray-100 hover:shadow-sm hover:-translate-y-0.5"
            }`}
            style={selectedComp.id === comp.id ? { borderColor: comp.color, boxShadow: `0 4px 20px ${comp.color}20` } : {}}
          >
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                style={{ background: comp.color }}
              >
                {comp.avatar}
              </div>
              <div className="overflow-hidden">
                <div className="font-semibold text-gray-900 text-sm truncate">{comp.name}</div>
                <div className="text-xs text-gray-400">{(comp.followers / 1000000).toFixed(1)}M 粉丝</div>
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">月GMV</span>
                <span className="font-semibold text-gray-900">${(comp.monthlyGmv / 1000000).toFixed(1)}M</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">SKU数</span>
                <span className="font-semibold text-gray-900">{comp.skuCount}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">均价</span>
                <span className="font-semibold text-gray-900">${comp.avgPrice}</span>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-gray-400">近30天</span>
              <span
                className={`text-xs font-bold ${comp.changeType === "up" ? "text-green-600" : "text-red-500"}`}
              >
                {comp.recentChange}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Selected competitor detail */}
      <div className="chart-container">
        <div className="flex items-center gap-4 mb-5">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold flex-shrink-0"
            style={{ background: selectedComp.color }}
          >
            {selectedComp.avatar}
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-lg" style={{ fontFamily: "Syne, sans-serif" }}>
              {selectedComp.name}
            </h3>
            <div className="text-sm text-gray-500">主打产品：{selectedComp.topProduct}</div>
          </div>
          <div className="ml-auto flex gap-2">
            {["gmv", "creators", "reviews"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-150 ${
                  activeTab === tab ? "text-white shadow-sm" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
                style={activeTab === tab ? { background: selectedComp.color } : {}}
              >
                {tab === "gmv" ? "GMV趋势" : tab === "creators" ? "达人矩阵" : "评价挖掘"}
              </button>
            ))}
          </div>
        </div>

        {/* KPI strip */}
        <div className="grid grid-cols-4 gap-3 mb-5">
          {[
            { label: "月GMV", value: `$${(selectedComp.monthlyGmv / 1000000).toFixed(1)}M` },
            { label: "合作达人", value: `${selectedComp.creatorCount}人` },
            { label: "平均评分", value: `${selectedComp.rating}★` },
            { label: "退货率", value: `${selectedComp.returnRate}%` },
          ].map((m) => (
            <div key={m.label} className="bg-gray-50 rounded-xl p-3 border border-gray-100">
              <div className="text-xs text-gray-500 mb-1">{m.label}</div>
              <div className="text-xl font-extrabold text-gray-900" style={{ fontFamily: "Syne, sans-serif", color: selectedComp.color }}>
                {m.value}
              </div>
            </div>
          ))}
        </div>

        {/* Tab content */}
        {activeTab === "gmv" && (
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={competitorGmvTrend} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} tickFormatter={(v) => `$${v}K`} />
              <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #E5E7EB", fontSize: "12px" }} formatter={(v: number) => [`$${v}K`, ""]} />
              <Legend iconType="circle" iconSize={6} wrapperStyle={{ fontSize: "11px" }} />
              <Line type="monotone" dataKey="glowlab" name="GlowLab Beauty" stroke="#FE2C55" strokeWidth={selectedComp.id === 1 ? 3 : 1.5} dot={false} />
              <Line type="monotone" dataKey="skinfirst" name="SkinFirst US" stroke="#25F4EE" strokeWidth={selectedComp.id === 2 ? 3 : 1.5} dot={false} />
              <Line type="monotone" dataKey="naturalglow" name="NaturalGlow Co." stroke="#FF9500" strokeWidth={selectedComp.id === 3 ? 3 : 1.5} dot={false} />
              <Line type="monotone" dataKey="beautypro" name="BeautyPro Store" stroke="#A855F7" strokeWidth={selectedComp.id === 4 ? 3 : 1.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        )}

        {activeTab === "creators" && (
          <div className="grid lg:grid-cols-2 gap-4">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={creatorMatrix} layout="vertical" margin={{ left: 10, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 10, fill: "#9CA3AF" }} />
                <YAxis type="category" dataKey="tier" tick={{ fontSize: 10, fill: "#6B7280" }} width={120} />
                <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #E5E7EB", fontSize: "12px" }} />
                <Bar dataKey="count" name="达人数量" fill={selectedComp.color} radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="space-y-3">
              {creatorMatrix.map((tier) => (
                <div key={tier.tier} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <div>
                    <div className="text-xs font-semibold text-gray-700">{tier.tier}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{tier.count} 位达人</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold" style={{ color: selectedComp.color }}>ROI {tier.avgRoi}x</div>
                    <div className="text-xs text-gray-400">均GMV ${(tier.avgGmv / 1000).toFixed(1)}K</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="grid lg:grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-3">评价关键词分布</h4>
              <div className="space-y-2">
                {reviewInsights.map((r) => (
                  <div key={r.keyword} className="flex items-center gap-3">
                    <span
                      className={`w-2 h-2 rounded-full flex-shrink-0 ${r.sentiment === "positive" ? "bg-green-500" : "bg-red-400"}`}
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-gray-700">{r.keyword}</span>
                        <span className="text-xs text-gray-400">{r.count.toLocaleString()}条</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-gray-100 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${r.percentage * 2.5}%`,
                            background: r.sentiment === "positive" ? "#22C55E" : "#EF4444",
                          }}
                        />
                      </div>
                    </div>
                    <span className={`text-xs font-semibold ${r.sentiment === "positive" ? "text-green-600" : "text-red-500"}`}>
                      {r.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-3">情感分布</h4>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={[
                      { name: "正面评价", value: 90 },
                      { name: "负面评价", value: 10 },
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    <Cell fill="#22C55E" />
                    <Cell fill="#EF4444" />
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #E5E7EB", fontSize: "12px" }} />
                  <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "11px" }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-3 p-3 bg-blue-50 border border-blue-100 rounded-xl">
                <div className="text-xs font-semibold text-blue-700 mb-1">💡 差异化机会</div>
                <div className="text-xs text-blue-800">
                  竞品主要痛点：<strong>发货速度慢</strong>（6%负评）和<strong>容量偏小</strong>（4%负评）。
                  建议在产品页面重点突出"48小时发货"和"升级大容量"作为差异化卖点。
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Price change log */}
      <div className="chart-container">
        <h3 className="font-bold text-gray-900 text-sm mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
          竞品价格变动日志
        </h3>
        <div className="space-y-2">
          {priceChangeLogs.map((log, i) => (
            <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 border border-gray-100">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                style={{ background: competitors.find((c) => c.name === log.competitor)?.color || "#94A3B8" }}
              >
                {log.competitor.slice(0, 2)}
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900">{log.competitor}</div>
                <div className="text-xs text-gray-500">{log.product}</div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-400 line-through">${log.oldPrice}</span>
                  <span className="text-sm font-bold text-gray-900">→ ${log.newPrice}</span>
                </div>
                <span
                  className={`text-xs font-semibold ${log.change > 0 ? "text-red-500" : "text-green-600"}`}
                >
                  {log.change > 0 ? "↑" : "↓"} {Math.abs(log.change)}%
                </span>
              </div>
              <div className="text-xs text-gray-400 flex-shrink-0 w-24 text-right">{log.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
