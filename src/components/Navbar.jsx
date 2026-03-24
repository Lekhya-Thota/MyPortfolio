import { useEffect } from 'react';
import { useTheme } from '../ThemeContext';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    // This line forces the HTML to update its theme attribute
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-5xl">
      <div className="bg-white/10 backdrop-blur-2xl border border-white/20 px-8 py-4 rounded-full flex justify-between items-center shadow-2xl">
        <span className="text-xl font-black italic tracking-tighter uppercase">Lekhya<span style={{ color: 'var(--primary)' }}>.sys</span></span>
        
        <div className="flex gap-4 p-2 bg-black/10 rounded-full">
          {['royal', 'cyber', 'midnight'].map((t) => (
            <button
              key={t}
              onClick={() => toggleTheme(t)}
              className={`w-5 h-5 rounded-full transition-all hover:scale-125 ${theme === t ? 'ring-2 ring-white scale-125 shadow-lg' : 'opacity-40'}`}
              style={{ background: t === 'royal' ? '#ff1493' : t === 'cyber' ? '#00ffcc' : '#fbbf24' }}
            />
          ))}
        </div>
      </div>
    </nav>
  );
}