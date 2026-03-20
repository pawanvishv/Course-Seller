import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-primary pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 mb-12">
          
          <div className="flex flex-col items-center md:items-start gap-4 max-w-sm">
            <div className="flex items-center gap-3">
              <img
                src={`${import.meta.env.BASE_URL}images/logo.png`}
                alt="Course Logo"
                className="h-8 w-8 object-contain"
              />
              <span className="font-display font-bold text-xl text-white tracking-tight">
                DevMastery
              </span>
            </div>
            <p className="text-white/60 text-center md:text-left text-sm leading-relaxed">
              Empowering the next generation of software engineers with production-ready skills and system design architecture.
            </p>
          </div>

          <div className="flex gap-12 text-sm text-white/60">
            <div className="flex flex-col gap-3">
              <h4 className="text-white font-bold tracking-wider uppercase text-xs mb-2">Platform</h4>
              <a href="#curriculum" className="hover:text-accent transition-colors">Curriculum</a>
              <a href="#pricing" className="hover:text-accent transition-colors">Pricing</a>
              <a href="#faq" className="hover:text-accent transition-colors">FAQ</a>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="text-white font-bold tracking-wider uppercase text-xs mb-2">Legal</h4>
              <Link href="/terms" className="hover:text-accent transition-colors">Terms of Service</Link>
              <Link href="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link>
              <Link href="/refunds" className="hover:text-accent transition-colors">Refund Policy</Link>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} DevMastery. All rights reserved.</p>
          <p>Designed for excellence.</p>
        </div>
      </div>
    </footer>
  );
}
