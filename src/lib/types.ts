export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Internship';
  salary: string;
  postedDate: string;
  description: string;
  requirements: string[];
  logoUrl: string;
};

export type CommunityPost = {
  id: string;
  title: string;
  author: string;
  avatarUrl: string;
  postedDate: string;
  content: string;
  tags: string[];
  replies: number;
  views: number;
};

export type InterviewQuestionItem = {
    id: string;
    question: string;
    answer: string;
}

export type InterviewQuestion = {
    category: string;
    questions: InterviewQuestionItem[];
}

export type Portfolio = {
    name: string;
    title: string;
    avatarUrl: string;
    contact: {
        email: string;
        phone: string;
        linkedin: string;
        github: string;
        website: string;
    };
    summary: string;
    education: {
        institution: string;
        degree: string;
        period: string;
        details: string;
    }[];
    projects: {
        name: string;
        description: string;
        technologies: string[];
    }[];
    achievements: {
        title: string;
        year: string;
        description: string;
    }[];
    certificates: {
        name: string;
        issuer: string;
        year: string;
    }[];
};
