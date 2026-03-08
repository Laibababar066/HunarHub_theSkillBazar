import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { sampleTasks, categories } from "@/data/tasks.js";
import TaskCard from "@/components/TaskCard.jsx";
import { Palette, Code, PenTool, Database, FileText, GraduationCap, Video, Share2, Upload, ShoppingCart, Clock, Users } from "lucide-react";
import { useRef } from "react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

const categoryIcons = {
  Design: Palette, Development: Code, Writing: PenTool, "Data Entry": Database,
  "Notes & PDFs": FileText, Tutoring: GraduationCap, "Video Editing": Video, "Social Media": Share2,
};

const categoryTasks = { Design: 24, Development: 18, Writing: 31, "Data Entry": 15, "Notes & PDFs": 42, Tutoring: 12, "Video Editing": 9, "Social Media": 20 };

const floatingCards = [
  { text: "Need Figma logo — Rs. 500", rotate: -3, x: -20, y: 0 },
  { text: "FAST Uni CS notes — Rs. 200", rotate: 2, x: 30, y: 40 },
  { text: "Data entry task — Rs. 300", rotate: -1, x: -10, y: 80 },
];

const stats = [
  { label: "Students", value: "2,400+" },
  { label: "Tasks Completed", value: "1,800+" },
  { label: "Currency", value: "PKR Only" },
  { label: "Avg Delivery", value: "48hr" },
];

const steps = [
  { num: "01", title: "Post your task or upload notes", desc: "Describe what you need or share your knowledge", icon: Upload },
  { num: "02", title: "Students apply or buyers purchase", desc: "Get proposals from talented peers across Pakistan", icon: ShoppingCart },
  { num: "03", title: "Get paid directly in PKR", desc: "Secure payments, no currency conversion needed", icon: Clock },
];

export default function Index() {
  const scrollRef = useRef(null);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* HERO */}
      <section className="relative overflow-hidden bg-secondary truck-art-pattern grain-overlay">
        <div className="container mx-auto px-4 py-20 md:py-28">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <motion.h1 {...fadeUp(0)} className="mb-4 font-heading text-4xl font-extrabold leading-[1.1] md:text-6xl">
                Pakistan Ka Apna Skill Bazaar
              </motion.h1>
              <motion.p {...fadeUp(0.2)} className="mb-8 max-w-lg font-body text-lg text-muted-foreground">
                Post tasks. Sell notes. Learn from peers. All in PKR.
              </motion.p>
              <motion.div {...fadeUp(0.4)} className="flex flex-wrap gap-4">
                <Link to="/post-task"
                  className="rounded-md border-2 border-foreground bg-primary px-7 py-3 font-heading text-sm font-bold uppercase tracking-wide text-primary-foreground shadow-[4px_4px_0_0_hsl(var(--foreground))] transition-transform hover:scale-105">
                  POST A TASK
                </Link>
                <Link to="/browse"
                  className="rounded-md border-2 border-foreground bg-card px-7 py-3 font-heading text-sm font-bold uppercase tracking-wide shadow-[4px_4px_0_0_hsl(var(--foreground))] transition-transform hover:scale-105">
                  BROWSE TASKS
                </Link>
              </motion.div>
            </div>

            {/* Floating cards */}
            <div className="relative hidden h-80 md:block">
              {floatingCards.map((card, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40, rotate: 0 }}
                  animate={{ opacity: 1, y: card.y, rotate: card.rotate, x: card.x }}
                  transition={{ delay: 0.6 + i * 0.2, duration: 0.7, type: "spring" }}
                  className="absolute left-1/4 rounded-md border-2 border-foreground bg-card px-5 py-4 font-heading text-sm font-bold shadow-[4px_4px_0_0_hsl(var(--foreground))]"
                  style={{ top: `${i * 30}%` }}
                >
                  {card.text}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="border-y-2 border-foreground bg-primary">
        <div className="container mx-auto grid grid-cols-2 gap-4 px-4 py-6 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-heading text-2xl font-extrabold text-primary-foreground md:text-3xl">{s.value}</div>
              <div className="font-body text-xs font-semibold uppercase tracking-wide text-primary-foreground/80">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="flag-divider" />

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="bg-background grain-overlay py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center font-heading text-3xl font-extrabold md:text-4xl">How It Works</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <motion.div key={step.num} whileHover={{ y: -4 }}
                  className="rounded-md border-2 border-foreground bg-card p-8 shadow-[4px_4px_0_0_hsl(var(--foreground))] transition-shadow hover:shadow-[6px_6px_0_0_hsl(var(--primary))]">
                  <div className="mb-4 font-heading text-5xl font-extrabold opacity-10">{step.num}</div>
                  <Icon className="mb-3 h-8 w-8 text-primary" />
                  <h3 className="mb-2 font-heading text-lg font-bold">{step.title}</h3>
                  <p className="font-body text-sm text-muted-foreground">{step.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="flag-divider" />

      {/* CATEGORIES */}
      <section className="bg-background grain-overlay py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center font-heading text-3xl font-extrabold md:text-4xl">Browse Categories</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {Object.entries(categoryIcons).map(([name, Icon]) => (
              <Link to={`/browse?category=${name}`} key={name}>
                <motion.div whileHover={{ scale: 1.03 }}
                  className="group rounded-md border-2 border-foreground bg-card p-6 text-center shadow-[3px_3px_0_0_hsl(var(--foreground))] transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-[5px_5px_0_0_hsl(var(--foreground))]">
                  <Icon className="mx-auto mb-3 h-8 w-8 transition-colors group-hover:text-primary-foreground" />
                  <div className="font-heading text-sm font-bold uppercase">{name}</div>
                  <div className="mt-1 font-body text-xs text-muted-foreground group-hover:text-primary-foreground/80">
                    {categoryTasks[name] || 0} tasks
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="flag-divider" />

      {/* FEATURED TASKS */}
      <section className="bg-background grain-overlay py-20">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-heading text-3xl font-extrabold md:text-4xl">Featured Tasks</h2>
            <Link to="/browse" className="font-body text-sm font-semibold uppercase text-primary hover:underline">View All →</Link>
          </div>
          <div ref={scrollRef} className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide" style={{ scrollbarWidth: "none" }}>
            {sampleTasks.slice(0, 5).map((task, i) => (
              <div key={task.id} className="min-w-[300px] flex-shrink-0">
                <TaskCard task={task} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
