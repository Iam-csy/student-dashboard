"use client";

import { motion } from "framer-motion";

const activity = [
  { day: "Mon", hours: 2.5 },
  { day: "Tue", hours: 4.2 },
  { day: "Wed", hours: 3.4 },
  { day: "Thu", hours: 5.8 },
  { day: "Fri", hours: 4.6 },
  { day: "Sat", hours: 7.2 },
  { day: "Sun", hours: 6.4 },
];

export default function ActivityTile() {
  return (
    <article className="h-full rounded-[20px] border border-white/[0.08] bg-slate-900/60 p-6 shadow-[0_14px_40px_rgba(0,0,0,0.14)] backdrop-blur-xl sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-white">Weekly activity</h2>
          <p className="mt-1 text-xs text-slate-500">Hours spent learning this week</p>
        </div>
        <div className="rounded-lg border border-emerald-300/15 bg-emerald-300/10 px-3 py-2 text-right">
          <p className="text-xs font-semibold text-emerald-300">+18%</p>
          <p className="mt-0.5 text-[10px] text-emerald-200/60">vs last week</p>
        </div>
      </div>

      <div className="mt-8 grid h-44 grid-cols-7 items-end gap-3 sm:gap-5" aria-label="Weekly learning activity chart">
        {activity.map((item, index) => (
          <div key={item.day} className="flex h-full flex-col items-center justify-end gap-3">
            <div className="flex h-full w-full items-end justify-center rounded-lg bg-white/[0.025] px-1.5 pt-3">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(item.hours / 8) * 100}%` }}
                transition={{ type: "spring", stiffness: 100, damping: 16, delay: index * 0.06 }}
                className="w-full rounded-md bg-gradient-to-t from-blue-600 to-cyan-300 shadow-[0_0_18px_rgba(0,229,255,0.12)]"
              />
            </div>
            <span className="text-[10px] font-medium text-slate-500">{item.day}</span>
          </div>
        ))}
      </div>
    </article>
  );
}
