import { useState } from "react";
import { motion } from "framer-motion";
import { categories } from "@/data/tasks.js";
import { toast } from "sonner";
import { Sparkles } from "lucide-react";

export default function PostTask() {
  const [form, setForm] = useState({
    title: "", category: "", description: "", budget: "", deadline: "", university: "", contact: "WhatsApp",
  });
  const [geminiKey, setGeminiKey] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSuggest = async () => {
    if (!geminiKey) { toast.error("Enter your Gemini API key first"); return; }
    if (!form.title || !form.category) { toast.error("Enter task title and category first"); return; }
    setLoading(true);
    setSuggestion("");
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: `A student in Pakistan wants to post this freelance task: "${form.title}" in category "${form.category}". Suggest a fair price range in Pakistani Rupees for this micro-task. Give a short 1-line answer like 'Rs. 500 – Rs. 1,500 is fair for this task.'` }]
          }]
        }),
      });
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Could not get suggestion";
      setSuggestion(text);
    } catch {
      setSuggestion("Error getting suggestion. Check your API key.");
    }
    setLoading(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.category || !form.description || !form.budget) {
      toast.error("Please fill all required fields"); return;
    }
    toast.success("Task posted! Students will apply soon 🎉");
    setForm({ title: "", category: "", description: "", budget: "", deadline: "", university: "", contact: "WhatsApp" });
    setSuggestion("");
  };

  const inputClass = "w-full rounded-md border-2 border-foreground bg-card px-4 py-3 font-body text-sm shadow-[3px_3px_0_0_hsl(var(--foreground))] focus:outline-none focus:ring-2 focus:ring-primary";

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen bg-background">
      <div className="container mx-auto max-w-2xl px-4 py-12">
        <h1 className="mb-2 font-heading text-3xl font-extrabold md:text-4xl">Post Apna Task</h1>
        <p className="mb-8 font-body text-muted-foreground">Fill in the details — students will apply within hours</p>

        {/* Gemini key */}
        <div className="mb-8 rounded-md border-2 border-dashed border-muted-foreground/30 bg-muted/50 p-4">
          <label className="mb-1 block font-body text-xs font-semibold uppercase text-muted-foreground">Gemini API Key (for AI price suggestions)</label>
          <input type="password" value={geminiKey} onChange={(e) => setGeminiKey(e.target.value)}
            placeholder="Enter your Gemini API key" className={inputClass} />
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="mb-1 block font-heading text-sm font-bold uppercase">Task Title *</label>
            <input type="text" value={form.title} onChange={(e) => update("title", e.target.value)}
              placeholder="e.g. Design a logo for my startup" className={inputClass} />
          </div>

          <div>
            <label className="mb-1 block font-heading text-sm font-bold uppercase">Category *</label>
            <select value={form.category} onChange={(e) => update("category", e.target.value)} className={inputClass}>
              <option value="">Select category</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="mb-1 block font-heading text-sm font-bold uppercase">Description *</label>
            <textarea value={form.description} onChange={(e) => update("description", e.target.value)}
              placeholder="Describe exactly what you need, be specific" rows={4} className={inputClass} />
          </div>

          <div>
            <label className="mb-1 block font-heading text-sm font-bold uppercase">Budget in PKR *</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-body text-sm font-semibold text-muted-foreground">Rs.</span>
              <input type="number" value={form.budget} onChange={(e) => update("budget", e.target.value)}
                placeholder="500" className={`${inputClass} pl-12`} />
            </div>

            {/* AI suggestion */}
            <button type="button" onClick={handleSuggest} disabled={loading}
              className="mt-3 flex items-center gap-2 rounded-md border-2 border-foreground bg-card px-4 py-2 font-heading text-xs font-bold uppercase transition-transform hover:scale-105 disabled:opacity-50">
              <Sparkles className="h-4 w-4 text-primary" />
              {loading ? "Thinking..." : "💡 Suggest Fair Price"}
            </button>
            {suggestion && (
              <div className="mt-3 rounded-md border-2 border-primary bg-primary/10 p-3 font-body text-sm">{suggestion}</div>
            )}
          </div>

          <div>
            <label className="mb-1 block font-heading text-sm font-bold uppercase">Deadline</label>
            <input type="date" value={form.deadline} onChange={(e) => update("deadline", e.target.value)} className={inputClass} />
          </div>

          <div>
            <label className="mb-1 block font-heading text-sm font-bold uppercase">Your University</label>
            <input type="text" value={form.university} onChange={(e) => update("university", e.target.value)}
              placeholder="e.g. FAST, LUMS, IBA, UET" className={inputClass} />
          </div>

          <div>
            <label className="mb-1 block font-heading text-sm font-bold uppercase">Contact Preference</label>
            <div className="flex gap-4 mt-2">
              {["WhatsApp", "In-App Chat", "Email"].map((opt) => (
                <label key={opt} className="flex cursor-pointer items-center gap-2 font-body text-sm">
                  <input type="radio" name="contact" checked={form.contact === opt} onChange={() => update("contact", opt)}
                    className="accent-primary" />
                  {opt}
                </label>
              ))}
            </div>
          </div>

          <button type="submit"
            className="w-full rounded-md border-2 border-foreground bg-primary py-4 font-heading text-sm font-bold uppercase tracking-wide text-primary-foreground shadow-[4px_4px_0_0_hsl(var(--foreground))] transition-transform hover:scale-[1.02]">
            POST TASK — IT'S FREE
          </button>
        </form>
      </div>
    </motion.div>
  );
}
