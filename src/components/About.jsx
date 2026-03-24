import { motion } from 'framer-motion';

export default function About() {
  const highlights = [
    { label: "Logic", value: "9.22 GPA", color: "bg-violet-500" },
    { label: "Research", value: "IIIT Hyderabad", color: "bg-pink-500" },
    { label: "Vision", value: "NASA Finalist", color: "bg-blue-500" },
    { label: "Creativity", value: "Content Creator", color: "bg-amber-400" },
  ];

  return (
    <section className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto glass-container p-12 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT: THE TERMINAL (Logic Side) */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-slate-900 rounded-2xl p-8 font-mono text-sm shadow-2xl"
          >
            <div className="flex gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="text-pink-400">{">"} Initializing Lekhya.exe...</div>
            <div className="text-blue-400 mt-2">Status: <span className="text-green-400 underline italic">High Performance Mode</span></div>
            <div className="text-slate-400 mt-4 leading-relaxed">
              <span className="text-violet-400">const</span> profile = {"{"} <br />
              &nbsp;&nbsp;role: <span className="text-amber-200">"AI/ML Architect"</span>, <br />
              &nbsp;&nbsp;focus: <span className="text-amber-200">"Deep Learning & Research"</span>, <br />
              &nbsp;&nbsp;mindset: <span className="text-amber-200">"Build what matters, not just what works"</span>, <br />
              &nbsp;&nbsp;speciality: <span className="text-amber-200">"Turning raw data into human stories"</span> <br />
              {"}"}
            </div>
            <div className="text-slate-500 mt-6 italic border-l-2 border-slate-700 pl-4">
              "I don't just code algorithms; I design the bridges between human intent and machine execution."
            </div>
          </motion.div>

          {/* RIGHT: THE CLOUD (Creative Side) */}
          <div>
            <h2 className="text-5xl font-black mb-8 leading-tight">
              A Blend of <span className="text-violet-600">Calculated Logic</span> & Creative Chaos.
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((h, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 2 : -2 }}
                  className={`${h.color} p-6 rounded-3xl text-white shadow-xl flex flex-col justify-between h-32`}
                >
                  <span className="text-xs uppercase font-bold opacity-80 tracking-widest">{h.label}</span>
                  <span className="text-xl font-black">{h.value}</span>
                </motion.div>
              ))}
            </div>
            <p className="mt-8 text-slate-600 italic">
              Currently a 2nd year B.Tech student with a 9.22 GPA, focusing on making AI accessible through projects like StudyGenie and YOLOv8 pipelines.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}