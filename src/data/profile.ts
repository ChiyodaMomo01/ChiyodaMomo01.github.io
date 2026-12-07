export type NewsItem = {
  date: string;
  label: string;
  text: string;
};

export type TimelineItem = {
  date: string;
  title: string;
  place: string;
  detail: string;
};

export const profile = {
  name: "Ruiqi Shu",
  chineseName: "舒睿骐",
  title: "PhD Candidate, Machine Learning for the Physical World",
  affiliation: "Department of Earth System Science, Tsinghua University",
  location: "Beijing, China",
  email: "srq24@mails.tsinghua.edu.cn",
  wechat: "shuruiqi011231",
  github: "https://github.com/ChiyodaMomo01",
  scholar: "https://scholar.google.com/citations?user=WKBB3r0AAAAJ&hl=zh-CN",
  scholarStatus: "Google Scholar citations: 103, h-index: 5, i10-index: 4",
  neuralPom: "https://neural-pom.vercel.app/",
  photo: "/images/shuruiqi.jpg",
  cv: "/files/ruiqi_shu_cv.pdf",
  cvZh: "/files/ruiqi_shu_cv_zh.pdf",
};

export const navItems = [
  ["About", "about"],
  ["Blog", "blog"],
  ["News", "news"],
  ["Publications & Preprints", "publications"],
  ["Presentations", "presentations"],
  ["Awards", "awards"],
  ["Experience", "experience"],
  ["Service", "service"],
  ["Miscellaneous", "miscellaneous"],
] as const;

export const news: NewsItem[] = [
  {
    date: "May 16, 2026",
    label: "KDD 2026",
    text: "KDD accepted my first-author paper Ocean-E2E (Oral) and our co-authored paper An Exterior-Embedding Neural Operator Framework for Preserving Conservation Laws (Research Track). Congratulations to all collaborators.",
  },
  {
    date: "May 2026",
    label: "ICML 2026",
    text: "First-author paper accepted to ICML 2026. Congratulations to all collaborators.",
  },
  {
    date: "Dec 2025",
    label: "AAAI 2026",
    text: "Co-authored paper accepted to AAAI 2026. Congratulations to all collaborators.",
  },
  {
    date: "May 2025",
    label: "ICML 2025",
    text: "Co-first-author work OneForecast accepted as an ICML 2025 poster. Congratulations to all collaborators.",
  },
  {
    date: "Mar 2025",
    label: "ERL",
    text: "First-author paper accepted by Environmental Research Letters. Congratulations to all collaborators.",
  },
  {
    date: "Dec 2024",
    label: "AGU 2024",
    text: "Presented A Scale-Aware Framework for Regional to Global Marine Heatwaves Forecast at the American Geophysical Union 2024 Fall Meeting.",
  },
  {
    date: "Dec 2024",
    label: "JPO",
    text: "First-author paper accepted by Journal of Physical Oceanography. Congratulations to all collaborators.",
  },
];

export const awards: TimelineItem[] = [
  {
    date: "2026",
    title: "National Scholarship",
    place: "Ministry of Education of the PRC",
    detail: "National-level scholarship awarded in China.",
  },
  {
    date: "2026",
    title: "CAST Young Science and Technology Talent Development Program",
    place: "China Association for Science and Technology (CAST)",
    detail:
      "Selected for the Doctoral Student Track. 中国科协青年科技人才培育工程博士生专项计划（青培，原青托）。",
  },
  {
    date: "2022",
    title: "National Scholarship",
    place: "Ministry of Education of the PRC",
    detail: "National-level scholarship awarded in China.",
  },
  {
    date: "2023",
    title: "National 2nd Prize",
    place: "Chinese Mathematics Competitions",
    detail: "National mathematics competition award.",
  },
  {
    date: "2022",
    title: "1st Prize",
    place: "China Undergraduate Mathematical Contest in Modeling",
    detail: "Undergraduate mathematical modeling competition.",
  },
  {
    date: "2019",
    title: "Silver Medal",
    place: "Chinese Mathematical Olympiad",
    detail: "National olympiad medal.",
  },
];

export const experience: TimelineItem[] = [
  {
    date: "Dec 2026 - Present",
    title: "Research Intern",
    place: "Institute of Artificial Intelligence (TeleAI), China Telecom",
    detail: "Research on physically consistent video world models.",
  },
  {
    date: "Dec 2026 - Present",
    title: "Visiting Student",
    place: "Shanghai Innovation Institute (SII)",
    detail: "Research on numerical foundation models.",
  },
  {
    date: "Nov 2025 - Dec 2026",
    title: "Research Intern",
    place: "Shanghai Academy of AI for Science",
    detail:
      "Research internship on AI for Science and neural-physics modeling.",
  },
  {
    date: "Sep 2024 - Present",
    title: "PhD Candidate in Atmospheric Science",
    place: "Department of Earth System Science, Tsinghua University",
    detail:
      "Supervised by Xiaomeng Huang; studying machine learning, physical dynamical systems, and differentiable numerical solvers.",
  },
  {
    date: "Sep 2020 - Jun 2024",
    title: "BSc in Marine Science (Oceanography)",
    place: "Chongben Honors College, Ocean University of China",
    detail:
      "Undergraduate training in oceanography and geophysical fluid dynamics.",
  },
];

export const presentations: TimelineItem[] = [
  {
    date: "Aug 2026",
    title: "KDD 2026 · Oral",
    place: "Jeju, South Korea",
    detail:
      "Presented first-author work Ocean-E2E: Hybrid Physics-Based and Data-Driven Global Forecasting of Extreme Marine Heatwaves with End-to-End Neural Assimilation.",
  },
  {
    date: "Jul 2026",
    title: "ICML 2026 · Poster Presentation",
    place: "Seoul, South Korea",
    detail:
      "Presented first-author work HybridOM: Hybrid Physics-Based and Data-Driven Global Ocean Modeling with Efficient Spatial Downscaling.",
  },
  {
    date: "Jul 2025",
    title: "ICML 2025 · Poster Presentation",
    place: "Vancouver, Canada",
    detail:
      "Presented co-first-author work OneForecast: A Universal Framework for Global and Regional Weather Forecasting.",
  },
  {
    date: "Dec 2024",
    title: "AGU 2024 Fall Meeting · Conference Presentation",
    place: "Washington, D.C., United States",
    detail:
      "Presented A Scale-Aware Framework for Regional to Global Marine Heatwaves Forecast.",
  },
];

export const services = {
  reviewer: ["ICLR", "KDD", "ICML", "AAAI"],
  areas: [
    "Physical World Modeling",
    "Dynamical Systems",
    "Differentiable Numerical Solvers",
    "Hybrid Physics-Learning Models",
  ],
};

export const miscellaneous = {
  text: "I am also a road cycling enthusiast.",
  bikeImage: "/images/miscellaneous/road-bike.png",
};
