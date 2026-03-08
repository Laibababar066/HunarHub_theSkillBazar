import { useState } from "react";
import { motion } from "framer-motion";
import { sampleNotes, noteCategories } from "@/data/notes.js";
import NoteCard from "@/components/NoteCard.jsx";
import { Link } from "react-router-dom";

export default function NotesMarket() {
  const [activeTab, setActiveTab] = useState("All");

  const filtered = activeTab === "All" ? sampleNotes : sampleNotes.filter((n) => n.category === activeTab);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen bg-background">
      {/* Hero bar */}
      <section className="border-b-2 border-foreground bg-secondary grain-overlay">
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="mb-2 font-heading text-3xl font-extrabold md:text-4xl">📚 Buy & Sell Notes</h1>
          <p className="mb-6 font-body text-muted-foreground">Past papers, lecture notes, solved assignments — all in PKR</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/post-task"
              className="rounded-md border-2 border-foreground bg-primary px-6 py-3 font-heading text-sm font-bold uppercase text-primary-foreground shadow-[3px_3px_0_0_hsl(var(--foreground))] transition-transform hover:scale-105">
              SELL YOUR NOTES
            </Link>
            <button onClick={() => setActiveTab("All")}
              className="rounded-md border-2 border-foreground bg-card px-6 py-3 font-heading text-sm font-bold uppercase shadow-[3px_3px_0_0_hsl(var(--foreground))] transition-transform hover:scale-105">
              BROWSE ALL
            </button>
          </div>
        </div>
      </section>

      {/* Filter tabs */}
      <div className="border-b-2 border-foreground bg-background">
        <div className="container mx-auto flex gap-1 overflow-x-auto px-4 py-3" style={{ scrollbarWidth: "none" }}>
          {noteCategories.map((cat) => (
            <button key={cat} onClick={() => setActiveTab(cat)}
              className={`whitespace-nowrap rounded-md border-2 px-4 py-2 font-heading text-xs font-bold uppercase transition-all ${
                activeTab === cat
                  ? "border-foreground bg-primary text-primary-foreground"
                  : "border-transparent hover:border-foreground hover:bg-muted"
              }`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Notes Grid */}
      <section className="container mx-auto px-4 py-12">
        {filtered.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((note, i) => <NoteCard key={note.id} note={note} index={i} />)}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 text-6xl">📝</div>
            <h3 className="mb-2 font-heading text-2xl font-bold">Notes upload karo aur paise kamao!</h3>
            <p className="font-body text-muted-foreground">No notes in this category yet.</p>
          </div>
        )}
      </section>

      {/* Sell CTA */}
      <section className="border-t-2 border-foreground bg-secondary grain-overlay">
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="mb-3 font-heading text-3xl font-extrabold md:text-4xl">Apne notes becho, paise kamao 💸</h2>
          <p className="mb-8 font-body text-lg text-muted-foreground">Upload once, earn every time someone buys</p>
          <Link to="/post-task"
            className="rounded-md border-2 border-foreground bg-primary px-8 py-4 font-heading text-sm font-bold uppercase text-primary-foreground shadow-[4px_4px_0_0_hsl(var(--foreground))] transition-transform hover:scale-105">
            START SELLING
          </Link>
        </div>
      </section>
    </motion.div>
  );
}
