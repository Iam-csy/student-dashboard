import React from 'react'

const CourseLoader = () => {
  return (
    <div
      className="flex flex-col gap-3 rounded-[20px] border border-white/[0.08] bg-slate-900/60 p-5"
      style={{ minHeight: 180 }}
    >
      
      <div
        className="rounded-xl animate-pulse"
        style={{ background: '#0e1117', width: '100%', height: 120 }}
      />
      
      <div
        className="rounded-lg animate-pulse"
        style={{ background: '#0e1117', width: '70%', height: 16 }}
      />
 
      <div
        className="rounded-lg animate-pulse"
        style={{ background: '#0e1117', width: '40%', height: 16 }}
      />
      
      <div className="flex items-center gap-2 mt-1">
        <div
          className="rounded-full animate-pulse flex-shrink-0"
          style={{ background: '#0e1117', width: 32, height: 32 }}
        />
        <div
          className="rounded-lg animate-pulse"
          style={{ background: '#0e1117', width: '50%', height: 12 }}
        />
      </div>
    </div>
  )
}
export function HeroSkeleton() {
  return (
    <div className="col-span-full rounded-[24px] border border-white/[0.08] bg-slate-900/60 p-8 shimmer" style={{ minHeight: 240 }}>
      <div className="h-4 rounded-lg mb-3 skeleton" style={{ background: '#0e1117', width: '20%' }} />
      <div className="h-9 rounded-xl mb-2 skeleton" style={{ background: '#0e1117', width: '55%' }} />
      <div className="h-4 rounded-lg skeleton" style={{ background: '#0e1117', width: '35%' }} />
    </div>
  );
}

export default CourseLoader
