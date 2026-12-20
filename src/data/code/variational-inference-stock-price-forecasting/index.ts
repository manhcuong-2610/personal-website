
import { dissertations } from '../../dissertations';
import type { CodeEntry } from '..';

const entry: CodeEntry = {
  slug: 'variational-inference-stock-price-forecasting',
  title: dissertations[0].title,
  category: "Master's Dissertation",
  year: String(dissertations[0].year),

  description: "Python notebooks accompanying my master's dissertation.",

  tags: ['Python', 'Jupyter Notebook'],
  date: '2026-12-18',

  notebooks: [
    'files/code/variational-inference-stock-price-forecasting/final_BNN.ipynb',
    'files/code/variational-inference-stock-price-forecasting/final_SNN.ipynb',
  ],

  notebookTitles: {
    'final_BNN.ipynb': {
      en: 'Bayesian Neural Networks',
      vi: 'Mạng nơ-ron Bayes',
    },
    'final_SNN.ipynb': {
      en: 'Standard Neural Networks',
      vi: 'Mạng nơ-ron tiêu chuẩn',
    },
  },

  vi: {
    title: dissertations[0].vi!.title,
    category: 'Luận văn thạc sĩ',
    description: 'Các notebook Python đi kèm luận văn thạc sĩ của tôi.',
    tags: ['Python', 'Jupyter Notebook'],
  },
};

export default entry;
