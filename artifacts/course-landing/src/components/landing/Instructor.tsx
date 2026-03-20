import { motion } from "framer-motion";
import { Github, Twitter, Linkedin } from "lucide-react";

export function Instructor() {
  return (
    <section id="instructor" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTMwLjUgMjEuNUw0MCAzMC41TDMwLjUgMzkuNUwyMSAzMC41TDMwLjUgMjEuNVoiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9zdmc+')] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_70%)]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:col-span-5 flex justify-center"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-accent rounded-full blur-2xl opacity-20 transform translate-x-4 translate-y-4"></div>
                <img 
                  src={`${import.meta.env.BASE_URL}images/instructor.png`} 
                  alt="Instructor Alex Chen" 
                  className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-4 border-white/20 shadow-2xl relative z-10"
                />
                <div className="absolute -bottom-4 -right-4 bg-white text-primary px-4 py-2 rounded-xl font-bold shadow-lg flex items-center gap-2 z-20">
                  <span className="text-xl">🏆</span> Ex-Google
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:col-span-7"
            >
              <h2 className="text-accent font-bold tracking-wider uppercase text-sm mb-2">Meet Your Instructor</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold mb-4">Alex Chen</h3>
              <p className="text-xl text-white/80 mb-6 font-medium">Senior Staff Engineer & Educator</p>
              
              <div className="space-y-4 text-white/70 mb-8 leading-relaxed text-lg">
                <p>
                  Hi, I'm Alex. Over the last 10 years, I've built scalable systems for tech giants like Google and fast-growing startups. 
                </p>
                <p>
                  I created this course because I was frustrated by tutorials that only scratch the surface. Here, I'm teaching you the exact architectures, tools, and mental models I use to build production-ready applications serving millions of users.
                </p>
              </div>

              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
