"use client";

import { motion } from "framer-motion";
import DynamicIcon from "./dynamic";

const tile = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0 },
};

const courseStyles = [
  "from-blue-600/55 via-cyan-500/20 to-slate-950",
  "from-violet-600/55 via-blue-500/20 to-slate-950",
  "from-emerald-600/45 via-cyan-500/20 to-slate-950",
];

export default function CourseCard({ course }) {
  const progress = Math.min(100, Math.max(0, course.progress ?? 0));
  const style = courseStyles[String(course.id).length % courseStyles.length];
  const lessons = Math.max(6, Math.round(progress / 6) + 8);
  const completedLessons = Math.round((lessons * progress) / 100);

  return (
    <motion.article
      variants={tile}
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className="group relative overflow-hidden rounded-[20px] border border-white/[0.08] bg-slate-900/60 shadow-[0_14px_40px_rgba(0,0,0,0.14)] backdrop-blur-xl transition-colors duration-300 hover:border-cyan-400/35 hover:shadow-[0_20px_50px_rgba(8,145,178,0.16)] md:col-span-6 xl:col-span-4"
    >
      <div className={`relative h-20 overflow-hidden bg-gradient-to-br ${style}`}>
        <div className="absolute -right-7 -top-10 h-28 w-28 rounded-full border border-white/[0.08] bg-white/[0.04] transition duration-500 group-hover:scale-125" />
        <div className="absolute left-5 top-5 grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-slate-950/35 text-cyan-200 backdrop-blur-lg">
          <DynamicIcon name={course.icon_name} size={19} />
        </div>
        <span className="absolute right-4 top-4 rounded-full border border-white/10 bg-slate-950/40 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-lg">
          {progress}%
        </span>
      </div>

      <div className="p-6">
        <h3 className="truncate text-sm font-semibold text-white">{course.title}</h3>
        <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-500">
          <span>{completedLessons} of {lessons} lessons</span>
          <span className="h-1 w-1 rounded-full bg-slate-700" />
          <span>Est. 6 days</span>
        </div>
        <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-slate-800">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: progress / 100 }}
            transition={{ type: "spring", stiffness: 90, damping: 18, delay: 0.2 }}
            className="h-full origin-left rounded-full bg-gradient-to-r from-blue-500 to-cyan-300"
          />
        </div>
        <button type="button" className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-300/25 hover:bg-cyan-300/10 hover:text-cyan-100">
          Continue learning <DynamicIcon name="ArrowRight" size={14} className="transition group-hover:translate-x-1" />
        </button>
      </div>
    </motion.article>
  );
}
