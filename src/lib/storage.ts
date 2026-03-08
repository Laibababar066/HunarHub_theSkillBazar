// localStorage helper for all data persistence

export interface UserProfile {
  id: string;
  user_id: string;
  display_name: string | null;
  bio: string | null;
  university: string | null;
  skills: string[];
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Task {
  id: string;
  user_id: string | null;
  title: string;
  description: string;
  category: string;
  budget: number;
  applicants: number;
  status: string;
  poster: string | null;
  deadline: string | null;
  university: string | null;
  contact: string | null;
  created_at: string;
  updated_at: string;
}

export interface LocalUser {
  id: string;
  email: string;
  password: string; // In a real app, hash this. For local demo only.
  created_at: string;
}

const KEYS = {
  users: "hunarhub_users",
  currentUser: "hunarhub_current_user",
  profiles: "hunarhub_profiles",
  tasks: "hunarhub_tasks",
};

function getItem<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function setItem(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ─── Auth ───
export function getUsers(): LocalUser[] {
  return getItem<LocalUser[]>(KEYS.users, []);
}

export function signUp(email: string, password: string): { user?: LocalUser; error?: string } {
  const users = getUsers();
  if (users.find((u) => u.email === email)) return { error: "Email already registered" };
  const user: LocalUser = { id: crypto.randomUUID(), email, password, created_at: new Date().toISOString() };
  users.push(user);
  setItem(KEYS.users, users);
  setItem(KEYS.currentUser, user);

  // Create default profile
  const profiles = getProfiles();
  profiles.push({
    id: crypto.randomUUID(),
    user_id: user.id,
    display_name: email.split("@")[0],
    bio: null,
    university: null,
    skills: [],
    avatar_url: null,
    created_at: user.created_at,
    updated_at: user.created_at,
  });
  setItem(KEYS.profiles, profiles);
  return { user };
}

export function signIn(email: string, password: string): { user?: LocalUser; error?: string } {
  const users = getUsers();
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) return { error: "Invalid email or password" };
  setItem(KEYS.currentUser, user);
  return { user };
}

export function signOut() {
  localStorage.removeItem(KEYS.currentUser);
}

export function getCurrentUser(): LocalUser | null {
  return getItem<LocalUser | null>(KEYS.currentUser, null);
}

export function updatePassword(userId: string, newPassword: string): { error?: string } {
  const users = getUsers();
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) return { error: "User not found" };
  users[idx].password = newPassword;
  setItem(KEYS.users, users);
  setItem(KEYS.currentUser, users[idx]);
  return {};
}

// ─── Profiles ───
export function getProfiles(): UserProfile[] {
  return getItem<UserProfile[]>(KEYS.profiles, []);
}

export function getProfileByUserId(userId: string): UserProfile | null {
  return getProfiles().find((p) => p.user_id === userId) || null;
}

export function updateProfile(userId: string, data: Partial<UserProfile>) {
  const profiles = getProfiles();
  const idx = profiles.findIndex((p) => p.user_id === userId);
  if (idx === -1) return { error: "Profile not found" };
  profiles[idx] = { ...profiles[idx], ...data, updated_at: new Date().toISOString() };
  setItem(KEYS.profiles, profiles);
  return { data: profiles[idx] };
}

// ─── Tasks ───
export function getTasks(): Task[] {
  return getItem<Task[]>(KEYS.tasks, []);
}

export function addTask(task: Omit<Task, "id" | "applicants" | "status" | "created_at" | "updated_at">): { data?: Task; error?: string } {
  const tasks = getTasks();
  const now = new Date().toISOString();
  const newTask: Task = {
    ...task,
    id: crypto.randomUUID(),
    applicants: 0,
    status: "Active",
    created_at: now,
    updated_at: now,
  };
  tasks.unshift(newTask);
  setItem(KEYS.tasks, tasks);
  return { data: newTask };
}
