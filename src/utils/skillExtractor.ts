import type { CompanyIntel } from './companyIntel';
import { generateCompanyIntel } from './companyIntel';
import type { StandardizedSkills } from './schema';
import { DEFAULT_SKILLS, DEFAULT_PLAN_7_DAYS, DEFAULT_CHECKLIST, DEFAULT_QUESTIONS } from './schema';

export interface ExtractedSkills {
  coreCS: string[];
  languages: string[];
  web: string[];
  data: string[];
  cloudDevOps: string[];
  testing: string[];
}

export interface AnalysisResult {
  id: string;
  createdAt: string;
  updatedAt: string;
  company: string;
  role: string;
  jdText: string;
  extractedSkills: ExtractedSkills;
  readinessScore: number;
  baseReadinessScore: number;
  finalScore: number;
  skillConfidenceMap: Record<string, 'know' | 'practice'>;
  companyIntel: CompanyIntel | null;
  plan: DayPlan[];
  checklist: RoundChecklist[];
  questions: string[];
}

export interface DayPlan {
  day: number;
  title: string;
  tasks: string[];
}

export interface RoundChecklist {
  round: string;
  title: string;
  items: string[];
}

const SKILL_CATEGORIES = {
  coreCS: ['DSA', 'OOP', 'DBMS', 'OS', 'Networks'],
  languages: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'C++', 'C#', 'Go'],
  web: ['React', 'Next.js', 'Node.js', 'Express', 'REST', 'GraphQL'],
  data: ['SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis'],
  cloudDevOps: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Linux'],
  testing: ['Selenium', 'Cypress', 'Playwright', 'JUnit', 'PyTest'],
};

