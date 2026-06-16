/**
 * RoiPredictor — 选品ROI预测
 * 选品评分卡 + 销量预测图 + 广告投放模拟
 */

import { useState } from "react";
import {
  ComposedChart, Area, Line, BarChart, Bar, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Legend,
} from "recharts";
import { roiPredictions, salesForecastData, adSimulationData } from "@/lib/mockData";
import { toast } from "sonner";

function ScoreRing({ score, color, size = 64 }: { score: number; color: string; size?: number }) {
  const r = (size / 2) - 6;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (score / 100) * circumference;
  return (
    <svg width={size} height={size} className="flex-shrink-0">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#F3F4F6" strokeWidth="5" />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="5"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: "stroke-dashoffset 0.6s cubic-bezier(0.23,1,0.32,1)" }}
      />
      <text x={size / 2} y={size / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill={color}>
        {score}
      </text>
    </svg>
  );
}

export default function RoiPredictor() {
  const [selected, setSelected] = useState(roiPredictions[0]);
  const [adBudget, setAdBudget] = useState(1000);

  const adResult = adSimulationData.reduce((prev, curr) =>
    Math.abs(curr.budget - adBudget) < Math.abs(prev.budget - adBudget) ? curr : prev
  );

  return (
    <div className="p-6 space-y-5">
      {/* Product list */}
      <div className="chart-container">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-gray-900 text-sm" style={{ fontFamily: "Syne, sans-serif" }}>
              候选新品评分卡
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">综合趋势、竞争、利润、预测四维度评分</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-purple-600 bg-purple-50 px-2 py-1 rounded-lg border border-purple-100">
            <span>🤖</span>
            <span>ML模型 · 预测准确率 94.2%</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                {["商品名称", "综合评分", "趋势", "竞争度", "利润", "预测", "月销量预测", "月GMV预测", "ROAS", "置信度", "建议", "操作"].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-400 pb-2 pr-3 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {roiPredictions.map((p) => (
                <tr
                  key={p.id}
                  onClick={() => setSelected(p)}
                  className={`border-b border-gray-50 cursor-pointer transition-colors ${
                    selected.id === p.id ? "bg-purple-50/50" : "hover:bg-gray-50"
                  }`}
                >
                  <td className="py-3 pr-3">
                    <div className="font-medium text-gray-900 text-sm">{p.product}</div>
                    <div className="text-xs text-gray-400">{p.category} · ${p.price}</div>
                  </td>
                  <td className="py-3 pr-3">
                    <div className="flex items-center gap-2">
                      <ScoreRing score={p.overallScore} color={p.overallScore >= 85 ? "#22C55E" : p.overallScore >= 70 ? "#FF9500" : "#EF4444"} size={44} />
                    </div>
                  </td>
                  {[p.trendScore, p.competitionScore, p.profitScore, p.predictionScore].map((score, i) => (
                    <td key={i} className="py-3 pr-3">
                      <div className="flex items-center gap-1.5">
                        <div className="w-10 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${score}%`,
                              background: score >= 85 ? "#22C55E" : score >= 70 ? "#FF9500" : "#EF4444",
                            }}
                          />
                        </div>
                        <span className="text-xs font-medium text-gray-700">{score}</span>
                      </div>
                    </td>
                  ))}
                  <td className="py-3 pr-3 text-sm font-semibold text-gray-900">
                    {p.predictedMonthlySales.toLocaleString()}件
                  </td>
                  <td className="py-3 pr-3 text-sm font-semibold text-gray-900">
                    ${(p.predictedMonthlyGmv / 1000).toFixed(0)}K
                  </td>
                  <td className="py-3 pr-3">
                    <span className="text-sm font-bold text-[#FE2C55]">{p.predictedRoas}x</span>
                  </td>
                  <td className="py-3 pr-3">
                    <div className="flex items-center gap-1">
                      <div className="w-8 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                        <div className="h-full rounded-full bg-blue-400" style={{ width: `${p.confidence}%` }} />
                      </div>
                      <span className="text-xs text-gray-600">{p.confidence}%</span>
                    </div>
                  </td>
                  <td className="py-3 pr-3">
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-semibold"
                      style={{ background: `${p.recColor}15`, color: p.recColor, border: `1px solid ${p.recColor}30` }}
                    >
                      {p.recommendation}
                    </span>
                  </td>
                  <td className="py-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toast.success(`已将"${p.product}"加入选品库`, { duration: 2000 });
                      }}
                      className="px-2 py-1 rounded-lg text-xs font-medium bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
                    >
                      加入选品库
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Selected product detail */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Sales forecast */}
        <div className="chart-container">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-gray-900 text-sm" style={{ fontFamily: "Syne, sans-serif" }}>
                {selected.product} — 销量预测
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">8周销量预测（含置信区间）</p>
            </div>
            <div
              className="text-xs px-2 py-1 rounded-lg font-semibold"
              style={{ background: `${selected.recColor}15`, color: selected.recColor, border: `1px solid ${selected.recColor}30` }}
            >
              {selected.recommendation}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <ComposedChart data={salesForecastData} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="week" tick={{ fontSize: 10, fill: "#9CA3AF" }} />
              <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} />
              <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #E5E7EB", fontSize: "11px" }} formatter={(v: any) => [v ? `${v}件` : "—", ""]} />
              <Legend iconType="circle" iconSize={6} wrapperStyle={{ fontSize: "11px" }} />
              <Area type="monotone" dataKey="upper" name="预测上限" stroke="none" fill="#A855F720" />
              <Area type="monotone" dataKey="lower" name="预测下限" stroke="none" fill="#fff" />
              <Line type="monotone" dataKey="predicted" name="预测销量" stroke="#A855F7" strokeWidth={2.5} strokeDasharray="6 3" dot={{ fill: "#A855F7", r: 3 }} />
              <Line type="monotone" dataKey="actual" name="实际销量" stroke="#FE2C55" strokeWidth={2.5} dot={{ fill: "#FE2C55", r: 4 }} connectNulls={false} />
            </ComposedChart>
          </ResponsiveContainer>

          {/* Score breakdown */}
          <div className="mt-4 grid grid-cols-4 gap-2">
            {[
              { label: "趋势", score: selected.trendScore, color: "#FE2C55" },
              { label: "竞争度", score: selected.competitionScore, color: "#25F4EE" },
              { label: "利润", score: selected.profitScore, color: "#FF9500" },
              { label: "预测", score: selected.predictionScore, color: "#A855F7" },
            ].map((dim) => (
              <div key={dim.label} className="text-center bg-gray-50 rounded-xl p-2 border border-gray-100">
                <ScoreRing score={dim.score} color={dim.color} size={48} />
                <div className="text-xs text-gray-500 mt-1">{dim.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Ad simulation */}
        <div className="chart-container">
          <h3 className="font-bold text-gray-900 text-sm mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
            广告投放模拟
          </h3>

          {/* Budget slider */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-500">月广告预算</span>
              <span className="text-sm font-bold text-gray-900">${adBudget.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min={500}
              max={10000}
              step={500}
              value={adBudget}
              onChange={(e) => setAdBudget(Number(e.target.value))}
              className="w-full h-2 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #FE2C55 0%, #FE2C55 ${((adBudget - 500) / 9500) * 100}%, #E5E7EB ${((adBudget - 500) / 9500) * 100}%, #E5E7EB 100%)`,
              }}
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>$500</span>
              <span>$10,000</span>
            </div>
          </div>

          {/* Result cards */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            {[
              { label: "预计曝光量", value: `${(adResult.impressions / 1000).toFixed(0)}K`, color: "#FE2C55" },
              { label: "预计点击量", value: `${(adResult.clicks / 1000).toFixed(1)}K`, color: "#25F4EE" },
              { label: "预计订单量", value: `${adResult.orders}单`, color: "#FF9500" },
              { label: "预计ROAS", value: `${adResult.roas}x`, color: "#A855F7" },
            ].map((m) => (
              <div key={m.label} className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                <div className="text-xs text-gray-500 mb-1">{m.label}</div>
                <div className="text-lg font-extrabold" style={{ color: m.color, fontFamily: "Syne, sans-serif" }}>
                  {m.value}
                </div>
              </div>
            ))}
          </div>

          {/* GMV chart */}
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={adSimulationData} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="budget" tick={{ fontSize: 10, fill: "#9CA3AF" }} tickFormatter={(v) => `$${v / 1000}K`} />
              <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} tickFormatter={(v) => `$${v / 1000}K`} />
              <Tooltip
                contentStyle={{ borderRadius: "10px", border: "1px solid #E5E7EB", fontSize: "11px" }}
                formatter={(v: number) => [`$${v.toLocaleString()}`, "预计GMV"]}
                labelFormatter={(v) => `预算 $${v}`}
              />
              <Bar dataKey="gmv" name="预计GMV" radius={[4, 4, 0, 0]}>
                {adSimulationData.map((entry, i) => (
                  <Cell
                    key={i}
                    fill={entry.budget === adResult.budget ? "#FE2C55" : "#E5E7EB"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          <button
            onClick={() => toast.success(`已提交广告计划：预算 $${adBudget}，预计ROAS ${adResult.roas}x`, { duration: 3000 })}
            className="mt-4 w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-150 hover:opacity-90 active:scale-95"
            style={{ background: "linear-gradient(135deg, #FE2C55, #ff6b8a)" }}
          >
            提交广告投放计划
          </button>
        </div>
      </div>

      {/* ROI summary */}
      <div className="chart-container">
        <h3 className="font-bold text-gray-900 text-sm mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
          {selected.product} — ROI预测摘要
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "预测月销量", value: `${selected.predictedMonthlySales.toLocaleString()}件`, sub: `置信度 ${selected.confidence}%`, color: "#FE2C55" },
            { label: "预测月GMV", value: `$${(selected.predictedMonthlyGmv / 1000).toFixed(0)}K`, sub: "含广告加持", color: "#25F4EE" },
            { label: "预测ROAS", value: `${selected.predictedRoas}x`, sub: "广告投入回报", color: "#FF9500" },
            { label: "预测ROI", value: `${selected.predictedRoi}%`, sub: "综合投资回报率", color: "#A855F7" },
          ].map((m) => (
            <div key={m.label} className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <div className="text-xs text-gray-500 mb-2">{m.label}</div>
              <div className="text-2xl font-extrabold mb-1" style={{ color: m.color, fontFamily: "Syne, sans-serif" }}>
                {m.value}
              </div>
              <div className="text-xs text-gray-400">{m.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
