export interface Post {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  paragraphs: string[];
  vi?: { title: string; excerpt: string; paragraphs: string[] };
}
export interface Topic {
  order?: number;
  color?: 'blue' | 'teal' | 'amber' | 'violet';
  slug: string;
  title: string;
  description: string;
  posts: Post[];
  vi?: { title: string; description: string };
}
