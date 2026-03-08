export interface Task {
  id: number;
  title: string;
  description: string;
  category: string;
  budget: number;
  deadline: string;
  university: string;
  applicants: number;
  poster: string;
  status?: "Active" | "In Progress" | "Completed";
}

export const sampleTasks: Task[] = [
  { id: 1, title: "Design a logo for my clothing brand", description: "Need a modern, minimalist logo for a streetwear clothing brand targeting young Pakistanis.", category: "Design", budget: 1500, deadline: "2 days", university: "LUMS", applicants: 4, poster: "Fatima K.", status: "Active" },
  { id: 2, title: "CS101 FAST University Notes needed", description: "Looking for complete CS101 Introduction to Computing notes from FAST Islamabad.", category: "Notes", budget: 300, deadline: "1 week", university: "FAST", applicants: 2, poster: "Hamza R.", status: "Active" },
  { id: 3, title: "Data entry — 200 rows Excel", description: "Simple data entry task. Copy data from PDF to Excel spreadsheet, 200 rows.", category: "Data Entry", budget: 800, deadline: "3 days", university: "IBA", applicants: 7, poster: "Aisha M.", status: "In Progress" },
  { id: 4, title: "Edit a 5 min YouTube video", description: "Need cinematic editing with transitions, background music, and color grading.", category: "Video Editing", budget: 2000, deadline: "4 days", university: "UET", applicants: 3, poster: "Omar S.", status: "Active" },
  { id: 5, title: "Write 3 Instagram captions for a bakery", description: "Creative, catchy captions for a home bakery Instagram page. Bilingual Urdu/English.", category: "Writing", budget: 500, deadline: "Today", university: "BNU", applicants: 9, poster: "Sara A.", status: "Completed" },
  { id: 6, title: "Translate 2 pages Urdu to English", description: "Academic document translation. Must be accurate and formal tone.", category: "Writing", budget: 600, deadline: "2 days", university: "PU", applicants: 1, poster: "Bilal H.", status: "Active" },
  { id: 7, title: "Build a portfolio website in React", description: "Simple single-page portfolio with about, projects, and contact sections.", category: "Development", budget: 3000, deadline: "1 week", university: "NUST", applicants: 5, poster: "Zain T.", status: "In Progress" },
  { id: 8, title: "Social media management for 1 week", description: "Handle Instagram and Facebook posts for a student-run cafe.", category: "Social Media", budget: 1200, deadline: "This week", university: "COMSATS", applicants: 3, poster: "Mehak N.", status: "Active" },
];

export const categories = [
  "Design", "Development", "Writing", "Data Entry", "Notes", "Tutoring", "Video Editing", "Social Media"
];
