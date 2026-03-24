import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section className="py-24 px-6" id="contact">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl font-black tracking-tighter uppercase"
          >
            Send a <span className="text-violet-600">Signal</span> 📡
          </motion.h2>
          <p className="text-slate-500 mt-4 font-medium">Open for Internships, Research Collaborations, or Creative Brainstorming.</p>
        </div>

        <div className="glass-container p-2 md:p-8 grid lg:grid-cols-5 gap-8 overflow-hidden">
          
          {/* LEFT: QUICK SIGNALS (2/5 Cols) */}
          <div className="lg:col-span-2 bg-gradient-to-br from-violet-600 to-indigo-700 rounded-[24px] p-10 text-white flex flex-col justify-between relative overflow-hidden">
            {/* Background Decorative Circles */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-pink-400/20 rounded-full blur-2xl"></div>

            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-6 italic underline decoration-pink-400">Reach Out.</h3>
              <p className="text-violet-100 leading-relaxed mb-10">
                Whether it's a deep-learning project or a content creation idea, my inbox is always open.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-white/20 transition-all">
                    📧
                  </div>
                  <div>
                    <p className="text-xs uppercase font-bold tracking-widest text-violet-300">Email Me</p>
                    <p className="font-semibold">lekhya.thota123@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-white/20 transition-all">
                    📱
                  </div>
                  <div>
                    <p className="text-xs uppercase font-bold tracking-widest text-violet-300">Call Me</p>
                    <p className="font-semibold">+91 7702614197</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 relative z-10">
              <p className="text-xs uppercase font-bold tracking-widest text-violet-300 mb-4">Location</p>
              <p className="font-medium text-lg italic">Nashik | Hyderabad | Guntur</p>
            </div>
          </div>

          {/* RIGHT: THE TERMINAL FORM (3/5 Cols) */}
          <div className="lg:col-span-3 p-6 md:p-10">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase font-black text-slate-400 ml-2">Your Name</label>
                  <input 
                    type="text" 
                    placeholder="Enter your name"
                    className="bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-400 transition-all placeholder:text-slate-300"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase font-black text-slate-400 ml-2">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="example@gmail.com"
                    className="bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-400 transition-all placeholder:text-slate-300"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase font-black text-slate-400 ml-2">Subject</label>
                <input 
                  type="text" 
                  placeholder="Internship / Project / Hello"
                  className="bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-400 transition-all placeholder:text-slate-300"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase font-black text-slate-400 ml-2">Message</label>
                <textarea 
                  rows="5"
                  placeholder="Write your message here..."
                  className="bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-400 transition-all placeholder:text-slate-300 resize-none"
                ></textarea>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-slate-900 text-white font-black uppercase tracking-widest py-5 rounded-2xl shadow-xl hover:bg-black transition-all"
              >
                Dispatch Signal →
              </motion.button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}