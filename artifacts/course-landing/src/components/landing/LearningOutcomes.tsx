import { motion } from "framer-motion";
import { MonitorSmartphone, Database, LayoutTemplate, Server, ShieldCheck, Rocket } from "lucide-react";

const outcomes = [
  {
    icon: <LayoutTemplate className="h-6 w-6 text-accent" />,
    title: "Modern Frontend UI",
    description: "Build responsive, accessible, and beautiful interfaces using React 19, Tailwind CSS v4, and Framer Motion."
  },
  {
    icon: <Server className="h-6 w-6 text-accent" />,
    title: "Robust Backends",
    description: "Create secure RESTful APIs and GraphQL endpoints using Node.js, Express, and modern architectural patterns."
  },
  {
    icon: <Database className="h-6 w-6 text-accent" />,
    title: "Database Mastery",
    description: "Design scalable schemas and write efficient queries using PostgreSQL, Prisma ORM, and Redis."
  },
  {
    icon: <ShieldCheck className="h-6 w-6 text-accent" />,
    title: "Authentication & Security",
    description: "Implement JWT, OAuth, role-based access control, and protect your apps from common vulnerabilities."
  },
  {
    icon: <MonitorSmartphone className="h-6 w-6 text-accent" />,
    title: "State Management",
    description: "Master complex application state using React Query, Zustand, and React Context API."
  },
  {
    icon: <Rocket className="h-6 w-6 text-accent" />,
    title: "DevOps & Deployment",
    description: "Deploy to production with CI/CD pipelines, Docker, AWS, and Vercel with zero downtime."
  }
];

export function LearningOutcomes() {
  return (
    <section className="py-24 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-accent font-bold tracking-wider uppercase text-sm mb-3">What You'll Learn</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
            Everything you need to become a senior-level developer
          </h3>
          <p className="text-muted-foreground text-lg">
            This isn't just a syntax tutorial. You will learn the architecture, patterns, and best practices used by top tech companies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {outcomes.map((outcome, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-2xl p-8 shadow-sm border border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/10 transition-all">
                {outcome.icon}
              </div>
              <h4 className="text-xl font-bold text-foreground mb-3">{outcome.title}</h4>
              <p className="text-muted-foreground leading-relaxed">
                {outcome.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
