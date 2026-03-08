import { Zap } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t-2 border-foreground bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <Link to="/" className="mb-3 flex items-center gap-1.5 font-heading text-xl font-extrabold">
              <Zap className="h-5 w-5 text-primary" />
              HunarHub
            </Link>
            <p className="font-body text-sm opacity-80">Pakistan ka apna skill bazaar. Students ke liye, students ke dwara.</p>
          </div>
          <div>
            <h4 className="mb-3 font-heading text-sm font-bold uppercase">Platform</h4>
            <div className="flex flex-col gap-2 font-body text-sm opacity-80">
              <Link to="/browse" className="hover:text-primary">Browse Tasks</Link>
              <Link to="/notes" className="hover:text-primary">Notes Market</Link>
              <Link to="/post-task" className="hover:text-primary">Post a Task</Link>
            </div>
          </div>
          <div>
            <h4 className="mb-3 font-heading text-sm font-bold uppercase">Company</h4>
            <div className="flex flex-col gap-2 font-body text-sm opacity-80">
              <a href="#" className="hover:text-primary">About</a>
              <a href="#" className="hover:text-primary">Contact</a>
              <a href="#" className="hover:text-primary">Privacy</a>
              <a href="#" className="hover:text-primary">Terms</a>
            </div>
          </div>
          <div>
            <h4 className="mb-3 font-heading text-sm font-bold uppercase">Connect</h4>
            <div className="flex gap-3">
              {["Instagram", "Twitter", "LinkedIn"].map((s) => (
                <a key={s} href="#" className="rounded-md border-2 border-current px-3 py-1 font-body text-xs font-semibold uppercase hover:bg-primary hover:text-primary-foreground">
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="flag-divider mt-8" />
        <p className="mt-4 text-center font-body text-sm opacity-70">
          Banaya Pakistan ke liye 🇵🇰
        </p>
      </div>
    </footer>
  );
}
