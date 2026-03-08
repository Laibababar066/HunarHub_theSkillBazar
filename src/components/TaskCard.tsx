import { motion } from "framer-motion";
import type { Task } from "@/data/tasks";
import { Clock, Users } from "lucide-react";
import { Link } from "react-router-dom";

const categoryColors: Record<string, string> = {
  Design: "bg-pink-200 text-pink-900",
  Development: "bg-blue-200 text-blue-900",
  Writing: "bg-yellow-200 text-yellow-900",
  "Data Entry": "bg-green-200 text-green-900",
  Notes: "bg-purple-200 text-purple-900",
  Tutoring: "bg-teal-200 text-teal-900",
  "Video Editing": "bg-red-200 text-red-900",
  "Social Media": "bg-orange-200 text-orange-900",
};

export default function TaskCard({ task, index = 0 }: { task: Task; index?: number }) {
  const isUrgent = task.deadline === "Today" || task.deadline.includes("1 day");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col rounded-md border-2 border-foreground bg-card p-5 shadow-[4px_4px_0_0_hsl(var(--foreground))] transition-shadow hover:shadow-[6px_6px_0_0_hsl(var(--primary))]"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className={`rounded-full px-3 py-0.5 font-body text-xs font-semibold ${categoryColors[task.category] || "bg-muted text-foreground"}`}>
          {task.category}
        </span>
        {isUrgent && (
          <span className="rounded-full bg-destructive px-2 py-0.5 font-body text-xs font-bold text-destructive-foreground">
            URGENT
          </span>
        )}
      </div>

      <h3 className="mb-2 font-heading text-lg font-bold leading-tight">{task.title}</h3>
      <p className="mb-4 line-clamp-2 font-body text-sm text-muted-foreground">{task.description}</p>

      <div className="mt-auto flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="font-heading text-xl font-extrabold text-accent">Rs. {task.budget.toLocaleString()}</span>
          <span className="flex items-center gap-1 font-body text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" />
            {task.deadline}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-foreground bg-primary font-heading text-xs font-bold text-primary-foreground">
              {task.poster?.[0] || "?"}
            </div>
            <div className="font-body text-xs">
              <span className="font-semibold">{task.poster}</span>
              <span className="ml-1 text-muted-foreground">· {task.university}</span>
            </div>
          </div>
          <span className="flex items-center gap-1 font-body text-xs text-muted-foreground">
            <Users className="h-3.5 w-3.5" /> {task.applicants}
          </span>
        </div>

        <Link
          to={`/browse?task=${task.id}`}
          className="mt-1 block rounded-md border-2 border-foreground bg-secondary py-2 text-center font-heading text-xs font-bold uppercase tracking-wide text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          VIEW TASK
        </Link>
      </div>
    </motion.div>
  );
}
