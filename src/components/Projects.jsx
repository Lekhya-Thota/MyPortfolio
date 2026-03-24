import { motion } from 'framer-motion';

export default function Projects() {
  const projects = [
    {
      title: "StudyGenie AI",
      category: "SunHacks Hackathon",
      desc: "Hybrid RAG system (PostgreSQL + FAISS + BM25) with LangChain & Gemini AI. Converts PDFs to flashcards/quizzes with real-time D3.js dashboards.",
      tech: ["FastAPI", "React", "LangChain", "PostgreSQL"],
      links: { github: "https://github.com/1bharath-yadav/study-genie", live: "https://study-frontend-tan.vercel.app/" },
      size: "md:col-span-2",
      accent: "violet" // VIOLET ACCENT
    },
    {
      title: "Vision YOLOv8",
      category: "Deep Learning",
      desc: "Real-time object detection pipeline using Ultralytics YOLOv8 and PyTorch. Supports webcam, video, and image inference.",
      tech: ["Python", "PyTorch", "OpenCV"],
      links: { github: "https://github.com/Lekhya-Thota/vision_project", live: null },
      size: "md:col-span-1",
      accent: "pink" // PINK ACCENT
    },
    {
      title: "The Book Oracle",
      category: "Full Stack",
      desc: "Mood-based recommendation engine. Curated datasets of 170+ books and 3400+ quotes with modular JS filtering logic.",
      tech: ["JS", "HTML5", "CSS3", "GitHub Pages"],
      links: { github: "https://github.com/Lekhya-Thota/TheBookOracle", live: "https://lekhya-thota.github.io/TheBookOracle/" },
      size: "md:col-span-1",
      accent: "blue" // BLUE ACCENT
    },
    {
      title: "Air Quality Detector",
      category: "IoT / Hardware",
      desc: "Portable MQ135 gas sensor system with Arduino Uno and OLED real-time pollutant visualization. Optimized for low power.",
      tech: ["Arduino", "C++", "IoT", "OLED"],
      links: { github: "https://github.com/Lekhya-Thota", live: null },
      size: "md:col-span-1",
      accent: "amber" // AMBER ACCENT
    },
    {
      title: "Student Hub",
      category: "WIP Project",
      desc: "Unified platform for academic notes and productivity tools. Built with responsive web design and cross-browser compatibility.",
      tech: ["HTML5", "CSS3", "JavaScript"],
      links: { github: "https://github.com/Lekhya-Thota", live: null },
      size: "md:col-span-1",
      accent: "emerald" // EMERALD ACCENT
    }
  ];

  // Helper to map accent string to tailwind classes
  const getAccent = (color) => {
    const map = {
      violet: "text-violet-500 bg-violet-500/10 border-violet-500/50",
      pink: "text-pink-500 bg-pink-500/10 border-pink-500/50",
      blue: "text-blue-500 bg-blue-500/10 border-blue-500/50",
      amber: "text-amber-500 bg-amber-500/10 border-amber-500/50",
      emerald: "text-emerald-500 bg-emerald-500/10 border-emerald-500/50"
    };
    return map[color] || map.violet;
  };

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-6xl font-black tracking-tighter uppercase italic opacity-20">The Lab</h2>
            <h3 className="text-3xl font-bold mt-[-30px] ml-4 text-violet-600 underline decoration-pink-500">Selected Experiments [05]</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {projects.map((p, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className={`${p.size} glass-container group flex flex-col justify-between p-8 border border-white/10 hover:${getAccent(p.accent).split(' ')[2]} transition-all duration-500`}
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <span className={`text-[10px] font-black tracking-[0.2em] uppercase px-3 py-1 rounded ${getAccent(p.accent).split(' ').slice(0,2).join(' ')}`}>
                    {p.category}
                  </span>
                  <div className="flex gap-4">
                    <a href={p.links.github} target="_blank" rel="noreferrer" className="text-xs font-bold opacity-40 hover:opacity-100 transition-all">SOURCE //</a>
                    {p.links.live && (
                      <a href={p.links.live} target="_blank" rel="noreferrer" className={`text-xs font-bold opacity-60 hover:opacity-100 transition-all underline decoration-2 underline-offset-4 ${getAccent(p.accent).split(' ')[0]}`}>LIVE_DEMO</a>
                    )}
                  </div>
                </div>

                <h4 className={`text-2xl font-black mb-4 transition-colors uppercase italic group-hover:${getAccent(p.accent).split(' ')[0]}`}>{p.title}</h4>
                <p className="text-sm opacity-70 leading-relaxed mb-8">
                  {p.desc}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-6 border-t border-white/5">
                {p.tech.map(t => (
                  <span key={t} className="text-[9px] font-black opacity-30 uppercase tracking-tighter"># {t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}