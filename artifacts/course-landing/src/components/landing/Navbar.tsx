import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToPricing = () => {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img
              src={`${import.meta.env.BASE_URL}images/logo.png`}
              alt="Course Logo"
              className="h-8 w-8 object-contain"
            />
            <span className={`font-display font-bold text-xl tracking-tight ${isScrolled ? 'text-primary' : 'text-white'}`}>
              DevMastery
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#curriculum" className={`text-sm font-medium hover:text-accent transition-colors ${isScrolled ? 'text-muted-foreground' : 'text-white/80'}`}>Curriculum</a>
            <a href="#instructor" className={`text-sm font-medium hover:text-accent transition-colors ${isScrolled ? 'text-muted-foreground' : 'text-white/80'}`}>Instructor</a>
            <a href="#testimonials" className={`text-sm font-medium hover:text-accent transition-colors ${isScrolled ? 'text-muted-foreground' : 'text-white/80'}`}>Reviews</a>
            <a href="#faq" className={`text-sm font-medium hover:text-accent transition-colors ${isScrolled ? 'text-muted-foreground' : 'text-white/80'}`}>FAQ</a>
            
            <Button 
              onClick={scrollToPricing}
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold px-6 shadow-lg shadow-accent/20 transition-all hover:-translate-y-0.5 rounded-full"
            >
              Enroll Now
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 focus:outline-none ${isScrolled ? 'text-primary' : 'text-white'}`}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-border overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 flex flex-col">
              <a href="#curriculum" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-foreground hover:bg-secondary rounded-lg">Curriculum</a>
              <a href="#instructor" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-foreground hover:bg-secondary rounded-lg">Instructor</a>
              <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-foreground hover:bg-secondary rounded-lg">Reviews</a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-foreground hover:bg-secondary rounded-lg">FAQ</a>
              <div className="pt-4 px-3">
                <Button onClick={scrollToPricing} className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-bold rounded-full">
                  Enroll Now
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
