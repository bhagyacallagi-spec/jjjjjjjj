export type CompanySize = 'startup' | 'mid' | 'enterprise';

export interface CompanyIntel {
  name: string;
  industry: string;
  size: CompanySize;
  sizeLabel: string;
  hiringFocus: string[];
  typicalRounds: RoundInfo[];
}

export interface RoundInfo {
  round: number;
  name: string;
  description: string;
  whyItMatters: string;
  focusAreas: string[];
}

// Known enterprise companies
const ENTERPRISE_COMPANIES = [
  'amazon', 'microsoft', 'google', 'apple', 'meta', 'facebook',
  'infosys', 'tcs', 'wipro', 'cognizant', 'accenture', 'ibm',
  'oracle', 'sap', 'salesforce', 'adobe', 'intel', 'qualcomm',
  'cisco', 'dell', 'hp', 'hpe', 'vmware', 'broadcom',
  'samsung', 'lg', 'sony', 'panasonic',
  'jpmorgan', 'goldman sachs', 'morgan stanley', 'wells fargo',
  'bank of america', 'citibank', 'deutsche bank',
  'walmart', 'target', 'costco', 'home depot',
  'exxon', 'shell', 'bp', 'chevron',
  'verizon', 'at&t', 't-mobile', 'comcast',
  'fedex', 'ups', 'dhl',
  'boeing', 'airbus', 'lockheed martin',
  'general electric', 'siemens', 'honeywell', '3m',
  'johnson & johnson', 'pfizer', 'merck', 'novartis',
  'procter & gamble', 'unilever', 'nestle', 'coca-cola', 'pepsico'
];

// Known mid-size indicators
const MIDSIZE_INDICATORS = [
  '500', '1000', '1500', 'growing', 'expanding', 'scale-up',
  'series c', 'series d', 'profitable', 'established'
];

// Startup indicators
const STARTUP_INDICATORS = [
  'startup', 'early stage', 'seed', 'series a', 'series b',
  'founding team', 'founder', 'venture backed', 'vc funded',
  'small team', 'agile', 'fast paced', 'wear multiple hats'
];

export function inferCompanySize(companyName: string, jdText: string): CompanySize {
  const nameLower = companyName.toLowerCase();
  const jdLower = jdText.toLowerCase();

  // Check known enterprise list
  if (ENTERPRISE_COMPANIES.some(company => nameLower.includes(company))) {
    return 'enterprise';
  }

  // Check JD for startup indicators
  if (STARTUP_INDICATORS.some(indicator => jdLower.includes(indicator))) {
    return 'startup';
  }

  // Check JD for mid-size indicators
  if (MIDSIZE_INDICATORS.some(indicator => jdLower.includes(indicator))) {
    return 'mid';
  }

  // Default to startup for unknown companies
  return 'startup';
}

export function getSizeLabel(size: CompanySize): string {
  switch (size) {
    case 'startup':
      return 'Startup (< 200 employees)';
    case 'mid':
      return 'Mid-size (200–2000 employees)';
    case 'enterprise':
      return 'Enterprise (2000+ employees)';
  }
}

export function inferIndustry(companyName: string, jdText: string): string {
  const jdLower = jdText.toLowerCase();
  const nameLower = companyName.toLowerCase();

  // Banking/Finance
  if (jdLower.includes('bank') || jdLower.includes('finance') || jdLower.includes('trading') ||
      nameLower.includes('bank') || nameLower.includes('capital') || nameLower.includes('finance')) {
    return 'Banking & Financial Services';
  }

  // Healthcare
  if (jdLower.includes('health') || jdLower.includes('medical') || jdLower.includes('pharma') ||
      jdLower.includes('patient') || jdLower.includes('clinical')) {
    return 'Healthcare & Pharmaceuticals';
  }

  // E-commerce/Retail
  if (jdLower.includes('e-commerce') || jdLower.includes('retail') || jdLower.includes('shopping') ||
      jdLower.includes('product') || jdLower.includes('inventory')) {
    return 'E-commerce & Retail';
  }

  // Manufacturing
  if (jdLower.includes('manufacturing') || jdLower.includes('production') ||
      jdLower.includes('supply chain') || jdLower.includes('logistics')) {
    return 'Manufacturing & Logistics';
  }

  // Telecom
  if (jdLower.includes('telecom') || jdLower.includes('network') || jdLower.includes('5g') ||
      jdLower.includes('wireless') || jdLower.includes('broadband')) {
    return 'Telecommunications';
  }

  // Energy
  if (jdLower.includes('energy') || jdLower.includes('oil') || jdLower.includes('gas') ||
      jdLower.includes('renewable') || jdLower.includes('power')) {
    return 'Energy & Utilities';
  }

  // Consulting
  if (jdLower.includes('consulting') || jdLower.includes('client') || jdLower.includes('project delivery')) {
    return 'Consulting & Professional Services';
  }

  // Default
  return 'Technology Services';
}

export function getHiringFocus(size: CompanySize): string[] {
  switch (size) {
    case 'enterprise':
      return [
        'Strong emphasis on DSA fundamentals and algorithmic problem solving',
        'Deep knowledge of core computer science concepts (OS, DBMS, Networks)',
        'Structured interview process with standardized evaluation criteria',
        'Focus on scalability, system design, and handling large-scale systems',
        'Behavioral assessments aligned with company values and culture'
      ];
    case 'mid':
      return [
        'Balance of theoretical knowledge and practical implementation',
        'Experience with modern tech stacks and frameworks',
        'Ability to work independently and take ownership of features',
        'Understanding of software development lifecycle and best practices',
        'Collaboration skills and cross-functional team experience'
      ];
    case 'startup':
      return [
        'Practical problem-solving skills and ability to ship quickly',
        'Deep expertise in specific tech stack (React, Node, etc.)',
        'Willingness to wear multiple hats and adapt to changing priorities',
        'End-to-end ownership of features from design to deployment',
        'Strong product sense and user-centric thinking'
      ];
  }
}

