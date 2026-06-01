"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import DynamicIcon from "./dynamic";

const items = [
  { label: "Dashboard", icon: "LayoutDashboard" },
  { label: "Courses", icon: "BookOpen" },
  { label: "Achievements", icon: "Trophy" },
  { label: "Analytics", icon: "BarChart2" },
  { label: "Settings", icon: "Settings" },
];

export default function Sidebar() {
  const [activeItem, setActiveItem] = useState("Dashboard");

  return (
    <aside className="fixed inset-x-0 bottom-0 z-20 flex shrink-0 border-t border-white/[0.08] bg-[#0a101d]/95 backdrop-blur-xl md:sticky md:top-0 md:h-screen md:w-[248px] md:flex-col md:border-r md:border-t-0 lg:w-[272px]">
      <header className="hidden h-[88px] items-center gap-3 border-b border-white/[0.08] px-5 md:flex lg:px-6">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cyan-300/15 bg-cyan-400/10 text-cyan-300 shadow-[0_0_25px_rgba(0,229,255,0.08)]">
          <DynamicIcon name="Atom" size={22} />
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-300">LearnOS</p>
          <p className="mt-1 text-sm font-semibold tracking-tight text-white">Student Dashboard</p>
        </div>
      </header>

      <nav className="flex-1 px-2 py-2 md:px-4 md:pt-9 lg:px-5">
        <p className="hidden px-3 pb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600 md:block">
          Workspace
        </p>
        <ul className="flex justify-around gap-1 md:flex-col md:gap-2">
          {items.map((item) => {
            const isActive = activeItem === item.label;

            return (
              <li key={item.label}>
                <button
                  type="button"
                  onClick={() => setActiveItem(item.label)}
                  className={`group relative flex w-full flex-col items-center gap-1 rounded-xl px-3 py-2.5 text-left transition duration-200 md:flex-row md:gap-3.5 md:px-4 md:py-3.5 ${
                    isActive
                      ? "text-cyan-100"
                      : "text-slate-500 hover:bg-white/[0.045] hover:text-slate-200"
                  }`}
                >
                  {isActive && (
                    <>
                      <motion.span layoutId="sidebar-active" className="absolute inset-0 rounded-xl border border-cyan-300/[0.08] bg-cyan-300/[0.07]" />
                      <motion.span layoutId="sidebar-line" className="absolute left-0 top-1/2 hidden h-6 w-0.5 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_12px_#00e5ff] md:block" />
                    </>
                  )}
                  <DynamicIcon name={item.icon} size={20} strokeWidth={1.9} className="relative shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                  <span className="relative text-[10px] font-medium md:flex-1 md:text-sm">{item.label}</span>
                  {isActive && <span className="relative hidden h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#00e5ff] md:block" />}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <footer className="hidden border-t border-white/[0.08] p-4 md:block lg:p-5">
        <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3.5 transition hover:border-cyan-300/[0.12] hover:bg-white/[0.04]">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-blue-500/30 to-cyan-400/15 text-xs font-semibold text-cyan-100">
            ST
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-100">Student</p>
            <p className="mt-1 truncate text-[11px] text-slate-600">Learning account</p>
          </div>
        </div>
      </footer>
    </aside>
  );
}
