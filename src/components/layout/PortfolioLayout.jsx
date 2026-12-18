export const PortfolioLayout = ({ children }) => {
  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden">
      {/* ---------------- STATIC MODERN BACKGROUND ---------------- */}

      {/* 1. Subtle Radial Glow (Center Light Accent) */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(14,165,233,0.15),rgba(255,255,255,0))] pointer-events-none z-0" />

      {/* 2. Professional Grid Pattern with Edge Fade */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#1e293b25_1px,transparent_1px),linear-gradient(to_bottom,#1e293b25_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      {/* 3. Modern Dot Grid Matrix (Tech Vibe) */}
      <div className="fixed inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px] opacity-30 pointer-events-none z-0" />

      {/* 4. Top Glow Line Accent */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent pointer-events-none z-0" />

      {/* ---------------- MAIN CONTENT WRAPPER ---------------- */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};