export function extractSkills(jdText: string): ExtractedSkills {
  const text = jdText.toLowerCase();
  const extracted: ExtractedSkills = {
    coreCS: [],
    languages: [],
    web: [],
    data: [],
    cloudDevOps: [],
    testing: [],
  };

  // Check each category
  SKILL_CATEGORIES.coreCS.forEach(skill => {
    if (text.includes(skill.toLowerCase())) extracted.coreCS.push(skill);
  });
  SKILL_CATEGORIES.languages.forEach(skill => {
    if (text.includes(skill.toLowerCase())) extracted.languages.push(skill);
  });
  SKILL_CATEGORIES.web.forEach(skill => {
    const skillLower = skill.toLowerCase().replace(/\./g, '');
    if (text.includes(skillLower) || text.includes(skill.toLowerCase())) {
      extracted.web.push(skill);
    }
  });
  SKILL_CATEGORIES.data.forEach(skill => {
    if (text.includes(skill.toLowerCase())) extracted.data.push(skill);
  });
  SKILL_CATEGORIES.cloudDevOps.forEach(skill => {
    const skillLower = skill.toLowerCase().replace(/\//g, '');
    if (text.includes(skillLower) || text.includes(skill.toLowerCase())) {
      extracted.cloudDevOps.push(skill);
    }
  });
  SKILL_CATEGORIES.testing.forEach(skill => {
    if (text.includes(skill.toLowerCase())) extracted.testing.push(skill);
  });

  return extracted;
}

export function calculateReadinessScore(
  skills: ExtractedSkills,
  company: string,
  role: string,
  jdLength: number
): number {
  let score = 35;

  // +5 per detected category (max 30)
  const categoriesPresent = [
    skills.coreCS.length > 0,
    skills.languages.length > 0,
    skills.web.length > 0,
    skills.data.length > 0,
    skills.cloudDevOps.length > 0,
    skills.testing.length > 0,
  ].filter(Boolean).length;

  score += Math.min(categoriesPresent * 5, 30);

  // +10 if company name provided
  if (company.trim().length > 0) score += 10;

  // +10 if role provided
  if (role.trim().length > 0) score += 10;

  // +10 if JD length > 800 chars
  if (jdLength > 800) score += 10;

  return Math.min(score, 100);
}

export function generatePlan(skills: ExtractedSkills): DayPlan[] {
  const hasReact = skills.web.includes('React');
  const hasNode = skills.web.includes('Node.js');
  const hasSQL = skills.data.includes('SQL');
  const hasDSA = skills.coreCS.includes('DSA');
  const hasOOP = skills.coreCS.includes('OOP');

  return [
    {
      day: 1,
      title: 'Basics + Core CS',
      tasks: [
        hasOOP ? 'Review OOP principles: Encapsulation, Inheritance, Polymorphism' : 'Review basic programming concepts',
        hasDSA ? 'Study time/space complexity analysis' : 'Learn basic algorithm concepts',
        'Practice 2-3 easy array problems',
        skills.coreCS.includes('OS') ? 'Review process vs thread, memory management' : 'Review computer fundamentals',
      ].filter(Boolean),
    },
    {
      day: 2,
      title: 'Core CS Deep Dive',
      tasks: [
        skills.coreCS.includes('DBMS') ? 'Study normalization, ACID properties, indexing' : 'Review database basics',
        skills.coreCS.includes('Networks') ? 'Review OSI model, HTTP, TCP/IP' : 'Learn networking fundamentals',
        'Solve 3 medium difficulty problems',
        'Review company-specific interview patterns',
      ].filter(Boolean),
    },
    {
      day: 3,
      title: 'DSA + Coding Practice',
      tasks: [
        hasDSA ? 'Focus on arrays, strings, hashmaps' : 'Practice basic data structures',
        'Solve 5 LeetCode medium problems',
        'Review sorting and searching algorithms',
        'Practice binary search variations',
      ],
    },
    {
      day: 4,
      title: 'Advanced DSA',
      tasks: [
        hasDSA ? 'Trees, graphs, dynamic programming' : 'Advanced data structures overview',
        'Solve 3 hard problems or 5 medium',
        'Practice recursion and backtracking',
        'Review common DP patterns',
      ],
    },
    {
      day: 5,
      title: 'Project + Resume Alignment',
      tasks: [
        hasReact ? 'Review React hooks, state management, component lifecycle' : 'Review frontend basics',
        hasNode ? 'Practice Node.js/Express API design' : 'Review backend concepts',
        hasSQL ? 'Practice SQL queries: joins, aggregations, subqueries' : 'Review database querying',
        'Prepare project explanations (challenge, solution, impact)',
        'Update resume with relevant keywords',
      ].filter(Boolean),
    },
    {
      day: 6,
      title: 'Mock Interview Questions',
      tasks: [
        'Practice behavioral questions (STAR method)',
        'Mock technical interview with friend/peer',
        'Review system design basics (if applicable)',
        'Practice explaining your projects clearly',
        'Prepare questions to ask the interviewer',
      ],
    },
    {
      day: 7,
      title: 'Revision + Weak Areas',
      tasks: [
        'Review mistakes from practice problems',
        'Focus on weak areas identified during prep',
        'Light practice: 2-3 easy problems for confidence',
        'Review company culture and values',
        'Prepare interview logistics (outfit, route, materials)',
      ],
    },
  ];
}

export function generateChecklist(skills: ExtractedSkills): RoundChecklist[] {
  const hasReact = skills.web.includes('React');
  const hasNode = skills.web.includes('Node.js');
  const hasSQL = skills.data.includes('SQL');
  const hasDSA = skills.coreCS.includes('DSA');
  const hasCloud = skills.cloudDevOps.length > 0;

  return [
    {
      round: 'Round 1',
      title: 'Aptitude / Basics',
      items: [
        'Practice quantitative aptitude (percentages, ratios, time-speed)',
        'Review logical reasoning patterns',
        'Practice verbal ability and comprehension',
        'Solve previous year aptitude questions',
        'Time management practice (timed quizzes)',
        'Review basic mathematics formulas',
        'Practice pattern recognition questions',
      ],
    },
    {
      round: 'Round 2',
      title: 'DSA + Core CS',
      items: [
        hasDSA ? 'Master arrays, strings, hashmaps' : 'Learn basic data structures',
        hasDSA ? 'Practice trees, graphs, DP problems' : 'Practice algorithm basics',
        'Review time and space complexity',
        'Practice coding on paper/whiteboard',
        'Solve 100+ LeetCode problems (mix of easy/medium)',
        skills.coreCS.includes('OS') ? 'Review OS concepts: scheduling, memory, processes' : 'Review CS fundamentals',
        skills.coreCS.includes('DBMS') ? 'Master SQL queries and database design' : 'Learn database basics',
      ].filter(Boolean),
    },
    {
      round: 'Round 3',
      title: 'Tech Interview (Projects + Stack)',
      items: [
        'Prepare 2-3 project deep dives (problem, approach, results)',
        hasReact ? 'Review React: hooks, context, Redux, performance' : 'Review frontend framework basics',
        hasNode ? 'Node.js: event loop, streams, Express middleware' : 'Review backend basics',
        hasSQL ? 'SQL: indexing, optimization, transactions' : 'Review database concepts',
        hasCloud ? 'Cloud basics: services, deployment, scalability' : 'Learn deployment fundamentals',
        'System design: scalability, caching, load balancing',
        'Review version control (Git) best practices',
        'Practice coding problems related to your stack',
      ].filter(Boolean),
    },
    {
      round: 'Round 4',
      title: 'Managerial / HR',
      items: [
        'Prepare "Tell me about yourself" (1-2 min version)',
        'Practice behavioral questions (STAR method)',
        'Research company: products, culture, recent news',
        'Prepare "Why this company?" answer',
        'Prepare "Where do you see yourself in 5 years?"',
        'Review salary negotiation strategies',
        'Prepare questions to ask the interviewer',
        'Practice confidence and communication skills',
      ],
    },
  ];
}

export function generateQuestions(skills: ExtractedSkills): string[] {
  const questions: string[] = [];

  // Core CS questions
  if (skills.coreCS.includes('DSA')) {
    questions.push(
      'How would you optimize search in sorted data?',
      'Explain the difference between array and linked list. When to use each?',
      'What is the time complexity of binary search? Explain with example.'
    );
  }
  if (skills.coreCS.includes('OOP')) {
    questions.push(
      'Explain the four pillars of OOP with real-world examples.',
      'What is polymorphism? Explain compile-time vs runtime polymorphism.'
    );
  }
  if (skills.coreCS.includes('DBMS')) {
    questions.push(
      'Explain normalization and its different forms.',
      'What are ACID properties? Why are they important?'
    );
  }
  if (skills.coreCS.includes('OS')) {
    questions.push(
      'Explain the difference between process and thread.',
      'What is virtual memory and how does it work?'
    );
  }

  // Language questions
  if (skills.languages.includes('Java')) {
    questions.push(
      'Explain the difference between == and .equals() in Java.',
      'What is the Java Collections Framework? Explain List vs Set vs Map.'
    );
  }
  if (skills.languages.includes('Python')) {
    questions.push(
      'Explain list comprehension in Python with an example.',
      'What are decorators in Python? How do they work?'
    );
  }
  if (skills.languages.includes('JavaScript') || skills.languages.includes('TypeScript')) {
    questions.push(
      'Explain closures in JavaScript with a practical example.',
      'What is the event loop in JavaScript?'
    );
  }

  // Web questions
  if (skills.web.includes('React')) {
    questions.push(
      'Explain state management options in React (useState, useReducer, Context, Redux).',
      'What are React hooks? Explain useEffect and its dependencies.'
    );
  }
  if (skills.web.includes('Node.js')) {
    questions.push(
      'Explain the Node.js event loop and how it handles async operations.',
      'What is middleware in Express.js? Give an example.'
    );
  }

  // Data questions
  if (skills.data.includes('SQL')) {
    questions.push(
      'Explain indexing and when it helps vs when it hurts performance.',
      'Write a query to find the second highest salary in a table.'
    );
  }
  if (skills.data.includes('MongoDB')) {
    questions.push(
      'When would you choose MongoDB over SQL databases?',
      'Explain the concept of sharding in MongoDB.'
    );
  }

  // Cloud/DevOps questions
  if (skills.cloudDevOps.includes('AWS') || skills.cloudDevOps.includes('Azure') || skills.cloudDevOps.includes('GCP')) {
    questions.push(
      'Explain the difference between IaaS, PaaS, and SaaS.',
      'How would you design a scalable web application on the cloud?'
    );
  }
  if (skills.cloudDevOps.includes('Docker')) {
    questions.push(
      'What is Docker and how does it differ from virtual machines?',
      'Explain the difference between Docker image and container.'
    );
  }

  // Testing questions
  if (skills.testing.length > 0) {
    questions.push(
      'Explain the difference between unit testing and integration testing.',
      'What is test-driven development (TDD)? What are its benefits?'
    );
  }

  // General questions if few skills detected
  if (questions.length < 5) {
    questions.push(
      'Tell me about a challenging project you worked on.',
      'How do you approach debugging a complex issue?',
      'Explain the MVC architecture pattern.',
      'What is REST API? Explain its principles.',
      'How do you keep your technical skills up to date?'
    );
  }

  return questions.slice(0, 10);
}

function convertToStandardizedSkills(extracted: ExtractedSkills): StandardizedSkills {
  return {
    coreCS: extracted.coreCS,
    languages: extracted.languages,
    web: extracted.web,
    data: extracted.data,
    cloud: extracted.cloudDevOps,
    testing: extracted.testing,
    other: []
  };
}

export function analyzeJD(company: string, role: string, jdText: string): AnalysisResult {
  const extractedSkills = extractSkills(jdText);
  
  // Check if any skills were detected
  const hasAnySkills = Object.values(extractedSkills).some(arr => arr.length > 0);
  
  // Convert to standardized skills format
  let standardizedSkills: StandardizedSkills = convertToStandardizedSkills(extractedSkills);
  
  // If no skills detected, use defaults
  let plan: DayPlan[];
  let checklist: RoundChecklist[];
  let questions: string[];
  
  if (!hasAnySkills) {
    standardizedSkills = { ...DEFAULT_SKILLS };
    plan = DEFAULT_PLAN_7_DAYS.map((d, i) => ({
      day: i + 1,
      title: d.focus,
      tasks: d.tasks
    }));
    checklist = DEFAULT_CHECKLIST.map((c, i) => ({
      round: `Round ${i + 1}`,
      title: c.roundTitle,
      items: c.items
    }));
    questions = DEFAULT_QUESTIONS;
  } else {
    plan = generatePlan(extractedSkills);
    checklist = generateChecklist(extractedSkills);
    questions = generateQuestions(extractedSkills);
  }

  const baseReadinessScore = calculateReadinessScore(extractedSkills, company, role, jdText.length);

  // Initialize skill confidence map with all skills as "practice"
  const skillConfidenceMap: Record<string, 'know' | 'practice'> = {};
  Object.values(standardizedSkills).flat().forEach(skill => {
    skillConfidenceMap[skill] = 'practice';
  });

  // Generate company intel
  const hasDSA = standardizedSkills.coreCS.includes('DSA');
  const hasWeb = standardizedSkills.web.length > 0;
  const hasSystemDesign = standardizedSkills.coreCS.includes('System Design') || 
                          standardizedSkills.cloud.length > 0;
  
  const companyIntel = generateCompanyIntel(company, jdText, hasDSA, hasWeb, hasSystemDesign);

  const now = new Date().toISOString();

  return {
    id: Date.now().toString(),
    createdAt: now,
    updatedAt: now,
    company: company || '',
    role: role || '',
    jdText,
    extractedSkills: standardizedSkills as unknown as ExtractedSkills,
    readinessScore: baseReadinessScore,
    baseReadinessScore,
    finalScore: baseReadinessScore,
    skillConfidenceMap,
    companyIntel,
    plan,
    checklist,
    questions,
  };
}

export function calculateLiveScore(baseScore: number, skillConfidenceMap: Record<string, 'know' | 'practice'>): number {
  let adjustment = 0;
  Object.values(skillConfidenceMap).forEach(confidence => {
    if (confidence === 'know') {
      adjustment += 2;
    } else {
      adjustment -= 2;
    }
  });
  return Math.max(0, Math.min(100, baseScore + adjustment));
}
