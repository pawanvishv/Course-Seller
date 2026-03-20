import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "Do I need prior coding experience?",
    answer: "While basic HTML/CSS knowledge helps, the course starts from foundational concepts and scales up rapidly. Beginners who are willing to put in the work will succeed."
  },
  {
    question: "Is this course updated for 2025?",
    answer: "Yes! The course uses the latest stable tools including React 19, Tailwind v4, TanStack Query v5, and modern Node.js patterns. You won't learn outdated class components here."
  },
  {
    question: "How long do I have access to the course?",
    answer: "You get lifetime access! You can learn at your own pace, and you'll receive all future updates to the curriculum for free."
  },
  {
    question: "Is there a money-back guarantee?",
    answer: "Absolutely. I'm so confident in the quality of this material that if you complete the first two modules and don't feel it's worth the price, email me within 30 days for a full refund."
  },
  {
    question: "Can I get a certificate of completion?",
    answer: "Yes, upon finishing all core modules and submitting the final capstone project, you will receive a verifiable digital certificate you can add to your LinkedIn profile."
  }
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 bg-secondary/50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem 
                key={i} 
                value={`faq-${i}`}
                className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-accent/50 transition-colors"
              >
                <AccordionTrigger className="text-lg font-bold text-left hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
