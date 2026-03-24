import { motion } from 'framer-motion';

export default function SkillsMeter() {
  const categories = [
    {
      title: "AI & Machine Learning",
      skills: [
        { name: "Python (NumPy, Pandas)", level: "98%" },
        { name: "ML Algorithms (KNN, PCA, t-SNE)", level: "95%" },
        { name: "Deep Learning (CNN, Backprop)", level: "90%" },
        { name: "Frameworks (PyTorch, TensorFlow)", level: "85%" }
      ]
    },
    {
      title: "Web Development",
      skills: [
        { name: "Frontend (React.js, Tailwind, Vite)", level: "92%" },
        { name: "Backend (FastAPI, Node.js, Express)", level: "88%" },
        { name: "Core (HTML5, CSS3, JavaScript)", level: "95%" },
        { name: "Visuals (Chart.js, D3.js)", level: "80%" }
      ]
    }
  ];

  return (
    <section className="section">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 italic text-violet-600">Technical Expertise</h2>
        <div className="grid md:grid-cols-2 gap-12">
          {categories.map((cat, idx) => (
            <div key={idx} className="container-box">
              <h3 className="text-2xl font-bold mb-8 text-slate-800 underline decoration-pink-400">{cat.title}</h3>
              <div className="space-y-6">
                {cat.skills.map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2 font-semibold">
                      <span>{skill.name}</span>
                      <span className="text-violet-600">{skill.level}</span>
                    </div>
                    <div className="w-full bg-white h-3 rounded-full overflow-hidden shadow-sm">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: skill.level }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-violet-500 to-pink-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
