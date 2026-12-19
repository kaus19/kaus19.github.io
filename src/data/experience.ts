// Single source of truth for the About page and the homepage "Recent work".
// Source: LinkedIn profile export (Dec 2026).

export interface Project {
  name: string;
  url?: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface Position {
  title: string;
  start: string;
  end: string;
}

export interface Role {
  company: string;
  url?: string;
  title: string;
  start: string;
  end: string;
  location: string;
  note?: string;
  /** Title progression within the same company, newest first. */
  positions?: Position[];
  projects?: Project[];
  highlights?: string[];
  stack?: string[];
}

export const experience: Role[] = [
  {
    company: 'Fujitsu',
    url: 'https://www.fujitsu.com/global/uvance/',
    title: 'Senior Consultant, Fujitsu Uvance',
    start: 'Dec 2025',
    end: 'Present',
    location: 'Tokyo, Japan',
    // TODO(kaustubh): add current projects once you can share them.
    highlights: [
      'Driving AI innovation for global clients, integrating microservices with Go, Java, Kubernetes and AWS.',
    ],
    stack: ['AI Agents', 'RAG', 'Go', 'Java', 'Kubernetes', 'AWS'],
  },
  {
    company: 'Ryoko Life',
    url: 'https://ryoko.life',
    title: 'Co-Founder',
    start: '2025',
    end: 'Present',
    location: 'Tokyo, Japan',
    projects: [
      {
        name: 'Ryoko Life — AI travel planner',
        url: 'https://ryoko.life',
        summary:
          'Turns a quick chat into a full day-by-day itinerary, with real-time group planning built in.',
        highlights: [
          'An AI travel planner that turns a quick chat into a full day-by-day itinerary, with real-time group planning built in.',
        ],
        stack: ['GenAI', 'Travel planning', 'Real-time collaboration'],
      },
    ],
  },
  {
    company: 'Accenture Japan',
    url: 'https://www.accenture.com/jp-ja',
    title: 'Data Architecture Specialist',
    start: 'Jan 2021',
    end: 'Dec 2025',
    location: 'Tokyo, Japan',
    positions: [
      { title: 'Data Architecture Specialist', start: 'Jan 2025', end: 'Dec 2025' },
      { title: 'Business Integration Specialist', start: 'Jan 2023', end: 'Dec 2024' },
      { title: 'Senior Analyst', start: 'Jan 2022', end: 'Dec 2022' },
      { title: 'Analyst', start: 'Jan 2021', end: 'Dec 2021' },
    ],
    projects: [
      {
        name: 'GenAI-driven application modernization',
        summary: 'Using LLMs to migrate a large legacy UI layer to a modern templating stack.',
        highlights: [
          'Automated conversion of 2,000+ legacy XML screens to Thymeleaf templates with an LLM-based Python pipeline.',
        ],
        stack: ['Python', 'LLMs', 'Thymeleaf'],
      },
      {
        name: 'RAG-based learning assistant',
        summary: 'A personalized learning assistant grounded in course content.',
        highlights: [
          'Built a retrieval-augmented generation (RAG) assistant in Python on Azure AI Search and the OpenAI API.',
          'Led a team of 5 delivering quiz generation, learning paths, course summarization and detailed progress reports.',
        ],
        stack: ['Python', 'Azure AI Search', 'OpenAI API', 'RAG'],
      },
      {
        name: 'Real-time fraud prevention platform',
        summary: 'A real-time, highly available transaction-flagging system.',
        highlights: [
          'Developed and operated a real-time, scalable flagging pipeline across Kafka and 20+ Java and Go microservices, in an 8-person team running 2-week sprints.',
          'Designed and executed the migration of 3 years of production data from MySQL to Elasticsearch, making OLAP report generation 2× faster.',
          'Re-engineered a data-migration microservice from Java to Go.',
        ],
        stack: ['Go', 'Java', 'Kafka', 'MySQL', 'Cassandra', 'Redis', 'Elasticsearch', 'AWS'],
      },
    ],
  },
  {
    company: 'Xilinx (now AMD)',
    url: 'https://www.amd.com/',
    title: 'Summer Intern',
    start: 'May 2019',
    end: 'Jul 2019',
    location: 'Hyderabad, India',
    highlights: [
      'Heterogeneous computing on FPGAs with Vivado HLS and OpenCL in C++.',
      'Applied loop tiling to expose parallelism in image processing, reducing latency by ~40%.',
    ],
    stack: ['C++', 'OpenCL', 'Vivado HLS'],
  },
  {
    company: 'Tardid Technologies',
    url: 'https://www.tardidtech.com/',
    title: 'Summer Intern',
    start: 'May 2018',
    end: 'Jul 2018',
    location: 'Bengaluru, India',
    note: 'AI startup listed among "The 10 Most Innovative AI Companies" of 2018.',
    highlights: [
      'Built image-processing algorithms in Python/OpenCV to localize and classify cracks and corrosion in camera images.',
    ],
    stack: ['Python', 'OpenCV'],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'GenAI & ML', items: ['AI agents', 'RAG', 'LLM pipelines', 'OpenAI API', 'Azure AI Search', 'Machine learning systems'] },
  { group: 'Languages', items: ['Go', 'Java', 'Python', 'C++', 'SQL'] },
  { group: 'Data & messaging', items: ['Kafka', 'MySQL', 'Cassandra', 'Redis', 'Elasticsearch'] },
  { group: 'Cloud & platform', items: ['AWS', 'Azure', 'Kubernetes', 'Microservices'] },
  { group: 'Spoken', items: ['English', 'Japanese (limited working)'] },
];

export const certifications = [
  'Accenture Technical Architect Associate',
  'Microsoft Certified: Azure Fundamentals',
  'Generative AI Fundamentals',
  'Neural Networks and Deep Learning',
  'Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization',
];

export const education = {
  school: 'Indian Institute of Technology, Kharagpur',
  url: 'http://www.iitkgp.ac.in/',
  degree: 'Integrated Master of Science, Mathematics and Computing',
  years: '2015 – 2020',
};

export const publications = [
  {
    title: 'Intelligent Orchestration of ADAS Pipelines on Next Generation Automotive Platforms',
    url: 'https://arxiv.org/abs/2004.05777',
    venue: 'arXiv:2004.05777 · 2020',
    authors: 'Anirban Ghose, Srijeeta Maity, Arijit Kar, Kaustubh Maloo, Soumyajit Dey',
    summary:
      'Research at the Department of Computer Science, IIT Kharagpur (Aug–Nov 2019) exploring compiler-level optimizations — kernel fusion and thread partitioning — to reduce execution time of ADAS pipelines.',
  },
];
