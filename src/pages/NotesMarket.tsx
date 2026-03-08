import { useState } from "react";
import { motion } from "framer-motion";
import { sampleNotes, noteCategories } from "@/data/notes";
import NoteCard from "@/components/NoteCard";
import { Link } from "react-router-dom";
import notesBg from "@/assets/notes-hero-bg.jpg";

export default function NotesMarket() {
  const [activeTab, setActiveTab] = useState("All");

  const filtered = activeTab === "All" ? sampleNotes : sampleNotes.filter((n) => n.category === activeTab);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <img src={notesBg} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-foreground/70" />
        <div className="relative container mx-auto px-4 py-20 text-center">
          <h1 className="mb-3 font-heading text-3xl font-extrabold text-background md:text-5xl">
            Buy & Sell Notes
          </h1>
          <p className="mb-8 font-body text-base text-background/80">
            Past papers, lecture notes, solved assignments — all in PKR
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/post-task"
              className="rounded-md bg-primary px-6 py-3 font-heading text-sm font-bold uppercase text-primary-foreground transition-transform hover:scale-105">
              Sell Your Notes
            </Link>
            <button onClick={() => setActiveTab("All")}
              className="rounded-md bg-background/20 px-6 py-3 font-heading text-sm font-bold uppercase text-background backdrop-blur transition-transform hover:scale-105 hover:bg-background/30">
              Browse All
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
