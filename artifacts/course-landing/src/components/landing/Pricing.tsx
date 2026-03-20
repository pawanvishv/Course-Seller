import { motion } from "framer-motion";
import { Check, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  "Lifetime access to 40+ hours of HD video",
  "15 Real-world capstone projects",
  "Downloadable source code & resources",
  "Private Discord community access",
  "Certificate of completion",
  "Free updates for future frameworks"
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
            Invest in your engineering career
          </h2>
          <p className="text-xl text-muted-foreground">
            Get the comprehensive guide to modern full-stack development for less than the cost of a single college textbook.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="relative rounded-3xl overflow-hidden bg-white shadow-2xl border-2 border-accent/30 flex flex-col md:flex-row">
            {/* Ribbon */}
            <div className="absolute top-0 right-0 bg-accent text-accent-foreground text-xs font-bold px-10 py-1 translate-x-[30%] translate-y-[50%] rotate-45 z-10 shadow-sm">
              BEST VALUE
            </div>

            <div className="p-8 md:p-12 md:w-3/5 bg-secondary/10 flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-2">Complete Mastery Bundle</h3>
              <p className="text-muted-foreground mb-6">Everything you need to go from zero to senior-level developer.</p>
              
              <ul className="space-y-4 mb-8">
                {features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-foreground/80 font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 md:p-12 md:w-2/5 bg-primary text-primary-foreground flex flex-col items-center justify-center text-center">
              <p className="text-white/60 font-medium mb-2 uppercase tracking-wide text-sm">One-time payment</p>
              <div className="flex items-center justify-center gap-3 mb-2">
                <span className="text-2xl text-white/50 line-through font-medium">$199</span>
                <span className="text-5xl font-display font-extrabold text-accent">$97</span>
              </div>
              <p className="text-green-400 text-sm font-bold mb-8">Save 50% during launch window</p>
              
              <Button 
                size="lg" 
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg py-6 rounded-xl font-bold shadow-[0_0_20px_rgba(251,191,36,0.4)] transition-all hover:scale-105 mb-4"
              >
                Enroll Now
              </Button>
              
              <div className="flex items-center justify-center gap-2 text-white/60 text-sm mt-4">
                <ShieldCheck className="w-4 h-4" />
                <span>30-Day Money-Back Guarantee</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
