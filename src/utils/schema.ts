// Strict data schema for Placement Readiness Platform

export interface StandardizedSkills {
  coreCS: string[];
  languages: string[];
  web: string[];
  data: string[];
  cloud: string[];
  testing: string[];
  other: string[];
}

export interface RoundMappingItem {
  roundTitle: string;
  focusAreas: string[];
  whyItMatters: string;
}

export interface ChecklistItem {
  roundTitle: string;
  items: string[];
}

export interface PlanDayItem {
  day: number;
  focus: string;
  tasks: string[];
}

export interface StandardizedAnalysisEntry {
  id: string;
  createdAt: string;
  company: string;
  role: string;
  jdText: string;
  extractedSkills: StandardizedSkills;
  roundMapping: RoundMappingItem[];
  checklist: ChecklistItem[];
  plan7Days: PlanDayItem[];
  questions: string[];
  baseScore: number;
  skillConfidenceMap: Record<string, 'know' | 'practice'>;
  finalScore: number;
  updatedAt: string;
}

// Default skills when none detected
export const DEFAULT_SKILLS: StandardizedSkills = {
  coreCS: [],
  languages: [],
  web: [],
  data: [],
  cloud: [],
  testing: [],
  other: ['Communication', 'Problem solving', 'Basic coding', 'Projects']
};

// Default content when no skills detected
export const DEFAULT_PLAN_7_DAYS: PlanDayItem[] = [
  {
    day: 1,
    focus: 'Foundation & Communication',
    tasks: [
      'Practice introducing yourself in 2 minutes',
      'Prepare answers for "Tell me about yourself"',
      'Review your resume and identify talking points',
      'Practice explaining one project end-to-end'
    ]
  },
  {
    day: 2,
    focus: 'Problem Solving Approach',
    tasks: [
      'Learn the STAR method for behavioral questions',
      'Practice 3 problem-solving scenarios from past experience',
      'Study how to break down complex problems',
      'Practice explaining your thought process aloud'
    ]
  },
  {
    day: 3,
    focus: 'Basic Coding & Logic',
    tasks: [
      'Solve 5 basic logic puzzles',
      'Practice writing pseudocode for simple problems',
      'Review basic programming concepts (variables, loops, conditionals)',
      'Practice explaining code without writing it'
    ]
  },
  {
    day: 4,
    focus: 'Project Deep Dive',
    tasks: [
      'Prepare detailed explanation of your best project',
      'Identify challenges faced and how you solved them',
      'Practice explaining technical decisions made',
      'Prepare for "What would you do differently?"'
    ]
  },
  {
    day: 5,
    focus: 'Mock Interview Practice',
    tasks: [
      'Do a mock interview with a friend or mirror',
      'Record yourself answering common questions',
      'Review and improve your body language',
      'Practice maintaining eye contact and confidence'
    ]
  },
  {
    day: 6,
    focus: 'Company Research & Fit',
    tasks: [
      'Research the company thoroughly',
      'Prepare "Why this company?" answer',
      'Identify how your skills match the role',
      'Prepare 3 thoughtful questions to ask interviewer'
    ]
  },
  {
    day: 7,
    focus: 'Final Preparation',
    tasks: [
      'Review all prepared answers',
      'Prepare interview day logistics',
      'Plan your outfit and materials needed',
      'Get good rest and stay confident!'
    ]
  }
];

export const DEFAULT_CHECKLIST: ChecklistItem[] = [
  {
    roundTitle: 'Resume & Application',
    items: [
      'Resume is updated and error-free',
      'LinkedIn profile is current',
      'Cover letter tailored to company',
      'Application submitted with all required documents'
    ]
  },
  {
    roundTitle: 'Communication Skills',
    items: [
      'Self-introduction is polished (2 minutes)',
      'STAR method answers prepared',
      'Common behavioral questions practiced',
      'Questions to ask interviewer ready'
    ]
  },
  {
    roundTitle: 'Problem Solving',
    items: [
      'Approach to new problems defined',
      'Examples of past challenges ready',
      'Can explain thought process clearly',
      'Practice with logic puzzles completed'
    ]
  },
  {
    roundTitle: 'Project Knowledge',
    items: [
      'Main project can be explained in detail',
      'Technical decisions can be justified',
      'Challenges and solutions prepared',
      'What you learned is articulated'
    ]
  }
];

