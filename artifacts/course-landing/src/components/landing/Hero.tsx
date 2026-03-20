import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { PlayCircle, Clock, Award, Code2 } from "lucide-react";

export function Hero() {
  const scrollToPricing = () => {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-primary text-primary-foreground">
      {/* Abstract Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute bottom-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 blur-[100px]" />
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,white,transparent)]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-accent font-medium text-sm mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              Enrollment Open for 2025 Cohort
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-display font-extrabold leading-tight mb-6">
              Master Full-Stack Web Development. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-yellow-200">
                From Zero to Deployed.
              </span>
            </h1>
            
            <p className="text-lg lg:text-xl text-white/70 mb-8 leading-relaxed">
              Stop tutorial hell. Build 15 production-ready applications, master React, Node.js, and PostgreSQL, and land your first tech job with confidence.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button 
                onClick={scrollToPricing}
                size="lg" 
                className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 py-6 rounded-full shadow-[0_0_40px_-10px_rgba(251,191,36,0.5)] transition-all hover:-translate-y-1"
              >
                Start Learning Now
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="bg-transparent border-white/20 text-white hover:bg-white/10 text-lg px-8 py-6 rounded-full transition-all hover:-translate-y-1"
              >
                <PlayCircle className="mr-2 h-5 w-5" /> Watch Trailer
              </Button>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10">
              <div className="flex flex-col gap-1">
                <Code2 className="h-6 w-6 text-accent mb-1" />
                <span className="font-bold text-lg">15+</span>
                <span className="text-xs text-white/60">Real Projects</span>
              </div>
              <div className="flex flex-col gap-1">
                <Clock className="h-6 w-6 text-accent mb-1" />
                <span className="font-bold text-lg">40 hrs</span>
                <span className="text-xs text-white/60">HD Video</span>
              </div>
              <div className="flex flex-col gap-1">
                <Award className="h-6 w-6 text-accent mb-1" />
                <span className="font-bold text-lg">Yes</span>
                <span className="text-xs text-white/60">Certificate</span>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex -space-x-2 mb-1">
                  {/* landing page hero student avatar 1 */}
                  <img className="w-6 h-6 rounded-full border-2 border-primary" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop" alt="Student" />
                  {/* landing page hero student avatar 2 */}
                  <img className="w-6 h-6 rounded-full border-2 border-primary" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop" alt="Student" />
                  {/* landing page hero student avatar 3 */}
                  <img className="w-6 h-6 rounded-full border-2 border-primary" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" alt="Student" />
                </div>
                <span className="font-bold text-lg">2.5k+</span>
                <span className="text-xs text-white/60">Students</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative lg:ml-auto"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-white/10 aspect-video lg:aspect-[4/3] w-full max-w-lg mx-auto">
              <img 
                src={`${import.meta.env.BASE_URL}images/hero-illustration.png`} 
                alt="Web Development Workspace" 
                className="w-full h-full object-cover"
              />
              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group hover:bg-black/10 transition-all cursor-pointer">
                <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
                  <PlayCircle className="h-10 w-10 text-white ml-1" />
                </div>
              </div>
            </div>
            
            {/* Floating Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-xl border border-border flex items-center gap-4"
            >
              <div className="bg-green-100 p-2 rounded-full">
                <Check className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">Beginner Friendly</p>
                <p className="text-xs text-muted-foreground">No prior experience needed</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

function Check(props: any) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
