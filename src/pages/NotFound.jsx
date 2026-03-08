import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="mb-2 font-heading text-6xl font-extrabold">404</h1>
      <p className="mb-6 font-body text-lg text-muted-foreground">Yeh page nahi mila — wapas chalo!</p>
      <Link to="/" className="rounded-md border-2 border-foreground bg-primary px-6 py-3 font-heading text-sm font-bold uppercase text-primary-foreground hover:scale-105 transition-transform">
        GO HOME
      </Link>
    </motion.div>
  );
}
