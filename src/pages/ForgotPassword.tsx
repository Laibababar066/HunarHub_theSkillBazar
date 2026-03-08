import { useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const navigate = useNavigate();

  const inputClass = "w-full rounded-md border-2 border-foreground bg-card px-4 py-3 font-body text-sm shadow-[3px_3px_0_0_hsl(var(--foreground))] focus:outline-none focus:ring-2 focus:ring-primary";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) { toast.error("Enter your email"); return; }
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) toast.error(error.message);
    else setSent(true);
    setLoading(false);
  };

  if (sent) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="max-w-md text-center">
          <div className="mb-4 text-5xl">📧</div>
          <h1 className="mb-2 font-heading text-2xl font-extrabold">Check Your Email</h1>
          <p className="font-body text-muted-foreground">We've sent a password reset link to <strong>{email}</strong></p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <h1 className="mb-2 text-center font-heading text-3xl font-extrabold">Forgot Password</h1>
        <p className="mb-8 text-center font-body text-muted-foreground">Enter your email to receive a reset link</p>
        <form onSubmit={handleSubmit} className="space-y-5">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com" className={inputClass} />
          <button type="submit" disabled={loading}
            className="w-full rounded-md border-2 border-foreground bg-primary py-3 font-heading text-sm font-bold uppercase text-primary-foreground shadow-[4px_4px_0_0_hsl(var(--foreground))] transition-transform hover:scale-[1.02] disabled:opacity-50">
            {loading ? "Sending..." : "SEND RESET LINK"}
          </button>
        </form>
      </div>
    </motion.div>
  );
}
