import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ShieldCheck, Clock, Ban, CreditCard, Users, MessageSquare, FileText, AlertTriangle, HelpCircle } from "lucide-react";

const rules = [
  { icon: ShieldCheck, title: "Be Specific with Tasks", desc: "Clearly describe your task requirements including deadlines, expected deliverables, and budget. The more detail you provide, the better proposals you'll receive from students." },
  { icon: CreditCard, title: "Fair Pricing & 10% Fee", desc: "HunarHub charges a 10% service fee on every completed task. If you earn Rs. 1,000, you receive Rs. 900. This fee covers platform maintenance, dispute resolution, and secure payments." },
  { icon: Clock, title: "Respect Deadlines", desc: "Both task posters and workers must honor agreed deadlines. Repeated late deliveries or delayed payments will negatively impact your profile rating and may lead to restrictions." },
  { icon: Ban, title: "Zero Tolerance for Plagiarism", desc: "All submitted work must be 100% original. Copying from the internet, using AI-generated content without disclosure, or submitting someone else's work will result in a permanent ban." },
  { icon: Users, title: "Professional Communication", desc: "Treat everyone with respect. Harassment, abusive language, or discriminatory behavior is strictly prohibited. All disputes are handled by the HunarHub support team." },
  { icon: CreditCard, title: "Secure Payments Only", desc: "All transactions must happen through HunarHub in PKR. Never share bank details or pay outside the platform. Off-platform payments void our dispute protection." },
  { icon: FileText, title: "Notes & PDFs Quality", desc: "Uploaded notes must be legible, well-organized, and your own work. Selling notes from copyrighted textbooks without permission is not allowed. Low-quality uploads will be removed." },
  { icon: AlertTriangle, title: "Account Integrity", desc: "One account per person. Creating multiple accounts to manipulate ratings, reviews, or to circumvent bans will result in all accounts being permanently suspended." },
];

const faqs = [
  { q: "How does the 10% fee work?", a: "When a task is completed and payment is released, HunarHub deducts 10% as a service fee. For example, if the task budget is Rs. 1,000, the worker receives Rs. 900. The fee covers secure payments, dispute resolution, and platform upkeep." },
  { q: "Do I need to pay to post a task?", a: "No! Posting tasks on HunarHub is completely free. You only pay the agreed budget when the work is delivered and you're satisfied." },
  { q: "How do I get paid?", a: "Payments are processed in PKR through the platform. Once the task poster approves your work, the payment (minus 10% fee) is released to your account." },
  { q: "What if there's a dispute?", a: "Contact HunarHub support with your task details. Our team reviews the evidence from both sides and makes a fair decision. Always keep communication within the platform for protection." },
  { q: "Can I sell notes from any university?", a: "Yes, as long as the notes are your own original work. You cannot sell copyrighted textbook content or notes created by someone else." },
  { q: "Is there a minimum or maximum budget?", a: "The minimum task budget is Rs. 100 and the maximum is Rs. 500,000. We recommend pricing fairly based on the complexity of the task." },
  { q: "What happens if a worker doesn't deliver?", a: "If the deadline passes without delivery, you can cancel the task and get a full refund. The worker's rating will be affected accordingly." },
  { q: "Can I hire the same student again?", a: "Absolutely! If you had a great experience, you can post a new task and invite the same student to apply." },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
});

export default function Guidelines() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b-2 border-foreground bg-muted/30">
        <div className="container mx-auto px-4 py-12">
          <motion.h1 {...fadeUp(0)} className="mb-3 font-heading text-3xl font-extrabold md:text-5xl">
            Guidelines & Rules
          </motion.h1>
          <motion.p {...fadeUp(0.1)} className="max-w-xl font-body text-base text-muted-foreground">
            Everything you need to know to use HunarHub safely and fairly. Read these before posting or applying to tasks.
          </motion.p>
        </div>
      </div>

      {/* Rules */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="mb-8 font-heading text-2xl font-extrabold md:text-3xl">Platform Rules</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {rules.map((rule, i) => {
            const Icon = rule.icon;
            return (
              <motion.div key={i} {...fadeUp(i * 0.05)}
                className="rounded-md border-2 border-foreground bg-card p-6 shadow-[3px_3px_0_0_hsl(var(--foreground))]">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-heading text-base font-bold">{rule.title}</h3>
                </div>
                <p className="font-body text-sm leading-relaxed text-muted-foreground">{rule.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Fee breakdown */}
      <section className="border-y-2 border-foreground bg-primary/5">
        <div className="container mx-auto px-4 py-12">
          <h2 className="mb-6 font-heading text-2xl font-extrabold md:text-3xl">Fee Breakdown</h2>
          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-md border-2 border-foreground bg-card p-6 shadow-[3px_3px_0_0_hsl(var(--foreground))]">
              <div className="mb-1 font-heading text-3xl font-extrabold text-primary">0%</div>
              <div className="font-heading text-sm font-bold uppercase">Posting Fee</div>
              <p className="mt-2 font-body text-sm text-muted-foreground">Free to post tasks and upload notes</p>
            </div>
            <div className="rounded-md border-2 border-foreground bg-card p-6 shadow-[3px_3px_0_0_hsl(var(--foreground))]">
              <div className="mb-1 font-heading text-3xl font-extrabold text-primary">10%</div>
              <div className="font-heading text-sm font-bold uppercase">Service Fee</div>
              <p className="mt-2 font-body text-sm text-muted-foreground">Deducted from the worker's earnings on completion</p>
            </div>
            <div className="rounded-md border-2 border-foreground bg-card p-6 shadow-[3px_3px_0_0_hsl(var(--foreground))]">
              <div className="mb-1 font-heading text-3xl font-extrabold text-primary">90%</div>
              <div className="font-heading text-sm font-bold uppercase">You Keep</div>
              <p className="mt-2 font-body text-sm text-muted-foreground">The majority goes directly to the student worker</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="mb-8 font-heading text-2xl font-extrabold md:text-3xl">
          <HelpCircle className="mb-1 mr-2 inline h-7 w-7 text-primary" />
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.details key={i} {...fadeUp(i * 0.03)}
              className="group rounded-md border-2 border-foreground bg-card shadow-[3px_3px_0_0_hsl(var(--foreground))]">
              <summary className="cursor-pointer px-6 py-4 font-heading text-sm font-bold">
                {faq.q}
              </summary>
              <div className="border-t-2 border-foreground px-6 py-4 font-body text-sm leading-relaxed text-muted-foreground">
                {faq.a}
              </div>
            </motion.details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t-2 border-foreground bg-muted/30">
        <div className="container mx-auto px-4 py-12 text-center">
          <h2 className="mb-3 font-heading text-2xl font-extrabold">Ready to get started?</h2>
          <p className="mb-6 font-body text-muted-foreground">Post your first task or start earning today</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/post-task"
              className="rounded-md border-2 border-foreground bg-primary px-8 py-3 font-heading text-sm font-bold uppercase text-primary-foreground shadow-[4px_4px_0_0_hsl(var(--foreground))] transition-transform hover:scale-105">
              Post a Task
            </Link>
            <Link to="/browse"
              className="rounded-md border-2 border-foreground bg-card px-8 py-3 font-heading text-sm font-bold uppercase shadow-[4px_4px_0_0_hsl(var(--foreground))] transition-transform hover:scale-105">
              Browse Tasks
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
