import { useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { toast } from "sonner";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().trim().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function Auth() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const navigate = useNavigate();

  const inputClass = "w-full rounded-md border-2 border-foreground bg-card px-4 py-3 font-body text-sm shadow-[3px_3px_0_0_hsl(var(--foreground))] focus:outline-none focus:ring-2 focus:ring-primary";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      toast.error(parsed.error.errors[0].message);
      return;
    }

    setLoading(true);
    if (isSignUp) {
      const { error } = await supabase.auth.signUp({
        email: parsed.data.email,
        password: parsed.data.password,
        options: { emailRedirectTo: window.location.origin },
      });
      if (error) toast.error(error.message);
      else toast.success("Account created! Check your email to verify.");
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email: parsed.data.email,
        password: parsed.data.password,
      });
      if (error) toast.error(error.message);
      else {
        toast.success("Welcome back! 🎉");
        navigate("/dashboard");
      }
    }
    setLoading(false);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <h1 className="mb-2 text-center font-heading text-3xl font-extrabold">
          {isSignUp ? "Join HunarHub" : "Welcome Back"}
        </h1>
        <p className="mb-8 text-center font-body text-muted-foreground">
          {isSignUp ? "Create your account and start earning" : "Log in to your account"}
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-1 block font-heading text-sm font-bold uppercase">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com" className={inputClass} />
          </div>
          <div>
            <label className="mb-1 block font-heading text-sm font-bold uppercase">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" className={inputClass} />
          </div>

          {!isSignUp && (
            <Link to="/forgot-password" className="block text-right font-body text-sm text-primary hover:underline">
              Forgot password?
            </Link>
          )}

          <button type="submit" disabled={loading}
            className="w-full rounded-md border-2 border-foreground bg-primary py-3 font-heading text-sm font-bold uppercase text-primary-foreground shadow-[4px_4px_0_0_hsl(var(--foreground))] transition-transform hover:scale-[1.02] disabled:opacity-50">
            {loading ? "Please wait..." : isSignUp ? "SIGN UP" : "LOG IN"}
          </button>
        </form>

        <p className="mt-6 text-center font-body text-sm text-muted-foreground">
          {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
          <button onClick={() => setIsSignUp(!isSignUp)} className="font-semibold text-primary hover:underline">
            {isSignUp ? "Log in" : "Sign up"}
          </button>
        </p>
      </div>
    </motion.div>
  );
}