export const DEFAULT_QUESTIONS: string[] = [
  'Tell me about yourself.',
  'Why do you want to work at our company?',
  'What are your strengths and weaknesses?',
  'Describe a challenging problem you faced and how you solved it.',
  'Where do you see yourself in 5 years?',
  'Why should we hire you?',
  'Tell me about a time you worked in a team.',
  'How do you handle stress and pressure?',
  'What motivates you?',
  'Do you have any questions for us?'
];

export const DEFAULT_ROUND_MAPPING: RoundMappingItem[] = [
  {
    roundTitle: 'Resume Screening',
    focusAreas: ['Resume quality', 'Relevant experience', 'Education background'],
    whyItMatters: 'First filter - determines if you get an interview opportunity.'
  },
  {
    roundTitle: 'HR/Phone Screening',
    focusAreas: ['Communication', 'Basic fit', 'Availability', 'Salary expectations'],
    whyItMatters: 'Validates basic requirements and cultural fit before investing time.'
  },
  {
    roundTitle: 'Technical/Behavioral Interview',
    focusAreas: ['Problem solving', 'Project discussion', 'Cultural fit'],
    whyItMatters: 'Assesses your capabilities and how you align with team values.'
  },
  {
    roundTitle: 'Final Decision',
    focusAreas: ['Overall impression', 'Reference checks', 'Final evaluation'],
    whyItMatters: 'Consolidates all feedback to make the hiring decision.'
  }
];

// Validation functions
export function isValidAnalysisEntry(entry: unknown): entry is StandardizedAnalysisEntry {
  if (!entry || typeof entry !== 'object') return false;
  
  const e = entry as Record<string, unknown>;
  
  // Required fields check
  const requiredFields = ['id', 'createdAt', 'jdText', 'extractedSkills', 'baseScore', 'finalScore'];
  for (const field of requiredFields) {
    if (!(field in e)) return false;
  }
  
  // Type checks
  if (typeof e.id !== 'string') return false;
  if (typeof e.createdAt !== 'string') return false;
  if (typeof e.jdText !== 'string') return false;
  if (typeof e.baseScore !== 'number') return false;
  if (typeof e.finalScore !== 'number') return false;
  
  // Skills structure check
  if (!e.extractedSkills || typeof e.extractedSkills !== 'object') return false;
  const skills = e.extractedSkills as Record<string, unknown>;
  const skillCategories = ['coreCS', 'languages', 'web', 'data', 'cloud', 'testing', 'other'];
  for (const cat of skillCategories) {
    if (!Array.isArray(skills[cat])) return false;
  }
  
  return true;
}

export function sanitizeAnalysisEntry(entry: unknown): StandardizedAnalysisEntry | null {
  if (!isValidAnalysisEntry(entry)) return null;
  
  // Ensure all arrays exist
  const e = entry as StandardizedAnalysisEntry;
  
  return {
    ...e,
    company: e.company || '',
    role: e.role || '',
    extractedSkills: {
      coreCS: e.extractedSkills.coreCS || [],
      languages: e.extractedSkills.languages || [],
      web: e.extractedSkills.web || [],
      data: e.extractedSkills.data || [],
      cloud: e.extractedSkills.cloud || [],
      testing: e.extractedSkills.testing || [],
      other: e.extractedSkills.other || []
    },
    roundMapping: e.roundMapping || DEFAULT_ROUND_MAPPING,
    checklist: e.checklist || DEFAULT_CHECKLIST,
    plan7Days: e.plan7Days || DEFAULT_PLAN_7_DAYS,
    questions: e.questions || DEFAULT_QUESTIONS,
    skillConfidenceMap: e.skillConfidenceMap || {},
    updatedAt: e.updatedAt || e.createdAt
  };
}

export function createStandardizedEntry(
  id: string,
  company: string,
  role: string,
  jdText: string,
  skills: StandardizedSkills,
  baseScore: number
): StandardizedAnalysisEntry {
  const now = new Date().toISOString();
  
  // Initialize confidence map with all skills as "practice"
  const skillConfidenceMap: Record<string, 'know' | 'practice'> = {};
  Object.values(skills).flat().forEach(skill => {
    skillConfidenceMap[skill] = 'practice';
  });
  
  return {
    id,
    createdAt: now,
    company: company || '',
    role: role || '',
    jdText,
    extractedSkills: skills,
    roundMapping: DEFAULT_ROUND_MAPPING,
    checklist: DEFAULT_CHECKLIST,
    plan7Days: DEFAULT_PLAN_7_DAYS,
    questions: DEFAULT_QUESTIONS,
    baseScore,
    skillConfidenceMap,
    finalScore: baseScore,
    updatedAt: now
  };
}
