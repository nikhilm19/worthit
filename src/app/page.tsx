'use client';

import { useState } from 'react';
import SearchInput from '@/components/SearchInput';
import VerdictCard, { VerdictData } from '@/components/VerdictCard';
import { AnimatePresence, motion } from 'framer-motion';

export default function WorthWatcher() {
  const [verdict, setVerdict] = useState<VerdictData | null>(null);
  const [loading, setLoading] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const [currentTitle, setCurrentTitle] = useState("");
  const [showHistory, setShowHistory] = useState(false);
  const [historyItems, setHistoryItems] = useState<string[]>([]);

  const fetchHistory = async () => {
    try {
      const response = await fetch('/api/history');
      if (response.ok) {
        const data = await response.json();
        setHistoryItems(data.history || []);
      }
    } catch (error) {
      console.error('Failed to fetch history', error);
    }
  };

  const handleSearch = async (title: string) => {
    setLoading(true);
    setVerdict(null);
    setStreamingText("");
    setCurrentTitle(title);
    setShowHistory(false);
    
    try {
      const response = await fetch(`/api/verdict?title=${encodeURIComponent(title)}`);
      
      if (!response.ok) throw new Error("Fetch failed");

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          
          const chunk = decoder.decode(value, { stream: true });
          accumulated += chunk;
          setStreamingText(accumulated);
        }
      }

      try {
        const cleaned = accumulated.replace(/```json\n?|\n?```/g, "").trim();
        const data = JSON.parse(cleaned) as VerdictData;
        setVerdict(data);
      } catch {
        console.error("Failed to parse verdict JSON", accumulated);
      }
      
    } catch (error) {
      console.error('Search failed', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleHistory = async () => {
    if (!showHistory) {
      await fetchHistory();
    }
    setShowHistory(!showHistory);
    setVerdict(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navigation */}
      <nav className="flex justify-between items-center w-full px-8 py-6 z-50 fixed top-0 bg-[#050505]/70 backdrop-blur-xl transition-colors duration-300">
        <div 
          className="text-xl font-black tracking-tighter text-primary-container uppercase cursor-pointer"
          onClick={() => { setShowHistory(false); setVerdict(null); }}
        >
            Worth It?
        </div>
        <div className="hidden md:flex items-center gap-8">
            <button 
              className={`${!showHistory ? 'text-primary-container font-bold' : 'text-outline-variant'} tracking-tight text-xs uppercase transition-all duration-300`}
              onClick={() => { setShowHistory(false); setVerdict(null); }}
            >
              Discover
            </button>
            <button 
              className={`${showHistory ? 'text-primary-container font-bold' : 'text-outline-variant'} hover:text-on-surface tracking-tight text-xs uppercase transition-all duration-300`}
              onClick={toggleHistory}
            >
              History
            </button>
        </div>
        <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-surface-container-high rounded-full transition-all duration-300">
                <span className="material-symbols-outlined text-on-surface">account_circle</span>
            </button>
        </div>
      </nav>

      <main className="flex-grow flex flex-col items-center justify-center px-8 relative overflow-hidden pt-20 pb-20">
        {/* Cinematic Ambient Background */}
        <div className="ambient-spotlight"></div>

        <div className="z-10 w-full max-w-6xl flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!showHistory && !verdict && !loading && (
              <motion.div 
                key="header"
                initial={{ opacity: 0, y: 40 }} 
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-center space-y-16 w-full"
              >
                <div className="space-y-4">
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    transition={{ delay: 0.2 }}
                    className="text-[10px] uppercase tracking-[0.5em] font-medium"
                  >
                    Aggregated Front-Page Salt
                  </motion.p>
                  <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-on-background leading-[0.8] uppercase">
                    Is it<br/>
                    <span className="text-primary-container">worth watching?</span>
                  </h1>
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.6 }}
                  transition={{ delay: 0.3 }}
                  className="max-w-lg mx-auto"
                >
                  <p className="text-lg md:text-xl font-medium tracking-tight text-on-surface-variant leading-tight">
                    Curing streaming paralysis, one Reddit-fueled verdict at a time.
                  </p>
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="flex justify-center w-full"
                >
                  <SearchInput onSearch={handleSearch} disabled={loading} />
                </motion.div>
              </motion.div>
            )}

            {showHistory && !loading && (
              <motion.div 
                key="history"
                initial={{ opacity: 0, scale: 0.95 }} 
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-2xl space-y-8"
              >
                <div className="flex justify-between items-end border-b border-outline-variant/15 pb-4">
                  <h2 className="text-4xl font-black tracking-tighter text-on-surface uppercase">Recent Prophecies</h2>
                  <p className="text-[10px] uppercase tracking-widest text-outline-variant">History of the Kettle</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {historyItems.length > 0 ? (
                    historyItems.map((item, i) => (
                      <motion.button
                        key={`${item}-${i}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="p-6 bg-surface-container-low border border-outline-variant/10 rounded-2xl text-left hover:border-primary-container/30 hover:bg-surface-container transition-all group"
                        onClick={() => handleSearch(item)}
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-bold tracking-tight text-on-surface group-hover:text-primary-container transition-colors uppercase">{item}</span>
                          <span className="material-symbols-outlined text-outline-variant group-hover:text-primary-container transition-colors">arrow_forward</span>
                        </div>
                      </motion.button>
                    ))
                  ) : (
                    <p className="col-span-2 text-center py-12 text-outline-variant uppercase tracking-widest text-xs">No history found. Start popping!</p>
                  )}
                </div>
              </motion.div>
            )}

            {loading && (
              <motion.div 
                key="loading" 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                className="flex flex-col items-center text-center max-w-2xl px-8"
              >
                {/* Minimal Cinematic Scrubber */}
                <div className="w-48 h-[1px] bg-surface-container-highest relative overflow-hidden mb-32">
                  <div className="absolute inset-0 bg-primary-container shadow-[0_0_20px_rgba(0,240,255,0.8)] w-1/4 animate-loading-bar"></div>
                </div>

                <div className="h-12 relative flex items-center justify-center w-full mb-12">
                  <p className="absolute uppercase tracking-[0.5em] text-outline text-[10px] loading-text-fade" style={{ animationDelay: '0s' }}>Consulting the scrolls...</p>
                  <p className="absolute uppercase tracking-[0.5em] text-outline text-[10px] loading-text-fade" style={{ animationDelay: '2s' }}>Measuring the frequency...</p>
                  <p className="absolute uppercase tracking-[0.5em] text-outline text-[10px] loading-text-fade" style={{ animationDelay: '4s' }}>Unlocking the truth...</p>
                </div>

                <div className="mt-8 space-y-6">
                  <h2 className="text-5xl font-black tracking-tighter text-on-surface opacity-80 uppercase italic">Analyzing</h2>
                  <div className="max-w-md text-[9px] font-mono text-primary-container/30 overflow-hidden line-clamp-1 uppercase tracking-[0.2em] px-4">
                    {streamingText || "Establishing secure connection to Reddit nodes..."}
                  </div>
                </div>
              </motion.div>
            )}

            {verdict && !loading && (
              <VerdictCard 
                key="verdict" 
                data={verdict} 
                title={currentTitle}
                onReset={() => setVerdict(null)} 
              />
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 px-8 mt-auto flex flex-col md:flex-row justify-between items-center gap-4 border-t border-outline-variant/15 bg-background">
        <div className="text-[10px] uppercase tracking-widest text-outline-variant">
            © 2024 WORTH IT?. THE BUTTERY TRUTH.
        </div>
        <div className="flex gap-8">
            <a className="text-[10px] uppercase tracking-widest text-outline-variant hover:text-primary-container transition-colors" href="#">Privacy</a>
            <a className="text-[10px] uppercase tracking-widest text-outline-variant hover:text-primary-container transition-colors" href="#">Terms</a>
            <a className="text-[10px] uppercase tracking-widest text-outline-variant hover:text-primary-container transition-colors" href="#">API</a>
            <a className="text-[10px] uppercase tracking-widest text-outline-variant hover:text-primary-container transition-colors" href="#">About</a>
        </div>
      </footer>
    </div>
  );
}
