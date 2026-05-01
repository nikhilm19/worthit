'use client';

export default function SearchInput({ onSearch, disabled }: { onSearch: (t: string) => void, disabled: boolean }) {
  return (
    <div className="w-full max-w-4xl group">
      <form 
        onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          const title = formData.get('title') as string;
          if (title.trim()) onSearch(title);
        }}
        className="relative flex items-center justify-center transition-all duration-500"
      >
        <input
          name="title"
          type="text"
          placeholder="Type a movie name..."
          disabled={disabled}
          autoFocus
          className="bg-transparent border-none focus:ring-0 text-4xl md:text-7xl w-full text-center text-on-surface placeholder:text-outline-variant/30 font-black tracking-tighter outline-none caret-primary-container selection:bg-primary-container/30"
        />
        
        <button 
          type="submit" 
          disabled={disabled}
          className="absolute right-0 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 transition-opacity duration-300 text-primary-container p-2 disabled:opacity-0"
        >
          <span className="material-symbols-outlined text-4xl font-light">arrow_forward</span>
        </button>
      </form>
      
      {/* Suggestions */}
      <div className="mt-12 flex flex-wrap justify-center gap-8 opacity-20 hover:opacity-100 transition-opacity duration-700">
        <span className="text-[10px] uppercase tracking-[0.4em] font-black text-outline">Trending Prophets</span>
        <button onClick={() => onSearch("Dune: Part Two")} className="text-[11px] uppercase tracking-[0.2em] hover:text-primary-container transition-colors font-black">DUNE: PART TWO</button>
        <button onClick={() => onSearch("Shogun")} className="text-[11px] uppercase tracking-[0.2em] hover:text-primary-container transition-colors font-black">SHOGUN</button>
        <button onClick={() => onSearch("Poor Things")} className="text-[11px] uppercase tracking-[0.2em] hover:text-primary-container transition-colors font-black">POOR THINGS</button>
      </div>
    </div>
  );
}
