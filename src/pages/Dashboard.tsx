import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { sampleTasks } from "@/data/tasks";
import { sampleNotes } from "@/data/notes";
import { Star, Edit, Bookmark } from "lucide-react";

const statusColors = {
  Active: "bg-blue-200 text-blue-900",
  "In Progress": "bg-orange-200 text-orange-900",
  Completed: "bg-green-200 text-green-900",
};

const tabs = ["My Tasks", "My Notes", "Earnings", "Saved Tasks"];

const transactions = [
  { date: "Mar 5, 2025", name: "Logo design for Ali's brand", amount: 1500, status: "Completed" },
  { date: "Mar 3, 2025", name: "CS101 Notes sale", amount: 200, status: "Completed" },
  { date: "Mar 1, 2025", name: "Data entry project", amount: 800, status: "Pending" },
  { date: "Feb 28, 2025", name: "Calculus notes sale", amount: 150, status: "Completed" },
  { date: "Feb 25, 2025", name: "Video editing gig", amount: 2000, status: "Withdrawn" },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("My Tasks");

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Profile Sidebar */}
          <aside className="w-full shrink-0 lg:sticky lg:top-24 lg:w-72 lg:self-start">
            <div className="rounded-md border-2 border-foreground bg-card p-6 shadow-[4px_4px_0_0_hsl(var(--foreground))]">
              <div className="mb-4 flex flex-col items-center text-center">
                <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-full border-2 border-foreground bg-primary font-heading text-2xl font-extrabold text-primary-foreground">
                  AH
                </div>
                <h2 className="font-heading text-xl font-bold">Ali Hassan</h2>
                <p className="font-body text-sm text-muted-foreground">FAST Islamabad</p>
                <p className="font-body text-xs text-muted-foreground">Member since March 2025</p>
                <div className="mt-2 flex items-center gap-1">
                  <Star className="h-4 w-4 fill-primary text-primary" />
                  <span className="font-heading text-sm font-bold">4.8</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-border pt-4">
                {[
                  { label: "Tasks Posted", val: "12" },
                  { label: "Completed", val: "8" },
                  { label: "Notes Sold", val: "5" },
                  { label: "Earned", val: "Rs. 14,500" },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="font-heading text-lg font-extrabold">{s.val}</div>
                    <div className="font-body text-xs text-muted-foreground">{s.label}</div>
                  </div>
                ))}
              </div>

              <button onClick={() => navigate("/edit-profile")} className="mt-4 flex w-full items-center justify-center gap-2 rounded-md border-2 border-foreground bg-muted py-2 font-heading text-xs font-bold uppercase transition-colors hover:bg-primary hover:text-primary-foreground">
                <Edit className="h-3.5 w-3.5" /> Edit Profile
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Tabs */}
            <div className="mb-6 flex gap-1 overflow-x-auto border-b-2 border-foreground" style={{ scrollbarWidth: "none" }}>
              {tabs.map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`whitespace-nowrap border-b-3 px-5 py-3 font-heading text-sm font-bold uppercase transition-colors ${
                    activeTab === tab ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}>
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === "My Tasks" && (
              <div className="space-y-3">
                {sampleTasks.map((task) => (
                  <div key={task.id} className="flex flex-col gap-3 rounded-md border-2 border-foreground bg-card p-4 shadow-[2px_2px_0_0_hsl(var(--foreground))] sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex-1">
                      <h3 className="font-heading text-sm font-bold">{task.title}</h3>
                      <p className="font-body text-xs text-muted-foreground">Rs. {task.budget.toLocaleString()} · {task.applicants} applicants</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`rounded-full px-3 py-0.5 font-body text-xs font-semibold ${statusColors[task.status] || "bg-muted text-foreground"}`}>
                        {task.status}
                      </span>
                      <button className="rounded-md border-2 border-foreground bg-muted px-3 py-1 font-heading text-xs font-bold uppercase hover:bg-primary hover:text-primary-foreground">
                        View
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "My Notes" && (
              <div>
                <button className="mb-6 rounded-md border-2 border-foreground bg-primary px-5 py-2 font-heading text-sm font-bold uppercase text-primary-foreground shadow-[3px_3px_0_0_hsl(var(--foreground))] transition-transform hover:scale-105">
                  UPLOAD NEW NOTES
                </button>
                <div className="grid gap-4 sm:grid-cols-2">
                  {sampleNotes.slice(0, 4).map((note) => (
                    <div key={note.id} className="rounded-md border-2 border-foreground bg-card p-4 shadow-[2px_2px_0_0_hsl(var(--foreground))]">
                      <h3 className="font-heading text-sm font-bold">{note.title}</h3>
                      <p className="font-body text-xs text-muted-foreground">{note.university} · {note.pages} pages</p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="font-body text-xs text-muted-foreground">{note.sales} sales</span>
                        <span className="font-heading text-sm font-bold text-accent">Rs. {note.earned?.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "Earnings" && (
              <div>
                <div className="mb-8 grid gap-4 sm:grid-cols-3">
                  {[
                    { label: "Total Earned", val: "Rs. 14,500", color: "text-accent" },
                    { label: "Pending", val: "Rs. 2,300", color: "text-primary" },
                    { label: "Withdrawn", val: "Rs. 12,200", color: "text-foreground" },
                  ].map((s) => (
                    <div key={s.label} className="rounded-md border-2 border-foreground bg-card p-5 text-center shadow-[3px_3px_0_0_hsl(var(--foreground))]">
                      <div className={`font-heading text-2xl font-extrabold ${s.color}`}>{s.val}</div>
                      <div className="mt-1 font-body text-xs font-semibold uppercase text-muted-foreground">{s.label}</div>
                    </div>
                  ))}
                </div>

                <h3 className="mb-4 font-heading text-lg font-bold">Transaction History</h3>
                <div className="space-y-2">
                  {transactions.map((t, i) => (
                    <div key={i} className="flex flex-col gap-2 rounded-md border-2 border-foreground bg-card p-4 shadow-[2px_2px_0_0_hsl(var(--foreground))] sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h4 className="font-heading text-sm font-bold">{t.name}</h4>
                        <p className="font-body text-xs text-muted-foreground">{t.date}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-heading text-sm font-bold">Rs. {t.amount.toLocaleString()}</span>
                        <span className={`rounded-full px-3 py-0.5 font-body text-xs font-semibold ${statusColors[t.status] || "bg-muted text-foreground"}`}>
                          {t.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "Saved Tasks" && (
              <div>
                {sampleTasks.slice(0, 3).map((task) => (
                  <div key={task.id} className="mb-3 flex flex-col gap-3 rounded-md border-2 border-foreground bg-card p-4 shadow-[2px_2px_0_0_hsl(var(--foreground))] sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex-1">
                      <h3 className="font-heading text-sm font-bold">{task.title}</h3>
                      <p className="font-body text-xs text-muted-foreground">Rs. {task.budget.toLocaleString()} · {task.university}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bookmark className="h-4 w-4 fill-primary text-primary" />
                      <button className="rounded-md border-2 border-foreground bg-muted px-3 py-1 font-heading text-xs font-bold uppercase hover:bg-primary hover:text-primary-foreground">
                        View
                      </button>
                    </div>
                  </div>
                ))}
                {sampleTasks.length === 0 && (
                  <div className="py-20 text-center">
                    <div className="mb-4 text-6xl">📌</div>
                    <h3 className="font-heading text-2xl font-bold">Abhi koi saved task nahi</h3>
                    <p className="font-body text-muted-foreground">Browse tasks aur save karo!</p>
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
      </div>
    </motion.div>
  );
}
