import { motion } from "motion/react";
import { Briefcase, Users, User, MapPin, ExternalLink, Mail, Linkedin } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <main className="grid lg:grid-cols-2 min-h-screen">
        {/* Left Pane: Visual/Identity */}
        <section className="relative bg-[#0a0a0a] text-white flex flex-col justify-center p-8 md:p-16 lg:p-24 overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -mr-48 -mt-48" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -ml-32 -mb-32" />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-medium tracking-wider uppercase mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              CEO & Representative Director
            </div>
            
            <h1 className="text-6xl md:text-8xl font-serif font-bold leading-tight mb-6 tracking-tight">
              小林 真之
              <span className="block text-2xl md:text-3xl font-sans font-light text-white/60 mt-2">
                Masayuki Kobayashi
              </span>
            </h1>
            
            <div className="flex flex-wrap gap-6 text-white/50 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <User size={18} />
                <span>27 Years Old</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={18} />
                <span>Ho Chi Minh City, Vietnam</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="absolute bottom-12 left-8 md:left-16 lg:left-24"
          >
            <div className="flex gap-4">
              <a href="#" className="p-3 rounded-full border border-white/10 hover:bg-white/5 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="p-3 rounded-full border border-white/10 hover:bg-white/5 transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </motion.div>
        </section>

        {/* Right Pane: Content/Details */}
        <section className="bg-white p-8 md:p-16 lg:p-24 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="max-w-xl"
          >
            <div className="mb-16">
              <h2 className="text-sm uppercase tracking-widest font-bold text-emerald-600 mb-4">Current Role</h2>
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                  <Briefcase size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-1">DYM Vietnam CO., LTD.</h3>
                  <p className="text-lg text-gray-600 font-medium">代表取締役 / Representative Director</p>
                  <p className="mt-4 text-gray-500 leading-relaxed">
                    ベトナム市場における事業展開の統括、および組織の成長を牽引しています。
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-12">
              <h2 className="text-sm uppercase tracking-widest font-bold text-emerald-600">Core Expertise</h2>
              
              <div className="grid gap-8">
                {/* Expertise 1 */}
                <div className="relative pl-8 border-l-2 border-emerald-100 hover:border-emerald-500 transition-colors duration-300">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-emerald-500" />
                  <h4 className="text-xl font-bold mb-2 flex items-center gap-2">
                    <Users size={20} className="text-emerald-600" />
                    組織マネジメント
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    多文化環境におけるチームビルディングと、持続可能な組織構造の構築を専門としています。
                  </p>
                </div>

                {/* Expertise 2 */}
                <div className="relative pl-8 border-l-2 border-emerald-100 hover:border-emerald-500 transition-colors duration-300">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-emerald-500" />
                  <h4 className="text-xl font-bold mb-2 flex items-center gap-2">
                    <ExternalLink size={20} className="text-emerald-600" />
                    採用支援
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    企業の成長フェーズに合わせた最適な人材戦略の立案と、実行支援を提供しています。
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-20 pt-12 border-t border-gray-100 flex items-center justify-between">
              <p className="text-sm text-gray-400">© 2024 Masayuki Kobayashi</p>
              <button className="text-sm font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-2 group">
                Contact Me
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  →
                </motion.span>
              </button>
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
}
