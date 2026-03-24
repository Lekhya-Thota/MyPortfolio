import { motion } from 'framer-motion';

export default function Achievements() {
  const wins = [
    {
      title: "NASA Space Apps Finalist",
      context: "Project Biosphere",
      desc: "Analyzed 650+ NASA research papers to derive environmental insights.",
      badge: "Top 20 Global",
      color: "from-blue-600 to-indigo-700"
    },
    {
      title: "Academic Excellence",
      context: "Sandip University",
      desc: "Highest GPA holder in 3rd year across CSE, AIML, and Cloud branches.",
      badge: "9.22 GPA",
      color: "from-violet-600 to-pink-600"
    },
    {
      title: "Coding & Prompt Champ",
      context: "CESA 2k25",
      desc: "Won both Blind Coding & Prompt Engineering contests back-to-back.",
      badge: "Double 1st",
      color: "from-amber-400 to-orange-600"
    },
    {
      title: "Insight 2k24 Winner",
      context: "Quiz & Poster",
      desc: "Secured 1st Place in Quiz and Poster Competitions for deep societal themes.",
      badge: "1500+ Prize",
      color: "from-emerald-500 to-teal-700"
    }
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-black text-center mb-16 uppercase tracking-tighter italic">
          Hall of <span className="text-violet-600">Fame</span>
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {wins.map((win, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -20 }}
              className={`bg-gradient-to-br ${win.color} p-1 rounded-[32px] shadow-2xl`}
            >
              {/* Changed 'bg-white' to 'theme-card' and added 'theme-text' */}
              <div className="theme-card h-full rounded-[30px] p-8 flex flex-col justify-between">
                <div>
                  <div className={`w-12 h-1 bg-gradient-to-r ${win.color} mb-6 rounded-full`}></div>
                  <h3 className="text-xl font-extrabold leading-tight">{win.title}</h3>
                  <p className="text-violet-500 text-xs font-bold mt-2 uppercase tracking-widest">{win.context}</p>
                  <p className="opacity-60 mt-4 text-sm leading-relaxed">{win.desc}</p>
                </div>
                <div className="mt-8">
                  <span className="bg-black/5 dark:bg-white/10 text-current text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest border border-white/20">
                    {win.badge}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 p-8 text-center border-dashed border-2 border-violet-200 rounded-[2rem] theme-card">
          <p className="opacity-60 text-sm font-bold uppercase tracking-widest">
            + Speak for India National Qualifier & Microsoft/Amazon Bootcamps
          </p>
        </div>
      </div>
    </section>
  );
}