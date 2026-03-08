export interface Note {
  id: number;
  title: string;
  university: string;
  pages: number;
  price: number;
  rating: number;
  reviews: number;
  category: string;
  sales?: number;
  earned?: number;
}

export const sampleNotes: Note[] = [
  { id: 1, title: "CS101 Complete Notes", university: "FAST", pages: 62, price: 200, rating: 4.9, reviews: 41, category: "CS & IT", sales: 41, earned: 8200 },
  { id: 2, title: "Calculus Past Papers 5 Years", university: "UET Lahore", pages: 34, price: 150, rating: 4.7, reviews: 28, category: "Engineering", sales: 28, earned: 4200 },
  { id: 3, title: "Financial Accounting Solved", university: "IBA Karachi", pages: 88, price: 350, rating: 4.8, reviews: 19, category: "Business", sales: 19, earned: 6650 },
  { id: 4, title: "Anatomy Notes MBBS Year 1", university: "AIMC", pages: 120, price: 500, rating: 5.0, reviews: 33, category: "Medical", sales: 33, earned: 16500 },
  { id: 5, title: "OOP Java Complete Guide", university: "NUST", pages: 74, price: 250, rating: 4.6, reviews: 15, category: "CS & IT", sales: 15, earned: 3750 },
  { id: 6, title: "Marketing Management Notes", university: "LUMS", pages: 55, price: 300, rating: 4.9, reviews: 22, category: "Business", sales: 22, earned: 6600 },
];

export const noteCategories = ["All", "Engineering", "Medical", "CS & IT", "Business", "Arts", "Past Papers", "Solved Assignments"];
