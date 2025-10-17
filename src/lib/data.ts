
import type { Job, CommunityPost, InterviewQuestion, Portfolio } from '@/lib/types';
import { placeholderImages } from '@/lib/placeholder-images.json';

export const jobs: Job[] = [
  {
    id: '1',
    title: 'Junior Frontend Developer',
    company: 'Innovate Inc.',
    location: 'Remote',
    type: 'Full-time',
    salary: '$55k - $70k',
    postedDate: '2 days ago',
    description: `Innovate Inc. is seeking a passionate Junior Frontend Developer to join our dynamic team. You will be responsible for building the 'client-side' of our web applications. You should be able to translate our company and customer needs into functional and appealing interactive applications.`,
    requirements: [
      'Proficient understanding of web markup, including HTML5, CSS3',
      'Basic understanding of server-side CSS pre-processing platforms, such as SASS',
      'Good understanding of JavaScript and React',
      'Familiarity with tools such as Gulp, Webpack, or similar',
      'Proficient understanding of code versioning tools, such as Git',
    ],
    logoUrl: 'https://picsum.photos/seed/innovate-inc/100/100',
  },
  {
    id: '2',
    title: 'Software Engineer Intern',
    company: 'Tech Solutions LLC',
    location: 'New York, NY',
    type: 'Internship',
    salary: '$25/hour',
    postedDate: '1 week ago',
    description: `This is a fantastic opportunity for a budding software engineer to gain real-world experience. You will work alongside our senior developers on a variety of projects, contributing to both frontend and backend development.`,
    requirements: [
      'Currently pursuing a degree in Computer Science or related field',
      'Basic knowledge of at least one programming language (e.g., Python, Java, JavaScript)',
      'Eagerness to learn and a strong problem-solving attitude',
      'Good communication skills',
    ],
    logoUrl: 'https://picsum.photos/seed/tech-solutions/100/100',
  },
    {
    id: '3',
    title: 'Graduate Data Analyst',
    company: 'Data Insights Co.',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$70k - $85k',
    postedDate: '5 days ago',
    description: `We are looking for a graduate data analyst to help us make sense of our data. You will be responsible for collecting, processing, and performing statistical analyses of data. Your role will be crucial for helping us make better decisions.`,
    requirements: [
      'Degree in Statistics, Mathematics, Computer Science or another quantitative field',
      'Strong knowledge of SQL and Excel',
      'Experience with data visualization tools like Tableau or PowerBI is a plus',
      'Excellent analytical skills and attention to detail',
      'Ability to present data-driven insights clearly',
    ],
    logoUrl: 'https://picsum.photos/seed/data-insights/100/100',
  },
  {
    id: '4',
    title: 'Junior UX/UI Designer',
    company: 'Creative Minds Studio',
    location: 'Remote',
    type: 'Part-time',
    salary: '$30 - $40/hour',
    postedDate: '10 days ago',
    description: `Creative Minds Studio is on the hunt for a Junior UX/UI Designer. You will be tasked with creating intuitive and beautiful user experiences for our digital products. You will work on wireframes, mockups, and prototypes.`,
    requirements: [
      'A portfolio showcasing your design work',
      'Proficiency in design tools like Figma, Sketch, or Adobe XD',
      'Understanding of user-centered design principles',
      'Ability to take feedback and iterate on your designs',
      'Good visual design skills with sensitivity to user-system interaction',
    ],
    logoUrl: 'https://picsum.photos/seed/creative-minds/100/100',
  },
];

export const communityPosts: CommunityPost[] = [
  {
    id: '1',
    title: 'Just got my first offer! Tips for salary negotiation?',
    author: 'Alex R.',
    avatarUrl: 'https://picsum.photos/seed/alex-r/40/40',
    postedDate: '3 hours ago',
    content: 'So excited to finally get an offer for a Junior Dev role! It\'s a bit lower than I expected. Any advice for a fresher on how to negotiate salary without seeming too aggressive?',
    tags: ['negotiation', 'salary', 'first-job'],
    replies: 12,
    views: 154,
  },
  {
    id: '2',
    title: 'Portfolio Review Thread - Get feedback!',
    author: 'Sarah C.',
    avatarUrl: 'https://picsum.photos/seed/sarah-c/40/40',
    postedDate: '1 day ago',
    content: 'Hey everyone, let\'s help each other out! Post a link to your portfolio here and give/get constructive feedback. I\'ll start - here\'s mine: sarahc.dev',
    tags: ['portfolio', 'feedback', 'design', 'development'],
    replies: 45,
    views: 892,
  },
  {
    id: '3',
    title: 'Which frontend framework should I focus on in 2024?',
    author: 'Mike P.',
    avatarUrl: 'https://picsum.photos/seed/mike-p/40/40',
    postedDate: '2 days ago',
    content: 'I know HTML/CSS/JS pretty well. I\'ve dabbled in React but I see a lot of jobs asking for Vue or Svelte too. What do you guys think is the best to focus on for a fresher to land a job quickly?',
    tags: ['react', 'vue', 'svelte', 'career-advice'],
    replies: 28,
    views: 631,
  },
    {
    id: '4',
    title: 'Struggling with technical interviews. Any resources?',
    author: 'Emily T.',
    avatarUrl: 'https://picsum.photos/seed/emily-t/40/40',
    postedDate: '4 days ago',
    content: 'I feel like I freeze up during live coding challenges, even when I know the concepts. Does anyone have good resources or strategies for practicing and staying calm during technical interviews?',
    tags: ['interview', 'technical-challenge', 'learning'],
    replies: 35,
    views: 741,
  },
];

