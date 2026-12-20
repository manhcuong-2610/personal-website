export const profile = {
  name: 'Manh Cuong', initials: 'Manh Cuong Nguyen', focus: '',
  introduction: `I am a PhD candidate in Economics at the <a href="https://www.ucd.ie/economics/" target="_blank" rel="noopener noreferrer">School of Economics</a>, <a href="https://www.ucd.ie/" target="_blank" rel="noopener noreferrer">University College Dublin</a>, under the supervision of <a href="https://eoghanoneill.com/" target="_blank" rel="noopener noreferrer">Dr. Eoghan O'Neill</a>. My research focuses on Bayesian methods in machine learning models.`,
  bio: `Before moving to Dublin, Ireland, I pursued my master's studies in Data Analytics in Glasgow, Scotland, from 2024 to 2025. I subsequently returned to Vietnam, where I worked as a Data Scientist at the National Credit Information Centre of Vietnam (CIC) during the first half of 2026.`,
  links: {
    scholar: 'https://scholar.google.com/citations?user=-3SJwDoAAAAJ&hl=en', 
    linkedin: 'www.linkedin.com/in/manhcuong-data-analyst', 
    github: 'https://github.com/manhcuong-2610', 
    orcid: 'https://orcid.org/0009-0006-0816-7392', researchGate: '',
    email: 'manh.nguyen@ucdconnect.ie', 
    cv: 'files/CV.pdf',
  },
  // Portrait: put the image in public/images/, then use 'images/portrait.webp'.
  portrait: 'images/Photo.jpg',
  role: 'PhD Candidate in Economics\nData Scientist',
  institution: 'University College Dublin',
  location: 'Dublin, Ireland',
  address: 'UCD Geary Institute, University College Dublin, Belfield, Dublin 4, Ireland.',

  // Vietnamese version
    vi: {
      name: 'Mạnh Cường',
      focus: '',
      introduction: `Hiện tại, tôi đang là nghiên cứu sinh tiến sĩ Kinh tế học tại <a href="https://www.ucd.ie/economics/" target="_blank" rel="noopener noreferrer">Khoa Kinh tế</a>, <a href="https://www.ucd.ie/" target="_blank" rel="noopener noreferrer">University College Dublin</a>, dưới sự hướng dẫn của <a href="https://eoghanoneill.com/" target="_blank" rel="noopener noreferrer">Tiến sĩ Eoghan O'Neill</a>. Nghiên cứu của tôi tập trung vào các phương pháp Bayes trong các mô hình học máy.`,
      bio: `Trước khi đến Dublin, Ireland, tôi theo học chương trình thạc sĩ về Phân tích dữ liệu tại Glasgow, Scotland, từ năm 2024 đến năm 2025. Sau đó, tôi trở về Việt Nam và làm việc với vai trò nhà khoa học dữ liệu tại Trung tâm Thông tin tín dụng Quốc gia Việt Nam (CIC) trong nửa đầu năm 2026.`,
      role: 'NCS. TS. Kinh tế\nNhà khoa học dữ liệu',
      institution: 'University College Dublin',
      location: 'Dublin, Ireland',
    },
  };

export const interests: string[] = [
  'Bayesian Statistics',
  'Deep Learning',
  'Macroeconomic Forecasting',
];

export const interestsVi: string[] = [
  'Thống kê Bayes',
  'Học sâu',
  'Dự báo kinh tế vĩ mô',
];
export type TimelineItem = { period: string; title: string; institution: string; description: string; vi?: { title: string; institution: string; description: string } };
export const education: TimelineItem[] = [
  {
    period: '2026 – Now',
    title: 'PhD in Econometrics and Machine Learning',
    institution: 'University College Dublin, Ireland',
    description: '',
    vi: {
      title: 'Tiến sĩ Kinh tế lượng và Học máy',
      institution: 'Đại học College Dublin, Ireland',
      description: '',
    },
  },
  {
    period: '2024 – 2025',
    title: 'MSc in Data Analytics for Economics and Finance',
    institution: 'University of Glasgow, U.K.',
    description: '',
    vi: {
      title: 'Thạc sĩ Phân tích dữ liệu trong Kinh tế và Tài chính',
      institution: 'Đại học Glasgow, Vương quốc Anh',
      description: '',
    },
  },
  {
    period: '2020 – 2024',
    title: 'BSc in Finance',
    institution: 'National Economics University, Vietnam',
    description: '',
    vi: {
      title: 'Cử nhân Tài chính',
      institution: 'Đại học Kinh tế Quốc dân, Việt Nam',
      description: '',
    },
  },
];
export const experience: TimelineItem[] = [
  {
    period: 'Jan 2026 – Now',
    title: 'Data Scientist',
    institution: 'National Credit Information Centre of Vietnam (CIC)',
    description: '',
    vi: {
      title: 'Nhà khoa học dữ liệu',
      institution: 'Trung tâm Thông tin tín dụng Quốc gia Việt Nam (CIC)',
      description: '',
    },
  },
  {
    period: 'Jun 2022 – Sep 2025',
    title: 'Research Assistant',
    institution: 'National Economics University, Vietnam',
    description: '',
    vi: {
      title: 'Trợ lý nghiên cứu',
      institution: 'Đại học Kinh tế Quốc dân, Việt Nam',
      description: '',
    },
  },
];
export const skills: { label: string; items: string[] }[] = [];
export const awards: { year: string; title: string; institution: string }[] = [];

export const navigation = [
  ['Homepage', '', 'Trang chủ'],
  ['Academic Blog', 'blog/', 'Blog học thuật'],
  ['Publications', 'publications/', 'Công bố khoa học'],
  ['Presentations', 'presentations/', 'Thuyết trình'],
  ['Code', 'code/', 'Mã nguồn'],
  ['CV', 'cv/', 'CV'],
  ['Teaching', 'teaching/', 'Giảng dạy'],
];
