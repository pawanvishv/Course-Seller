import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PlayCircle, FileText, Code } from "lucide-react";

const modules = [
  {
    id: "module-1",
    title: "Module 1: The Modern Frontend Ecosystem",
    lessons: 12,
    time: "4.5 hrs",
    items: [
      { type: "video", title: "Setting up your developer environment" },
      { type: "video", title: "Deep dive into React 19 architecture" },
      { type: "exercise", title: "Build a component library with Tailwind v4" },
      { type: "video", title: "Advanced state management patterns" },
    ]
  },
  {
    id: "module-2",
    title: "Module 2: Building Robust APIs",
    lessons: 15,
    time: "6 hrs",
    items: [
      { type: "video", title: "Node.js & Express best practices" },
      { type: "video", title: "REST vs GraphQL - When to use what" },
      { type: "code", title: "Middleware and error handling setup" },
      { type: "exercise", title: "Build a complete Authentication API" },
    ]
  },
  {
    id: "module-3",
    title: "Module 3: Database Design & ORMs",
    lessons: 10,
    time: "5 hrs",
    items: [
      { type: "video", title: "Relational vs NoSQL databases" },
      { type: "video", title: "Schema design for scalable applications" },
      { type: "code", title: "Advanced queries with PostgreSQL" },
      { type: "exercise", title: "Implement Drizzle ORM in your API" },
    ]
  },
  {
    id: "module-4",
    title: "Module 4: Full-Stack Integration",
    lessons: 18,
    time: "8 hrs",
    items: [
      { type: "video", title: "Connecting React to your API safely" },
      { type: "video", title: "Data fetching with TanStack Query v5" },
      { type: "video", title: "Handling file uploads and webhooks" },
      { type: "exercise", title: "Build a real-time chat feature via WebSockets" },
    ]
  },
  {
    id: "module-5",
    title: "Module 5: Testing, Deployment & CI/CD",
    lessons: 8,
    time: "3.5 hrs",
    items: [
      { type: "video", title: "Unit and Integration testing strategy" },
      { type: "video", title: "Dockerizing your full-stack application" },
      { type: "code", title: "Setting up GitHub Actions pipeline" },
      { type: "exercise", title: "Deploy to a VPS using Nginx and PM2" },
    ]
  }
];

export function Curriculum() {
  return (
    <section id="curriculum" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Course Curriculum
          </h2>
          <p className="text-muted-foreground text-lg">
            A step-by-step path from writing your first line of code to deploying a scalable architecture.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card rounded-2xl shadow-sm border border-border p-4 md:p-8"
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {modules.map((mod) => (
              <AccordionItem 
                key={mod.id} 
                value={mod.id}
                className="border border-border rounded-xl px-2 md:px-6 data-[state=open]:bg-secondary/30 transition-colors"
              >
                <AccordionTrigger className="hover:no-underline py-6">
                  <div className="flex flex-col md:flex-row md:items-center text-left gap-2 md:gap-4 w-full pr-4">
                    <span className="font-bold text-lg text-foreground">{mod.title}</span>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground md:ml-auto font-normal">
                      <span>{mod.lessons} lessons</span>
                      <span className="w-1 h-1 rounded-full bg-border"></span>
                      <span>{mod.time}</span>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-6">
                  <div className="space-y-3 pt-2">
                    {mod.items.map((item, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-lg hover:bg-secondary/80 transition-colors">
                        <div className="mt-0.5 text-primary">
                          {item.type === 'video' && <PlayCircle className="w-5 h-5" />}
                          {item.type === 'exercise' && <FileText className="w-5 h-5" />}
                          {item.type === 'code' && <Code className="w-5 h-5" />}
                        </div>
                        <span className="text-foreground font-medium">{item.title}</span>
                        {i === 0 && mod.id === "module-1" && (
                          <span className="ml-auto text-xs font-bold text-accent uppercase tracking-wider bg-accent/10 px-2 py-1 rounded">Preview</span>
                        )}
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
