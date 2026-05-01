'use client';

import { motion } from 'framer-motion';

export interface VerdictData {
  verdict: 'WATCH' | 'SKIP';
  score: number;
  vibe_check: string;
  vibe_tag: string;
  dealbreaker: string;
  status: 'ready' | 'too_early';
}

export default function VerdictCard({ data, onReset, title }: { data: VerdictData, onReset: () => void, title: string }) {
  if (data.status === 'too_early') {
    return (
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-surface-container-low border border-outline-variant/15 p-12 rounded-3xl text-center space-y-6 max-w-2xl mx-auto">
        <span className="material-symbols-outlined text-secondary text-6xl">error</span>
        <h2 className="text-3xl font-black uppercase tracking-tighter italic">Signal Too Weak</h2>
        <p className="text-on-surface-variant text-lg">The Reddit hivemind is silent on this one. We need more metadata before the Lens can provide a high-confidence synthesis.</p>
        <button onClick={onReset} className="flex items-center gap-2 mx-auto text-sm font-bold text-primary-container hover:text-surface-tint transition-colors pt-4 uppercase tracking-widest">
            <span className="material-symbols-outlined text-sm">refresh</span> 
            Try Another Title
        </button>
      </motion.div>
    );
  }

  const isWatch = data.verdict === 'WATCH';
  const mainColorClass = isWatch ? 'text-primary-container' : 'text-secondary-container';
  const glowClass = isWatch ? 'glow-primary' : '';

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="w-full max-w-6xl mx-auto flex flex-col items-center"
    >
      {/* Hero Verdict Section */}
      <section className="w-full mb-24 flex flex-col items-center text-center relative">
        <div className="mb-8">
          <span className="label-md font-label uppercase tracking-[0.5em] text-outline-variant text-[10px] opacity-50">Deep Lens Analysis</span>
        </div>
        
        <div className="relative mb-12 flex items-center justify-center w-full">
          <motion.h1 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className={`text-[120px] md:text-[300px] font-black leading-none tracking-[calc(-0.06em)] select-none absolute z-0 opacity-10 blur-sm ${mainColorClass}`}
          >
            {data.verdict}
          </motion.h1>
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="z-10"
          >
            <h1 className={`text-6xl md:text-8xl font-black leading-none tracking-tighter mb-4 ${mainColorClass} ${glowClass}`}>
                {data.verdict}
            </h1>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-6 uppercase italic text-on-surface">{title}</h2>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <p className="text-on-surface-variant text-xl leading-relaxed font-light tracking-tight italic">
            "{data.vibe_check}"
          </p>
        </motion.div>
      </section>

      {/* Breakdown: Bento Grid */}
      <section className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 mb-24">
        {/* Sentiment Card */}
        <div className="bg-surface-container-lowest/40 backdrop-blur-md p-10 rounded-2xl flex flex-col justify-between hover:bg-surface-container-low transition-all duration-500 group border border-outline-variant/5">
          <div className="flex justify-between items-start mb-16">
            <span className={`material-symbols-outlined ${mainColorClass} text-3xl font-light`}>
              {isWatch ? 'waves' : 'Grain'}
            </span>
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-outline-variant">The Mood</span>
          </div>
          <div>
            <div className="text-3xl font-black text-on-surface mb-1 uppercase tracking-tighter">#{data.vibe_tag}</div>
            <div className="text-[10px] font-medium text-outline-variant uppercase tracking-widest">Community Frequency</div>
          </div>
        </div>

        {/* Confidence Card */}
        <div className="bg-surface-container-lowest/40 backdrop-blur-md p-10 rounded-2xl flex flex-col justify-between hover:bg-surface-container-low transition-all duration-500 group border border-outline-variant/5">
          <div className="flex justify-between items-start mb-16">
            <span className={`material-symbols-outlined ${mainColorClass} text-3xl font-light`}>Telescope</span>
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-outline-variant">Certainty</span>
          </div>
          <div>
            <div className="text-7xl font-black text-on-surface mb-1 tracking-tighter">{data.score}%</div>
            <div className="text-[10px] font-medium text-outline-variant uppercase tracking-widest">Oracle Accuracy</div>
          </div>
        </div>

        {/* Dealbreaker Card */}
        <div className="bg-surface-container-lowest/40 backdrop-blur-md p-10 rounded-2xl flex flex-col justify-between hover:bg-surface-container-low transition-all duration-500 group border border-outline-variant/5">
          <div className="flex justify-between items-start mb-10">
            <span className={`material-symbols-outlined ${mainColorClass} text-3xl font-light`}>Emergency_Home</span>
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-outline-variant">The Rift</span>
          </div>
          <div className="relative">
            <p className="italic text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary-container/20 pl-6 py-1">
              {data.dealbreaker}
            </p>
          </div>
        </div>
      </section>

      {/* Actions */}
      <div className="flex flex-col items-center gap-8 w-full">
        <button 
          onClick={onReset}
          className="group flex items-center gap-2 text-outline-variant hover:text-on-surface transition-colors duration-300 py-4 px-8 border border-outline-variant/10 rounded-full hover:bg-surface-container-low"
        >
          <span className="material-symbols-outlined text-sm group-hover:rotate-180 transition-transform duration-500">refresh</span>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em]">Analyze Another Title</span>
        </button>
      </div>
    </motion.div>
  );
}
