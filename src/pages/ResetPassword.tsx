import { useState } from "react";
import { motion } from "framer-motion";
import { updatePassword } from "@/lib/storage";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  const inputClass = "w-full rounded-md border-2 border-foreground bg-card px-4 py-3 font-body text-sm shadow-[3px_3px_0_0_hsl(var(--foreground))] focus:outline-none focus:ring-2 focus:ring-primary";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) { toast.error("Password must be at least 6 characters"); return; }
    if (password !== confirm) { toast.error("Passwords don't match"); return; }
    if (!user) { toast.error("You must be logged in"); return; }

    setLoading(true);
    const { error } = updatePassword(user.id, password);
    if (error) toast.error(error);
    else {
      toast.success("Password updated! 🎉");
      navigate("/dashboard");
    }
    setLoading(false);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <h1 className="mb-2 text-center font-heading text-3xl font-extrabold">Set New Password</h1>
        <p className="mb-8 text-center font-body text-muted-foreground">Choose a strong password for your account</p>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-1 block font-heading text-sm font-bold uppercase">New Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" className={inputClass} />
          </div>
          <div>
            <label className="mb-1 block font-heading text-sm font-bold uppercase">Confirm Password</label>
            <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)}
              placeholder="••••••••" className={inputClass} />
          </div>
          <button type="submit" disabled={loading}
            className="w-full rounded-md border-2 border-foreground bg-primary py-3 font-heading text-sm font-bold uppercase text-primary-foreground shadow-[4px_4px_0_0_hsl(var(--foreground))] transition-transform hover:scale-[1.02] disabled:opacity-50">
            {loading ? "Updating..." : "UPDATE PASSWORD"}
          </button>
        </form>
      </div>
    </motion.div>
  );
}
