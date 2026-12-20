export interface Publication {
  id: string;
  title: string;
  vi?: { title: string; authors: string };
  authors: string;
  venue: string;
  year: string;
  volume: string;
  issue: string;
  date: string;
  doi: string;
  pdf: string;
  code: string;
  presentation: string;
  preprint: string;
  bibtex: string;
}

export const publications: Publication[] = [
  {
    id: 'crowdfunding-2025',
    title: 'Perceived risks of financial misconduct and fintech in crowdfunding of Vietnamese individual investors',
    authors: 'with Anh The Khuc, Phuong Thi Hoai Nguyen, and Ha Thu Le',
    vi: { title: 'Nhận thức về rủi ro sai phạm tài chính và công nghệ tài chính trong huy động vốn cộng đồng của nhà đầu tư cá nhân Việt Nam', authors: 'cùng Anh The Khuc, Phuong Thi Hoai Nguyen và Ha Thu Le' },
    venue: 'Emerging Markets Review',
    year: '2025',
    volume: '64',
    issue: '',
    date: '2025-01-01',
    doi: 'https://doi.org/10.1016/j.ememar.2024.101229',
    pdf: '',
    code: '',
    presentation: '',
    preprint: '',
    bibtex: '',
  },
  {
    id: 'access-to-credit-2024',
    title: 'Access to credit for real estate transactions in emerging markets - Empirical evidence from Vietnam',
    authors: 'with Khuc The Anh, Nguyen Ha Anh, Vu Hoang Anh, and Nguyen Quoc Tien',
    vi: { title: 'Tiếp cận tín dụng cho giao dịch bất động sản tại các thị trường mới nổi – Bằng chứng thực nghiệm từ Việt Nam', authors: 'cùng Khuc The Anh, Nguyen Ha Anh, Vu Hoang Anh và Nguyen Quoc Tien' },
    venue: 'Journal of International Economics and Management',
    year: '2024',
    volume: '24',
    issue: '1',
    date: '2024-03-01',
    doi: 'https://doi.org/10.38203/jiem.024.1.0081',
    pdf: '',
    code: '',
    presentation: '',
    preprint: '',
    bibtex: '',
  },
];