export interface Dissertation {
  title: string;
  type: string;
  university: string;
  year: number;
  date: string;
  pdf?: string;
  code?: string;
  slides?: string;
  vi?: {
    title: string;
    type: string;
    university: string;
  };
}

export const dissertations: Dissertation[] = [
  {
    title: "Variational Inference for Hybrid Deep Learning Models in Stock Price Forecasting",
    type: "Master's Dissertation",
    university: 'Adam Smith Business School, University of Glasgow',
    year: 2025,
    date: '2025-08',
    pdf: 'files/dissertations/Dissertation.pdf',
    code: 'code/variational-inference-stock-price-forecasting/',
    slides: 'files/presentations/Dissertation.pdf',

    vi: {
      title: 'Suy luận biến phân cho các mô hình học sâu lai trong dự báo giá cổ phiếu',
      type: 'Luận văn thạc sĩ',
      university: 'Trường Kinh doanh Adam Smith, Đại học Glasgow',
    },
  },
];
