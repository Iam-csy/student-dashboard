"use client";

import { motion } from "framer-motion";
import ActivityTile from "./ActivityTile";
import CourseCard from "./CourseCard";
import DynamicIcon from "./dynamic";

const stats = [
  {
    value: "4,280",
    label: "XP earned",
    subtext: "+8.4% this week",
    icon: "Sparkles",
    color: "text-violet-300",
    iconBackground: "bg-violet-400/10",
    points: "0,26 18,20 36,22 54,11 72,14 90,4",
  },
  {
    value: "186",
    label: "Hours logged",
    subtext: "+14 hrs this week",
    icon: "Clock3",
    color: "text-cyan-300",
    iconBackground: "bg-cyan-400/10",
    points: "0,24 18,26 36,17 54,20 72,9 90,5",
  },
  {
    value: "#42",
    label: "Cohort rank",
    subtext: "Top 5% of cohort",
    icon: "Trophy",
    color: "text-amber-300",
    iconBackground: "bg-amber-400/10",
    points: "0,23 18,20 36,12 54,15 72,8 90,5",
  },
  {
    value: "7/9",
    label: "Goals met",
    subtext: "2 goals remaining",
    icon: "Target",
    color: "text-emerald-300",
    iconBackground: "bg-emerald-400/10",
    points: "0,26 18,18 36,20 54,12 72,13 90,4",
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const tile = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0 },
};

function ProgressRing() {
  return (
    <div className="relative grid h-32 w-32 shrink-0 place-items-center">
      <svg className="-rotate-90" width="128" height="128" viewBox="0 0 128 128">
        <circle cx="64" cy="64" r="52" fill="none" stroke="rgba(148,163,184,0.12)" strokeWidth="9" />
        <motion.circle
          cx="64"
          cy="64"
          r="52"
          fill="none"
          stroke="url(#levelGradient)"
          strokeLinecap="round"
          strokeWidth="9"
          strokeDasharray="327"
          initial={{ strokeDashoffset: 327 }}
          animate={{ strokeDashoffset: 88 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        />
        <defs>
          <linearGradient id="levelGradient">
            <stop stopColor="#00e5ff" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute text-center">
        <p className="text-2xl font-semibold text-white">73%</p>
        <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">Level 12</p>
      </div>
    </div>
  );
}

function StatCard({ stat }) {
  return (
    <motion.article
      variants={tile}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-[20px] border border-white/[0.08] bg-slate-900/60 p-6 shadow-[0_14px_40px_rgba(0,0,0,0.14)] backdrop-blur-xl transition-colors hover:border-cyan-400/25 hover:bg-slate-900/80"
    >
      <div className="flex items-start justify-between">
        <div className={`grid h-9 w-9 place-items-center rounded-xl ${stat.iconBackground} ${stat.color}`}>
          <DynamicIcon name={stat.icon} size={17} />
        </div>
        <svg className={`mt-1 h-8 w-[90px] opacity-80 ${stat.color}`} viewBox="0 0 90 30" fill="none">
          <polyline points={stat.points} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">{stat.label}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">{stat.value}</h2>
      <p className={`mt-3 text-xs ${stat.color}`}>{stat.subtext}</p>
    </motion.article>
  );
}

export default function DashboardContent({ courses, hasError }) {
  return (
    <main className="relative min-w-0 flex-1 overflow-hidden px-5 pb-24 pt-6 sm:px-7 sm:pt-7 md:px-8 md:pb-14 md:pt-8 xl:px-10 xl:pb-16 xl:pt-9">
      <div className="pointer-events-none absolute -right-40 -top-48 h-[420px] w-[420px] rounded-full bg-blue-500/[0.07] blur-3xl" />
      <div className="pointer-events-none absolute bottom-16 left-1/4 h-80 w-80 rounded-full bg-violet-500/[0.05] blur-3xl" />

      <motion.section
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative mx-auto mt-4 grid max-w-[1480px] grid-cols-1 gap-6 pb-4 sm:mt-5 md:mt-6 md:grid-cols-12 md:gap-7 md:pb-6 xl:mt-8 xl:gap-8"
        aria-label="Student dashboard"
      >
        <motion.article
          variants={tile}
          className="relative mb-2 overflow-hidden rounded-[24px] border border-cyan-300/[0.14] bg-gradient-to-br from-slate-900/95 via-blue-950/75 to-violet-950/50 p-7 shadow-[0_22px_70px_rgba(15,23,42,0.38)] backdrop-blur-xl sm:p-8 md:col-span-12 md:mb-3 xl:mb-4 xl:p-10"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-cyan-400/[0.12] blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-violet-500/[0.12] blur-3xl" />
          <div className="relative flex flex-col justify-between gap-10 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-full border border-cyan-300/20 bg-cyan-400/10 text-sm font-semibold text-cyan-200">ST</div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">Learning workspace</p>
                  <p className="mt-1 text-xs text-slate-400">Sunday, May 31</p>
                </div>
              </div>
              <h1 className="mt-7 max-w-xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Welcome back,{" "}
                <span className="text-emerald-300 drop-shadow-[0_0_18px_rgba(52,211,153,0.35)]">
                  Student
                </span>
              </h1>
              <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300/80">
                You are making steady progress. Complete one more lesson today to stay ahead of your weekly goal.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <span className="flex items-center gap-2 rounded-full border border-orange-300/15 bg-orange-300/10 px-3 py-2 text-xs font-medium text-orange-200">
                  <DynamicIcon name="Zap" size={15} /> 7 day streak
                </span>
                <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-300">
                  <DynamicIcon name="Award" size={15} /> Explorer level
                </span>
              </div>
            </div>
            <div className="flex items-center gap-6 rounded-2xl border border-white/[0.08] bg-black/10 p-5 backdrop-blur-lg">
              <ProgressRing />
              <div className="hidden pr-3 sm:block">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Daily goal</p>
                <p className="mt-2 text-xl font-semibold text-white">42 <span className="text-sm text-slate-500">/ 60 min</span></p>
                <div className="mt-3 h-1.5 w-28 overflow-hidden rounded-full bg-white/10">
                  <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 0.7 }} className="h-full origin-left rounded-full bg-cyan-300" />
                </div>
              </div>
            </div>
          </div>
        </motion.article>

        {stats.map((stat) => (
          <div key={stat.label} className="md:col-span-6 xl:col-span-3">
            <StatCard stat={stat} />
          </div>
        ))}

        <motion.div variants={tile} className="md:col-span-12">
          <ActivityTile />
        </motion.div>

        <motion.div variants={tile} className="flex items-end justify-between gap-4 px-1 pt-6 md:col-span-12">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">Continue learning</p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-white">Your courses</h2>
          </div>
          <p className="hidden text-sm text-slate-500 sm:block">{courses.length} active {courses.length === 1 ? "course" : "courses"}</p>
        </motion.div>

        {hasError && (
          <motion.p variants={tile} className="rounded-[20px] border border-amber-400/20 bg-amber-400/10 p-5 text-sm text-amber-200 md:col-span-12">
            Courses could not be loaded. Check the Supabase connection and try again.
          </motion.p>
        )}
        {!hasError && courses.length === 0 && (
          <motion.p variants={tile} className="rounded-[20px] border border-white/[0.08] bg-slate-900/60 p-5 text-sm text-slate-400 md:col-span-12">
            No active courses yet. Add rows to the Supabase courses table to see them here.
          </motion.p>
        )}
        {courses.map((course) => <CourseCard key={course.id} course={course} />)}
      </motion.section>
    </main>
  );
}
