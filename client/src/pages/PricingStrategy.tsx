/**
 * PricingStrategy — 智能定价策略
 * 成本核算 + 价格模拟曲线 + 动态调价历史 + A/B测试
 */

import { useState } from "react";
import {
  LineChart, Line, BarChart, Bar, ComposedChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Legend, ReferenceLine, Cell,
} from "recharts";
import { costBreakdown, pricingSimulation, abTestData, dynamicPricingHistory } from "@/lib/mockData";
import { toast } from "sonner";

export default function PricingStrategy() {
  const [autoPrice, setAutoPrice] = useState(false);
  const [confirmedPrice, setConfirmedPrice] = useState<number | null>(null);

  const handleConfirmPrice = (price: number) => {
    setConfirmedPrice(price);
    toast.success(`已确认调价至 $${price}，预计利润提升 +9.7%`, { duration: 3000 });
  };

  const costItems = [
    { label: "采购成本", value: costBreakdown.purchaseCost, color: "#94A3B8" },
    { label: "平台佣金(7%)", value: costBreakdown.platformFee, color: "#60A5FA" },
    { label: "物流成本", value: costBreakdown.shippingCost, color: "#34D399" },
    { label: "退货成本", value: costBreakdown.returnCost, color: "#FBBF24" },
    { label: "广告成本", value: costBreakdown.adCost, color: "#F87171" },
    { label: "达人佣金", value: costBreakdown.creatorCommission, color: "#A78BFA" },
  ];

  return (
    <div className="p-6 space-y-5">
      {/* Product header */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="text-xs text-gray-400 mb-1">当前分析商品</div>
            <h3 className="text-xl font-extrabold text-gray-900" style={{ fontFamily: "Syne, sans-serif" }}>
              {costBreakdown.product}
            </h3>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="text-xs text-gray-400 mb-1">当前售价</div>
              <div className="text-2xl font-extrabold text-gray-900" style={{ fontFamily: "Syne, sans-serif" }}>
                ${costBreakdown.currentPrice}
              </div>
            </div>
            <div className="text-gray-300">→</div>
            <div className="text-center">
              <div className="text-xs text-[#FE2C55] font-medium mb-1">AI建议价格</div>
              <div className="text-2xl font-extrabold text-[#FE2C55]" style={{ fontFamily: "Syne, sans-serif" }}>
                ${costBreakdown.suggestedPrice}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => handleConfirmPrice(costBreakdown.suggestedPrice)}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all duration-150 hover:opacity-90 active:scale-95"
                style={{ background: "linear-gradient(135deg, #FE2C55, #ff6b8a)" }}
              >
                确认调价
              </button>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span>自动调价</span>
                <button
                  onClick={() => {
                    setAutoPrice(!autoPrice);
                    toast(autoPrice ? "已关闭自动调价" : "已开启自动调价模式", { duration: 2000 });
                  }}
                  className={`w-9 h-5 rounded-full transition-all duration-200 relative ${autoPrice ? "bg-green-500" : "bg-gray-200"}`}
                >
                  <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-200 ${autoPrice ? "left-4" : "left-0.5"}`} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {confirmedPrice && (
          <div className="mt-4 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-50 border border-green-100 text-sm text-green-700">
            <span>✓</span>
            <span>价格已更新为 <strong>${confirmedPrice}</strong>，预计日利润提升 +$113</span>
          </div>
        )}
      </div>

      {/* Cost breakdown + pricing simulation */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Cost breakdown */}
        <div className="chart-container">
          <h3 className="font-bold text-gray-900 text-sm mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
            全成本核算明细
          </h3>
          <div className="space-y-2 mb-4">
            {costItems.map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: item.color }} />
                <span className="text-xs text-gray-600 flex-1">{item.label}</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${(item.value / costBreakdown.currentPrice) * 100 * 2}%`, background: item.color }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-gray-700 w-10 text-right">${item.value}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-100 pt-3 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">总成本</span>
              <span className="font-bold text-gray-900">${costBreakdown.totalCost}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">当前售价</span>
              <span className="font-bold text-gray-900">${costBreakdown.currentPrice}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">当前利润率</span>
              <span className="font-bold text-green-600">{costBreakdown.currentMargin}%</span>
            </div>
            <div className="flex justify-between text-sm bg-red-50 px-3 py-2 rounded-lg border border-red-100">
              <span className="text-[#FE2C55] font-medium">建议售价</span>
              <span className="font-bold text-[#FE2C55]">${costBreakdown.suggestedPrice} ({costBreakdown.suggestedMargin}%)</span>
            </div>
          </div>
        </div>

        {/* Price simulation */}
        <div className="chart-container">
          <h3 className="font-bold text-gray-900 text-sm mb-1" style={{ fontFamily: "Syne, sans-serif" }}>
            价格-利润模拟曲线
          </h3>
          <p className="text-xs text-gray-400 mb-4">不同价格点下的日利润预测</p>
          <ResponsiveContainer width="100%" height={260}>
            <ComposedChart data={pricingSimulation} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="price" tick={{ fontSize: 10, fill: "#9CA3AF" }} tickFormatter={(v) => `$${v}`} />
              <YAxis yAxisId="left" tick={{ fontSize: 10, fill: "#9CA3AF" }} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10, fill: "#9CA3AF" }} tickFormatter={(v) => `${v}%`} />
              <Tooltip
                contentStyle={{ borderRadius: "10px", border: "1px solid #E5E7EB", fontSize: "11px" }}
                formatter={(v: number, name: string) => [
                  name === "margin" ? `${v}%` : name === "dailyProfit" ? `$${v}` : `${v}件`,
                  name === "margin" ? "利润率" : name === "dailyProfit" ? "日利润" : "日销量",
                ]}
              />
              <Legend iconType="circle" iconSize={6} wrapperStyle={{ fontSize: "11px" }} />
              <ReferenceLine yAxisId="left" x={42.9} stroke="#FE2C55" strokeDasharray="4 2" label={{ value: "最优价", position: "top", fontSize: 10, fill: "#FE2C55" }} />
              <Area yAxisId="left" type="monotone" dataKey="dailyProfit" name="日利润" stroke="#FE2C55" fill="#FE2C55" fillOpacity={0.1} strokeWidth={2.5} />
              <Line yAxisId="right" type="monotone" dataKey="margin" name="利润率" stroke="#25F4EE" strokeWidth={2} dot={false} />
              <Line yAxisId="left" type="monotone" dataKey="dailySales" name="日销量" stroke="#FF9500" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Dynamic pricing history */}
      <div className="chart-container">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-gray-900 text-sm" style={{ fontFamily: "Syne, sans-serif" }}>
              今日动态调价记录
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">AI每4小时自动评估最优价格</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-green-600 bg-green-50 px-2 py-1 rounded-lg border border-green-100">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 pulse-live" />
            运行中
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <ComposedChart data={dynamicPricingHistory} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="time" tick={{ fontSize: 10, fill: "#9CA3AF" }} />
            <YAxis yAxisId="price" domain={[35, 50]} tick={{ fontSize: 10, fill: "#9CA3AF" }} tickFormatter={(v) => `$${v}`} />
            <YAxis yAxisId="sales" orientation="right" tick={{ fontSize: 10, fill: "#9CA3AF" }} />
            <Tooltip
              contentStyle={{ borderRadius: "10px", border: "1px solid #E5E7EB", fontSize: "11px" }}
              formatter={(v: number, name: string) => [name === "price" ? `$${v}` : `${v}件`, name === "price" ? "价格" : "销量"]}
            />
            <Legend iconType="circle" iconSize={6} wrapperStyle={{ fontSize: "11px" }} />
            <Line yAxisId="price" type="stepAfter" dataKey="price" name="价格" stroke="#FE2C55" strokeWidth={2.5} dot={(props: any) => {
              const { cx, cy, payload } = props;
              if (!payload.event) return <g key={`dot-${cx}-${cy}`} />;
              return <circle key={`dot-${cx}-${cy}`} cx={cx} cy={cy} r={5} fill="#FE2C55" stroke="white" strokeWidth={2} />;
            }} />
            <Bar yAxisId="sales" dataKey="sales" name="销量" fill="#25F4EE" fillOpacity={0.4} radius={[2, 2, 0, 0]} />
          </ComposedChart>
        </ResponsiveContainer>
        <div className="mt-3 flex flex-wrap gap-2">
          {dynamicPricingHistory.filter((d) => d.event).map((d) => (
            <div key={d.time} className="flex items-center gap-1.5 text-xs bg-red-50 border border-red-100 text-red-700 px-2 py-1 rounded-lg">
              <span className="font-mono">{d.time}</span>
              <span>{d.event}</span>
              <span className="font-bold">${d.price}</span>
            </div>
          ))}
        </div>
      </div>

      {/* A/B Test */}
      <div className="chart-container">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-gray-900 text-sm" style={{ fontFamily: "Syne, sans-serif" }}>
              价格A/B测试
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">当前运行中 · 流量分配 40% / 40% / 20%</p>
          </div>
          <button
            onClick={() => toast.success("已停止方案C，全量切换至方案B（$42.9）", { duration: 3000 })}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white"
            style={{ background: "linear-gradient(135deg, #FE2C55, #ff6b8a)" }}
          >
            应用最优方案
          </button>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {abTestData.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-xl p-4 border ${
                plan.name.includes("B") ? "border-[#FE2C55] bg-red-50/50" : "border-gray-100 bg-gray-50"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold text-gray-900">{plan.name}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    plan.status === "running" ? "bg-green-50 text-green-600 border border-green-100" : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {plan.status === "running" ? "运行中" : "已暂停"}
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">转化率</span>
                  <span className="font-semibold text-gray-900">{plan.convRate}%</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">日GMV</span>
                  <span className="font-semibold text-gray-900">${plan.gmv.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">日利润</span>
                  <span className={`font-bold ${plan.name.includes("B") ? "text-[#FE2C55]" : "text-gray-700"}`}>
                    ${plan.profit.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">日订单</span>
                  <span className="font-semibold text-gray-900">{plan.orders}单</span>
                </div>
              </div>
              {plan.name.includes("B") && (
                <div className="mt-3 text-xs text-center font-semibold text-[#FE2C55] bg-red-50 border border-red-100 rounded-lg py-1">
                  🏆 当前最优方案
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