export function generateRoundMapping(
  companySize: CompanySize,
  hasDSA: boolean,
  hasWeb: boolean,
  hasSystemDesign: boolean
): RoundInfo[] {
  switch (companySize) {
    case 'enterprise':
      return [
        {
          round: 1,
          name: 'Online Assessment',
          description: 'Aptitude + DSA coding problems on HackerRank/Codility',
          whyItMatters: 'Screens candidates at scale. Tests basic problem-solving under time pressure.',
          focusAreas: hasDSA ? ['Arrays, Strings, HashMaps', 'Time complexity analysis', 'Basic OOP concepts'] : ['Logical reasoning', 'Basic coding', 'Aptitude']
        },
        {
          round: 2,
          name: 'Technical Interview I',
          description: 'DSA deep dive + Core CS fundamentals',
          whyItMatters: 'Validates depth of algorithmic thinking and CS foundation.',
          focusAreas: hasDSA ? ['Trees, Graphs, DP', 'OS/DBMS concepts', 'Code optimization'] : ['Core CS concepts', 'Basic programming', 'Problem decomposition']
        },
        {
          round: 3,
          name: 'Technical Interview II',
          description: 'Projects + System Design (if applicable)',
          whyItMatters: 'Assesses real-world experience and ability to design scalable systems.',
          focusAreas: hasSystemDesign ? ['System design (LLD/HLD)', 'Project deep dive', 'Scalability concepts'] : ['Project discussion', 'Code review', 'Design patterns']
        },
        {
          round: 4,
          name: 'Managerial / HR',
          description: 'Behavioral + Culture fit + Compensation discussion',
          whyItMatters: 'Ensures alignment with company values and team dynamics.',
          focusAreas: ['STAR method stories', 'Why this company?', 'Career goals', 'Salary negotiation']
        }
      ];

    case 'mid':
      return [
        {
          round: 1,
          name: 'Technical Screening',
          description: 'Coding + Basic system discussion',
          whyItMatters: 'Quick assessment of technical competence and communication.',
          focusAreas: hasDSA ? ['2-3 coding problems', 'Stack/Queue/Tree basics', 'SQL queries'] : ['Practical coding', 'Framework knowledge', 'Basic SQL']
        },
        {
          round: 2,
          name: 'Technical Deep Dive',
          description: 'Projects + Tech stack expertise',
          whyItMatters: 'Evaluates hands-on experience with relevant technologies.',
          focusAreas: hasWeb ? ['React/Node deep dive', 'API design', 'State management'] : ['Language-specific questions', 'Framework concepts', 'Best practices']
        },
        {
          round: 3,
          name: 'System Design / Architecture',
          description: 'Design discussion + Problem solving',
          whyItMatters: 'Tests ability to think architecturally and make trade-offs.',
          focusAreas: hasSystemDesign ? ['Design a scalable system', 'Database schema design', 'API design'] : ['Component design', 'Code structure', 'Testing approach']
        },
        {
          round: 4,
          name: 'Culture & Fit',
          description: 'Team fit + Leadership principles',
          whyItMatters: 'Ensures candidate aligns with company culture and growth mindset.',
          focusAreas: ['Past experiences', 'Team collaboration', 'Learning attitude', 'Growth mindset']
        }
      ];

    case 'startup':
      return [
        {
          round: 1,
          name: 'Practical Coding',
          description: 'Real-world problem + Code review',
          whyItMatters: 'Tests ability to write production-ready code quickly.',
          focusAreas: hasWeb ? ['Build a small feature', 'React component', 'API endpoint'] : ['Solve a practical problem', 'Code quality', 'Edge cases']
        },
        {
          round: 2,
          name: 'System & Architecture',
          description: 'Design discussion + Tech choices',
          whyItMatters: 'Assesses product thinking and technical decision-making.',
          focusAreas: ['Architecture trade-offs', 'Tech stack rationale', 'Scalability when needed', 'MVP mindset']
        },
        {
          round: 3,
          name: 'Culture & Values',
          description: 'Founder/CTO conversation + Mission alignment',
          whyItMatters: 'Critical for startups - ensures passion and long-term commitment.',
          focusAreas: ['Why join a startup?', 'Ownership mindset', 'Adaptability', 'Mission alignment']
        }
      ];
  }
}

export function generateCompanyIntel(
  companyName: string,
  jdText: string,
  hasDSA: boolean,
  hasWeb: boolean,
  hasSystemDesign: boolean
): CompanyIntel | null {
  if (!companyName.trim()) {
    return null;
  }

  const size = inferCompanySize(companyName, jdText);
  const industry = inferIndustry(companyName, jdText);
  const hiringFocus = getHiringFocus(size);
  const typicalRounds = generateRoundMapping(size, hasDSA, hasWeb, hasSystemDesign);

  return {
    name: companyName,
    industry,
    size,
    sizeLabel: getSizeLabel(size),
    hiringFocus,
    typicalRounds
  };
}
