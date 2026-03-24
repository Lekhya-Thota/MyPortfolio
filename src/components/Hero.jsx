import { motion } from 'framer-motion';
import lekhyaImage from "../components/Images/lekhyaImage.jpeg";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-7xl w-full glass-container p-12 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }} 
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="bg-violet-100 text-violet-600 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest">
            Available for Internships
          </span>
          <h1 className="text-6xl font-extrabold mt-4 leading-tight">
            Lekhya <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-pink-500">Thota</span>
          </h1>
          <p className="text-xl text-slate-600 mt-6 leading-relaxed">
            B.Tech in AIML | <b>GPA: 9.22</b> <br />
            Research Intern @ <b>IIIT Hyderabad</b> <br />
            Specializing in Deep Learning, Computer Vision, and Generative AI.
          </p>
          
          <div className="flex flex-wrap gap-4 mt-8">
            <a href="mailto:lekhya.thota123@gmail.com" className="bg-violet-600 text-white px-8 py-3 rounded-2xl hover:bg-violet-700 transition-all shadow-lg font-bold">Email Me</a>
            <a href="https://linkedin.com/in/lekhya-thota" className="bg-white border border-slate-200 px-8 py-3 rounded-2xl hover:bg-slate-50 transition-all shadow-sm font-bold">LinkedIn</a>
            <a href="https://github.com/Lekhya-Thota" className="bg-slate-900 text-white px-8 py-3 rounded-2xl hover:bg-black transition-all shadow-lg font-bold">GitHub</a>
          </div>
        </motion.div>

        <motion.div 
          className="relative flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-violet-400 to-pink-400 blur-3xl opacity-20 rounded-full animate-pulse"></div>
          <img src={lekhyaImage} className="relative w-80 h-80 object-cover rounded-[40px] shadow-2xl border-8 border-white" alt="Lekhya" />
        </motion.div>
      </div>
    </section>
  );
}