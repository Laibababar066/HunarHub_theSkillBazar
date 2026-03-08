import { motion } from "framer-motion";
import type { Note } from "@/data/notes";
import { Star, FileText } from "lucide-react";

export default function NoteCard({ note, index = 0 }: { note: Note; index?: number }) {
  const initials = note.title.split(" ").slice(0, 2).map(w => w[0]).join("");
  const bgColors = ["bg-primary", "bg-accent", "bg-destructive", "bg-secondary"];
  const bgColor = bgColors[note.id % bgColors.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -4 }}
      className="group flex flex-col rounded-md border-2 border-foreground bg-card shadow-[4px_4px_0_0_hsl(var(--foreground))] transition-shadow hover:shadow-[6px_6px_0_0_hsl(var(--primary))]"
    >
      <div className={`flex h-32 items-center justify-center ${bgColor} border-b-2 border-foreground`}>
        <span className="font-heading text-4xl font-extrabold text-primary-foreground opacity-80">{initials}</span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="mb-1 font-heading text-base font-bold leading-tight">{note.title}</h3>
        <p className="mb-2 font-body text-xs text-muted-foreground">{note.university}</p>

        <div className="mb-3 flex items-center gap-3 font-body text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <FileText className="h-3.5 w-3.5" /> {note.pages} pages
          </span>
          <span className="rounded bg-muted px-1.5 py-0.5 font-semibold">PDF</span>
        </div>

        <div className="mb-3 flex items-center justify-between">
          <span className="font-heading text-lg font-extrabold text-accent">Rs. {note.price}</span>
          <span className="flex items-center gap-1 font-body text-xs">
            <Star className="h-3.5 w-3.5 fill-primary text-primary" />
            {note.rating} ({note.reviews})
          </span>
        </div>

        <button className="mt-auto rounded-md border-2 border-foreground bg-primary py-2 font-heading text-xs font-bold uppercase tracking-wide text-primary-foreground transition-transform hover:scale-105">
          BUY NOW
        </button>
      </div>
    </motion.div>
  );
}
