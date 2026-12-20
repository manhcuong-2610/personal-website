export interface Course {
  vi?: { title: string; institution: string; role: string; description: string };
  title: string;
  institution: string;
  period: string;
  role: string;
  description: string;
  materials: { label: string; vi?: string; path: string }[];
}

export const courses: Course[] = [];
