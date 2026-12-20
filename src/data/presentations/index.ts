import { codeEntries } from '../code';

export interface Presentation {
  title: string;
  event: string;
  date: string;
  description: string;
  eventUrl?: string;
  slides: string;
  video: string;
  code?: string;
  vi?: {
    title: string;
    event: string;
    description: string;
  };
}

export const presentations: Presentation[] = [
  {
    title: 'Academic Colloquium',
    event: 'School of Mathematics, University of Edinburgh',
    date: '2025-12',
    description: '',
    eventUrl: 'https://blogs.ed.ac.uk/pgrmath/pg-colloquium/',
    slides: 'files/presentations/Dissertation.pdf',
    video: '',
    code: `code/${codeEntries[0].slug}/`,

    vi: {
      title: 'Hội thảo học thuật',
      event: 'Khoa Toán học, Đại học Edinburgh',
      description: '',
    },
  },
];