export const interviewQuestions: InterviewQuestion[] = [
    {
        category: "Behavioral Questions",
        questions: [
            { id: 'b1', question: "Tell me about yourself.", answer: "Structure your answer around three points: your present, past, and future. Start with your current situation (e.g., 'I\'m a recent Computer Science graduate...'), briefly mention your past experiences (key projects, internships), and end with your future goals and why you\'re excited about this specific role and company." },
            { id: 'b2', question: "What are your strengths and weaknesses?", answer: "For strengths, choose 2-3 that are relevant to the job (e.g., 'problem-solving', 'fast learner'). For weaknesses, pick a genuine but non-critical weakness and show how you\'re working on it (e.g., 'I used to struggle with public speaking, so I joined a club to practice and have become much more confident.')." },
            { id: 'b3', question: "Why do you want to work for this company?", answer: "Do your research. Mention specific things about the company that appeal to you, such as their mission, a product you admire, their company culture, or recent achievements. Connect this to your own values and career goals." },
        ]
    },
    {
        category: "Technical Questions (General)",
        questions: [
            { id: 't1', question: "What is the difference between a list and a tuple in Python?", answer: "The main difference is that lists are mutable (can be changed) while tuples are immutable (cannot be changed after creation). This means lists are good for collections of items that might need to change, while tuples are good for fixed data that shouldn't be altered." },
            { id: 't2', question: "Explain the box model in CSS.", answer: "The CSS box model is a box that wraps around every HTML element. It consists of: margins, borders, padding, and the actual content. It\'s a fundamental concept for controlling layout and spacing on a web page." },
            { id: 't3', question: "What is an API?", answer: "API stands for Application Programming Interface. It\'s a set of rules and tools that allows different software applications to communicate with each other. For example, a web app might use a weather API to get and display weather information without having to collect that data itself." },
        ]
    }
];

export const portfolioData: Portfolio = {
    name: "Meena",
    title: "Professional Designer",
    avatarUrl: "https://picsum.photos/seed/meena-portfolio/200/200",
    contact: {
        email: "meena@email.com",
        phone: "123-456-7890",
        linkedin: "linkedin.com/in/meena",
        github: "github.com/meena",
        website: "meena.dev",
    },
    summary: "A recent Computer Science graduate with a passion for creating elegant and efficient software solutions. Eager to apply my knowledge of JavaScript, React, and Node.js to solve real-world problems and contribute to a forward-thinking team. A quick learner with strong problem-solving skills and a collaborative mindset.",
    education: [
        {
            institution: "University of Technology",
            degree: "Bachelor of Science in Computer Science",
            period: "2020 - 2024",
            details: "Graduated with Honors (GPA: 3.8/4.0). Cleared 2 semesters in the first year. Coursework included Data Structures, Algorithms, Web Development, and Database Management."
        }
    ],
    projects: [
        {
            name: "E-commerce Website",
            description: "Developed a full-stack e-commerce platform using the MERN stack (MongoDB, Express, React, Node.js). Implemented features like user authentication, product catalog, shopping cart, and Stripe integration for payments.",
            technologies: ["React", "Node.js", "MongoDB", "Stripe API"],
        },
        {
            name: "Task Management App",
            description: "A responsive task management application built with React and Firebase. Allows users to create, update, and track tasks with real-time database synchronization.",
            technologies: ["React", "Firebase", "CSS-in-JS"],
        }
    ],
    achievements: [
        {
            title: "Dean's List",
            year: "2022, 2023, 2024",
            description: "Awarded for academic excellence, maintaining a GPA above 3.75."
        },
        {
            title: "Hackathon Winner - 1st Place",
            year: "2023",
            description: "Led a team of three to win the 'Best Use of AI' prize at the University Tech Challenge by developing a prototype for a personalized learning assistant."
        }
    ],
    certificates: [
        {
            name: "Responsive Web Design",
            issuer: "freeCodeCamp",
            year: "2022",
        },
        {
            name: "JavaScript Algorithms and Data Structures",
            issuer: "freeCodeCamp",
            year: "2022",
        }
    ]
};

export const resumeTemplates = [
    {
      id: "resume1",
      name: "Modern Minimalist",
      imageUrl: placeholderImages.find(p => p.id === "resume-template-1")?.imageUrl || '',
      description: "A clean, single-column resume perfect for tech roles.",
    },
    {
      id: "resume2",
      name: "Creative Professional",
      imageUrl: placeholderImages.find(p => p.id === "resume-template-2")?.imageUrl || '',
      description: "A two-column layout that adds a touch of visual flair.",
    },
    {
      id: "resume3",
      name: "Classic Chronological",
      imageUrl: placeholderImages.find(p => p.id === "resume-template-3")?.imageUrl || '',
      description: "A traditional, no-nonsense format trusted by recruiters.",
    },
  ];

    

    

    