import type { Topic } from './types';

export const introduction = {
  en: 'This is where I collect notes, ideas, and insights from my studies and research ...',
  vi: 'Đây là nơi tôi ghi lại những kiến thức, ý tưởng và điều học được trong quá trình học tập, nghiên cứu ...',
};

const modules = import.meta.glob<{ default: Topic }>('./*/index.ts', { eager: true });
export const topics = Object.values(modules).map(module => module.default)
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.title.localeCompare(b.title));
export const posts = topics.flatMap(topic => topic.posts.map(post => ({
  ...post,
  slug: `${topic.slug}/${post.slug}`,
  category: topic.title,
  categoryVi: topic.vi?.title || topic.title,
}))).sort((a, b) => b.date.localeCompare(a.date));
