import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Camera, X, Plus } from "lucide-react";

export default function EditProfile() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);

  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [university, setUniversity] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (authLoading) return;
    if (!user) { navigate("/auth"); return; }

    const fetchProfile = async () => {
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", user.id)
        .single();

      if (data) {
        setDisplayName(data.display_name || "");
        setBio(data.bio || "");
        setUniversity(data.university || "");
        setSkills(data.skills || []);
        setAvatarUrl(data.avatar_url);
      }
      setLoading(false);
    };
    fetchProfile();
  }, [user, authLoading, navigate]);

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image must be under 2MB");
      return;
    }

    setUploading(true);
    const ext = file.name.split(".").pop();
    const path = `${user.id}/avatar.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(path, file, { upsert: true });

    if (uploadError) {
      toast.error("Failed to upload avatar");
      setUploading(false);
      return;
    }

    const { data: { publicUrl } } = supabase.storage
      .from("avatars")
      .getPublicUrl(path);

    setAvatarUrl(publicUrl + "?t=" + Date.now());
    setUploading(false);
    toast.success("Avatar uploaded!");
  };

  const addSkill = () => {
    const trimmed = newSkill.trim();
    if (!trimmed || skills.includes(trimmed) || skills.length >= 10) return;
    setSkills([...skills, trimmed]);
    setNewSkill("");
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  const handleSave = async () => {
    if (!user) return;
    if (!displayName.trim()) {
      toast.error("Display name is required");
      return;
    }

    setSaving(true);
    const { error } = await supabase
      .from("profiles")
      .update({
        display_name: displayName.trim(),
        bio: bio.trim() || null,
        university: university.trim() || null,
        skills,
        avatar_url: avatarUrl,
      })
      .eq("user_id", user.id);

    if (error) {
      toast.error("Failed to save profile");
    } else {
      toast.success("Profile updated! ✨");
    }
    setSaving(false);
  };

  const inputClass = "w-full rounded-md border-2 border-foreground bg-card px-4 py-3 font-body text-sm shadow-[3px_3px_0_0_hsl(var(--foreground))] focus:outline-none focus:ring-2 focus:ring-primary";

  if (authLoading || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="font-heading text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen bg-background">
      <div className="container mx-auto max-w-2xl px-4 py-12">
        <h1 className="mb-2 font-heading text-3xl font-extrabold md:text-4xl">Edit Profile</h1>
        <p className="mb-8 font-body text-muted-foreground">Update your info so others can find and trust you</p>

        <div className="space-y-6">
          {/* Avatar */}
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-foreground bg-muted shadow-[3px_3px_0_0_hsl(var(--foreground))]">
                {avatarUrl ? (
                  <img src={avatarUrl} alt="Avatar" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-heading text-2xl font-bold text-muted-foreground">
                    {displayName?.[0]?.toUpperCase() || "?"}
                  </div>
                )}
              </div>
              <button
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
                className="absolute -bottom-1 -right-1 rounded-full border-2 border-foreground bg-primary p-1.5 text-primary-foreground transition-transform hover:scale-110"
              >
                <Camera className="h-4 w-4" />
              </button>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
            </div>
            <div>
              <p className="font-heading text-sm font-bold">Profile Photo</p>
              <p className="font-body text-xs text-muted-foreground">
                {uploading ? "Uploading..." : "JPG, PNG under 2MB"}
              </p>
            </div>
          </div>

          {/* Display Name */}
          <div>
            <label className="mb-1 block font-heading text-sm font-bold uppercase">Display Name *</label>
            <input type="text" value={displayName} onChange={(e) => setDisplayName(e.target.value)}
              placeholder="e.g. Ahmed Khan" className={inputClass} maxLength={100} />
          </div>

          {/* Bio */}
          <div>
            <label className="mb-1 block font-heading text-sm font-bold uppercase">Bio</label>
            <textarea value={bio} onChange={(e) => setBio(e.target.value)}
              placeholder="Tell others about yourself — what you're good at, what you're studying..."
              rows={3} className={inputClass} maxLength={500} />
            <p className="mt-1 text-right font-body text-xs text-muted-foreground">{bio.length}/500</p>
          </div>

          {/* University */}
          <div>
            <label className="mb-1 block font-heading text-sm font-bold uppercase">University</label>
            <input type="text" value={university} onChange={(e) => setUniversity(e.target.value)}
              placeholder="e.g. FAST, LUMS, NUST" className={inputClass} maxLength={100} />
          </div>

          {/* Skills */}
          <div>
            <label className="mb-1 block font-heading text-sm font-bold uppercase">Skills (up to 10)</label>
            <div className="mb-3 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill} className="flex items-center gap-1 rounded-md border-2 border-foreground bg-primary/10 px-3 py-1 font-body text-sm">
                  {skill}
                  <button onClick={() => removeSkill(skill)} className="text-muted-foreground hover:text-foreground">
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input type="text" value={newSkill} onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
                placeholder="e.g. Figma, React, Writing" className={inputClass} maxLength={50} />
              <button onClick={addSkill} disabled={!newSkill.trim() || skills.length >= 10}
                className="rounded-md border-2 border-foreground bg-card px-4 py-3 transition-transform hover:scale-105 disabled:opacity-50">
                <Plus className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Save */}
          <button onClick={handleSave} disabled={saving}
            className="w-full rounded-md border-2 border-foreground bg-primary py-4 font-heading text-sm font-bold uppercase tracking-wide text-primary-foreground shadow-[4px_4px_0_0_hsl(var(--foreground))] transition-transform hover:scale-[1.02] disabled:opacity-50">
            {saving ? "SAVING..." : "SAVE PROFILE"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
