import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { categories } from "@/data/tasks";
import TaskCard from "@/components/TaskCard";
import { Palette, Code, PenTool, Database, FileText, GraduationCap, Video, Share2, Upload, ShoppingCart, Clock } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

const categoryIcons: Record<string, any> = {
  Design: Palette, Development: Code, Writing: PenTool, "Data Entry": Database,
  "Notes & PDFs": FileText, Tutoring: GraduationCap, "Video Editing": Video, "Social Media": Share2,
};

const categoryTasks: Record<string, number> = { Design: 24, Development: 18, Writing: 31, "Data Entry": 15, "Notes & PDFs": 42, Tutoring: 12, "Video Editing": 9, "Social Media": 20 };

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
  { num: "01", title: "Post your task or upload notes", desc: "Describe what you need or share your knowledge — it's completely free to post", icon: Upload },
  { num: "02", title: "Students apply or buyers purchase", desc: "Get proposals from talented peers across Pakistan. Review, compare, and pick the best fit", icon: ShoppingCart },
  { num: "03", title: "Get paid directly in PKR", desc: "HunarHub takes only 10% service fee. You keep 90% — secure payments, no currency conversion", icon: Clock },
];

const guidelines = [
  { title: "Be Specific", desc: "Clearly describe your task with deadlines and budget. The more detail, the better proposals you'll get." },
  { title: "Fair Pricing", desc: "Pay fair rates. HunarHub takes a 10% service fee — the rest goes directly to the student." },
  { title: "Respect Deadlines", desc: "Both parties must honor agreed deadlines. Late delivery or payment affects your rating." },
  { title: "No Plagiarism", desc: "All work must be original. Copied content or academic dishonesty will result in a permanent ban." },
  { title: "Keep It Professional", desc: "Communicate respectfully. Disputes are handled by our support team — no personal conflicts." },
  { title: "Secure Payments", desc: "All transactions happen through HunarHub in PKR. Never pay outside the platform." },
];

export default function Index() {
  const scrollRef = useRef(null);
  const [featuredTasks, setFeaturedTasks] = useState<any[]>([]);

  useEffect(() => {
    const fetchFeatured = async () => {
      const { data } = await supabase.from("tasks").select("*").order("created_at", { ascending: false }).limit(5);
      if (data) setFeaturedTasks(data);
    };
    fetchFeatured();
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* HERO */}
      <section className="relative bg-background">
        <div className="container mx-auto px-4 py-24 md:py-36">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div {...fadeUp(0)} className="mb-6 inline-block rounded-full border-2 border-foreground bg-primary/10 px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-widest text-primary">
              🇵🇰 Pakistan's #1 Student Marketplace
            </motion.div>
            <motion.h1 {...fadeUp(0.15)} className="mb-6 font-heading text-5xl font-extrabold leading-[1.05] text-foreground md:text-7xl">
              Pakistan Ka Apna<br />
              <span className="text-primary">Skill Bazaar</span>
            </motion.h1>
            <motion.p {...fadeUp(0.3)} className="mx-auto mb-10 max-w-md font-body text-lg leading-relaxed text-muted-foreground">
              Post tasks. Sell notes. Learn from peers. All in PKR.
            </motion.p>
            <motion.div {...fadeUp(0.45)} className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/post-task"
                className="rounded-md border-2 border-foreground bg-primary px-8 py-3.5 font-heading text-sm font-bold uppercase tracking-wide text-primary-foreground shadow-[4px_4px_0_0_hsl(var(--foreground))] transition-transform hover:scale-105">
                POST A TASK
              </Link>
              <Link to="/browse"
                className="rounded-md border-2 border-foreground bg-background px-8 py-3.5 font-heading text-sm font-bold uppercase tracking-wide text-foreground shadow-[4px_4px_0_0_hsl(var(--foreground))] transition-transform hover:scale-105">
                BROWSE TASKS
              </Link>
            </motion.div>

            <motion.div {...fadeUp(0.6)} className="mt-16 flex flex-wrap items-center justify-center gap-3">
              {floatingCards.map((card, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -3 }}
                  className="rounded-md border-2 border-foreground bg-card px-4 py-2.5 font-body text-sm font-medium shadow-[3px_3px_0_0_hsl(var(--foreground))]"
                >
                  {card.text}
                </motion.div>
              ))}
            </motion.div>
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
      <section className="bg-background grain-overlay py-20">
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

      {/* GUIDELINES */}
      <section id="guidelines" className="bg-background grain-overlay py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-4 text-center font-heading text-3xl font-extrabold md:text-4xl">Guidelines & Rules</h2>
          <p className="mb-12 text-center font-body text-muted-foreground">Follow these to keep HunarHub safe and fair for everyone</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {guidelines.map((g, i) => (
              <motion.div key={i} whileHover={{ y: -3 }}
                className="rounded-md border-2 border-foreground bg-card p-6 shadow-[3px_3px_0_0_hsl(var(--foreground))]">
                <h3 className="mb-2 font-heading text-base font-bold">{g.title}</h3>
                <p className="font-body text-sm text-muted-foreground">{g.desc}</p>
              </motion.div>
            ))}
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
            {featuredTasks.map((task, i) => (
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
