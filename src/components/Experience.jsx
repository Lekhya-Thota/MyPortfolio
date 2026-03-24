import { motion } from 'framer-motion';

export default function Experience() {
  const nodes = [
    { title: "Genomic Vision", desc: "685 genomes mapped via PCA/t-SNE/ISOMAP. Visualized epidemiological spread.", color: "border-pink-500", icon: "🧬" },
    { title: "Optimization", desc: "Batch/SGD/Mini-Batch Gradient Descent analysis and Perceptron convergence.", color: "border-violet-500", icon: "⚙️" },
    { title: "Classification", desc: "Built KNN classifiers for document categorization with baseline benchmarking.", color: "border-blue-500", icon: "📄" },
    { title: "Deep Learning", desc: "CNN Architectures & Forward/Backprop with feature map visualization.", color: "border-amber-400", icon: "🧠" }
  ];

  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* RESUME-STYLE HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b-2 border-slate-200/20 pb-10">
          <div className="text-left">
            <h2 className="text-5xl font-black italic tracking-tighter uppercase mb-2">Experience</h2>
            <h3 className="text-2xl font-bold text-violet-600">Research Intern @ IIIT Hyderabad</h3>
          </div>
          <div className="text-right flex flex-col items-end mt-4 md:mt-0">
            <span className="text-sm font-black uppercase tracking-widest opacity-60">May 2025 – Jan 2026</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] px-3 py-1 bg-pink-500/10 text-pink-500 rounded-full mt-2">
              On-Site // AIML
            </span>
          </div>
        </div>
        
        {/* THE SCHEMATIC GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {/* Logic Path Line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-200/20 -translate-y-1/2 hidden lg:block -z-10"></div>
          
          {nodes.map((node, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -15, scale: 1.02 }}
              /* FIXED: Replaced bg-white with var(--glass) to stop the white-box bug */
              className={`border-b-8 ${node.color} p-8 rounded-[2.5rem] shadow-xl flex flex-col items-center text-center transition-all duration-300`}
              style={{ background: 'var(--glass)', color: 'var(--text)' }}
            >
              <div className="text-4xl mb-6 bg-slate-100/10 w-16 h-16 flex items-center justify-center rounded-2xl">
                {node.icon}
              </div>
              <h4 className="font-black text-lg mb-3 uppercase italic tracking-tight">{node.title}</h4>
              <p className="text-sm opacity-70 leading-relaxed font-medium">{node.desc}</p>
              
              {/* Added a subtle "Step" indicator */}
              <div className="mt-6 text-[9px] font-black opacity-20 tracking-[0.5em] uppercase">
                Module_0{i+1}
              </div>
            </motion.div>
          ))}
        </div>

        {/* SUMMARY CAPTION */}
        <p className="mt-12 text-center text-xs font-bold opacity-30 uppercase tracking-[0.4em]">
          Focus: Feature Engineering // Dimensionality Reduction // Optimization
        </p>
      </div>
    </section>
  );
}