export default function StickyCTA() {
  return (
    <div className="fixed bottom-4 left-4 right-4 z-40 md:hidden">
      <div className="glass backdrop-blur-2xl rounded-2xl shadow-2xl flex items-center gap-3 p-3">
        <div className="flex-1">
          <p className="text-sm font-semibold text-slate-800 dark:text-white">Ready to start?</p>
          <p className="text-xs text-slate-500 dark:text-neutral-400">Apply now or browse recent results.</p>
        </div>
        <a
          href="#apply"
          className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-bold whitespace-nowrap hover:bg-indigo-500 transition-colors"
        >
          Apply
        </a>
        <a
          href="#results"
          className="px-4 py-2 rounded-xl bg-black/5 dark:bg-white/10 text-sm font-bold text-slate-800 dark:text-white whitespace-nowrap"
        >
          Results
        </a>
      </div>
    </div>
  );
}
