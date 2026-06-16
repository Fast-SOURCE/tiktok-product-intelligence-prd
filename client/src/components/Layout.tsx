/**
 * Layout — 全局布局
 * 深色侧边栏 + 浅色主内容区
 * 设计语言：专业数据仪表板，TikTok双色调点缀
 */

import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";

const navItems = [
  { path: "/", icon: "⊞", label: "概览总览", sub: "Dashboard" },
  { path: "/trends", icon: "📡", label: "全网趋势监控", sub: "Trend Monitor" },
  { path: "/competitors", icon: "🔍", label: "竞品数据追踪", sub: "Competitor Tracker" },
  { path: "/pricing", icon: "💰", label: "智能定价策略", sub: "Smart Pricing" },
  { path: "/roi", icon: "📈", label: "选品ROI预测", sub: "ROI Predictor" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const activeNav = navItems.find((n) => n.path === location) || navItems[0];

  return (
    <div className="flex h-screen overflow-hidden bg-[oklch(0.975_0.003_240)]">
      {/* ── Sidebar ─────────────────────────────────────────────────────── */}
      <aside
        className="flex flex-col flex-shrink-0 transition-all duration-300"
        style={{
          width: sidebarOpen ? "240px" : "68px",
          background: "linear-gradient(180deg, #0a0a0f 0%, #0f0f1a 100%)",
          borderRight: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-white text-sm"
            style={{ background: "linear-gradient(135deg, #FE2C55 0%, #25F4EE 100%)" }}
          >
            TT
          </div>
          {sidebarOpen && (
            <div className="overflow-hidden">
              <div className="text-white font-bold text-sm leading-tight" style={{ fontFamily: "Syne, sans-serif" }}>
                智能选品
              </div>
              <div className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                Market Intelligence
              </div>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="ml-auto text-white/40 hover:text-white/80 transition-colors flex-shrink-0"
            style={{ fontSize: "16px" }}
          >
            {sidebarOpen ? "◀" : "▶"}
          </button>
        </div>

        {/* Live indicator */}
        {sidebarOpen && (
          <div className="mx-3 mt-3 mb-1 px-3 py-2 rounded-lg flex items-center gap-2" style={{ background: "rgba(254,44,85,0.1)", border: "1px solid rgba(254,44,85,0.2)" }}>
            <div className="w-2 h-2 rounded-full bg-[#FE2C55] pulse-live flex-shrink-0" />
            <span className="text-xs font-medium" style={{ color: "#FE2C55" }}>实时数据监控中</span>
          </div>
        )}

        {/* Nav items */}
        <nav className="flex-1 px-2 py-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location === item.path;
            return (
              <Link key={item.path} href={item.path}>
                <div
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-150 ${
                    isActive
                      ? "text-white"
                      : "hover:bg-white/5"
                  }`}
                  style={
                    isActive
                      ? {
                          background: "linear-gradient(135deg, rgba(254,44,85,0.2), rgba(37,244,238,0.08))",
                          border: "1px solid rgba(254,44,85,0.25)",
                        }
                      : {}
                  }
                  title={!sidebarOpen ? item.label : undefined}
                >
                  <span className="text-lg flex-shrink-0">{item.icon}</span>
                  {sidebarOpen && (
                    <div className="overflow-hidden">
                      <div
                        className="text-sm font-medium leading-tight"
                        style={{ color: isActive ? "#fff" : "rgba(255,255,255,0.65)" }}
                      >
                        {item.label}
                      </div>
                      <div className="text-xs" style={{ color: isActive ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.3)" }}>
                        {item.sub}
                      </div>
                    </div>
                  )}
                  {isActive && sidebarOpen && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#FE2C55] flex-shrink-0" />
                  )}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Bottom info */}
        {sidebarOpen && (
          <div className="px-4 py-4 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <div className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
              <div className="font-medium mb-1" style={{ color: "rgba(255,255,255,0.5)" }}>演示版本 MVP v1.0</div>
              <div>美妆品类 · 美国市场</div>
              <div className="mt-1 font-mono">
                {currentTime.toLocaleTimeString("zh-CN", { hour12: false })}
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* ── Main Content ────────────────────────────────────────────────── */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Top bar */}
        <header
          className="flex items-center justify-between px-6 py-3 flex-shrink-0 bg-white border-b border-gray-100"
          style={{ boxShadow: "0 1px 0 rgba(0,0,0,0.04)" }}
        >
          <div>
            <h1 className="font-bold text-gray-900 text-base" style={{ fontFamily: "Syne, sans-serif" }}>
              {activeNav.label}
            </h1>
            <div className="text-xs text-gray-400">{activeNav.sub} · 美国市场 · 美妆品类</div>
          </div>

          <div className="flex items-center gap-3">
            {/* Data freshness */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-50 border border-green-100">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 pulse-live" />
              <span className="text-xs font-medium text-green-700">数据已同步</span>
            </div>

            {/* Date */}
            <div className="text-xs text-gray-500 font-mono">
              {currentTime.toLocaleDateString("zh-CN", { month: "long", day: "numeric" })}
            </div>

            {/* Demo badge */}
            <div className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white" style={{ background: "linear-gradient(135deg, #FE2C55, #ff6b8a)" }}>
              DEMO
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <div className="slide-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
