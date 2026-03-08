import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { categories } from "@/data/tasks";
import TaskCard from "@/components/TaskCard";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const deadlineOptions = ["All", "Today", "This Week", "This Month"];
const sortOptions = [
  { label: "Newest", value: "newest" },
  { label: "Budget High→Low", value: "budget-desc" },
  { label: "Budget Low→High", value: "budget-asc" },
  { label: "Most Applied", value: "applicants" },
];

export default function BrowseTasks() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [budgetRange, setBudgetRange] = useState([100, 50000]);
  const [deadline, setDeadline] = useState("All");
  const [sort, setSort] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const fetchTasks = async () => {
      const { data, error } = await supabase.from("tasks").select("*").order("created_at", { ascending: false });
      if (data) setTasks(data);
      if (error) console.error(error);
      setLoading(false);
    };
    fetchTasks();
  }, []);

  const toggleCat = (cat: string) => {
    setSelectedCats((prev) => prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]);
  };

  const filtered = useMemo(() => {
    let results = [...tasks];

    if (query) {
      const q = query.toLowerCase();
      results = results.filter((t) =>
        t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
      );
    }

    if (selectedCats.length > 0) {
      results = results.filter((t) => selectedCats.includes(t.category));
    }
    results = results.filter((t) => t.budget >= budgetRange[0] && t.budget <= budgetRange[1]);

    if (deadline === "Today") results = results.filter((t) => t.deadline === "Today");
    else if (deadline === "This Week") results = results.filter((t) => t.deadline?.includes("day") || t.deadline === "Today" || t.deadline?.includes("week"));

    if (sort === "budget-desc") results.sort((a, b) => b.budget - a.budget);
    else if (sort === "budget-asc") results.sort((a, b) => a.budget - b.budget);
    else if (sort === "applicants") results.sort((a, b) => b.applicants - a.applicants);

    return results;
  }, [query, selectedCats, budgetRange, deadline, sort, tasks]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <input type="text" value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tasks e.g. 'Figma logo' or 'FAST notes'"
            className="w-full rounded-md border-2 border-foreground bg-card py-3 pl-12 pr-4 font-body text-sm shadow-[3px_3px_0_0_hsl(var(--foreground))] focus:outline-none focus:ring-2 focus:ring-primary" />
        </div>

        {/* Mobile filter toggle */}
        <button onClick={() => setShowFilters(!showFilters)}
          className="mb-4 flex items-center gap-2 rounded-md border-2 border-foreground bg-card px-4 py-2 font-heading text-sm font-bold uppercase md:hidden">
          <SlidersHorizontal className="h-4 w-4" /> Filters
        </button>

        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className={`${showFilters ? "block" : "hidden"} w-full shrink-0 md:block md:w-64`}>
            <div className="sticky top-24 rounded-md border-2 border-foreground bg-card p-5 shadow-[3px_3px_0_0_hsl(var(--foreground))]">
              <div className="mb-4 flex items-center justify-between md:hidden">
                <span className="font-heading text-sm font-bold uppercase">Filters</span>
                <button onClick={() => setShowFilters(false)}><X className="h-5 w-5" /></button>
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="mb-3 font-heading text-sm font-bold uppercase">Category</h3>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <label key={cat} className="flex cursor-pointer items-center gap-2 font-body text-sm">
                        <input type="checkbox" checked={selectedCats.includes(cat)} onChange={() => toggleCat(cat)}
                          className="h-4 w-4 rounded border-foreground accent-primary" />
                        {cat}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-3 font-heading text-sm font-bold uppercase">Budget (PKR)</h3>
                  <div className="flex items-center gap-2 font-body text-sm">
                    <span>Rs. {budgetRange[0].toLocaleString()}</span>
                    <span>—</span>
                    <span>Rs. {budgetRange[1].toLocaleString()}</span>
                  </div>
                  <input type="range" min={100} max={50000} step={100} value={budgetRange[1]}
                    onChange={(e) => setBudgetRange([budgetRange[0], Number(e.target.value)])}
                    className="mt-2 w-full accent-primary" />
                </div>

                <div>
                  <h3 className="mb-3 font-heading text-sm font-bold uppercase">Deadline</h3>
                  <div className="space-y-2">
                    {deadlineOptions.map((d) => (
                      <label key={d} className="flex cursor-pointer items-center gap-2 font-body text-sm">
                        <input type="radio" name="deadline" checked={deadline === d} onChange={() => setDeadline(d)}
                          className="accent-primary" />
                        {d}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-3 font-heading text-sm font-bold uppercase">Sort By</h3>
                  <select value={sort} onChange={(e) => setSort(e.target.value)}
                    className="w-full rounded-md border-2 border-foreground bg-card px-3 py-2 font-body text-sm">
                    {sortOptions.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                  </select>
                </div>
              </div>
            </div>
          </aside>

          {/* Grid */}
          <main className="flex-1">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="font-heading text-lg">Loading tasks...</div>
              </div>
            ) : filtered.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((task, i) => <TaskCard key={task.id} task={task} index={i} />)}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="mb-4 text-6xl">🔍</div>
                <h3 className="mb-2 font-heading text-2xl font-bold">Koi task nahi mila</h3>
                <p className="mb-6 font-body text-muted-foreground">Post your own task — students will apply!</p>
                <a href="/post-task"
                  className="rounded-md border-2 border-foreground bg-primary px-6 py-3 font-heading text-sm font-bold uppercase text-primary-foreground hover:scale-105 transition-transform">
                  POST A TASK
                </a>
              </div>
            )}
          </main>
        </div>
      </div>
    </motion.div>
  );
}
