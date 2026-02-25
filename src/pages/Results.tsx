import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { CircularProgress } from '../components/CircularProgress';
import type { AnalysisResult, ExtractedSkills } from '../utils/skillExtractor';
import { 
  Target, 
  CheckCircle, 
  Calendar, 
  HelpCircle, 
  ArrowLeft,
  Code,
  Database,
  Cloud,
  Globe,
  Beaker,
  Cpu
} from 'lucide-react';

interface LocationState {
  result?: AnalysisResult;
}

const SkillCategory: React.FC<{ title: string; skills: string[]; icon: React.ReactNode }> = ({ 
  title, 
  skills, 
  icon 
}) => {
  if (skills.length === 0) return null;
  return (
    <div className="mb-4">
      <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
        {icon}
        {title}
      </h4>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, idx) => (
          <span 
            key={idx} 
            className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export const Results: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { result } = (location.state as LocationState) || {};

  if (!result) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 mb-4">No analysis results found.</p>
        <button 
          onClick={() => navigate('/dashboard/analyze')}
          className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-600"
        >
          Analyze a Job Description
        </button>
      </div>
    );
  }

  const { 
    company, 
    role, 
    extractedSkills, 
    readinessScore, 
    plan, 
    checklist, 
    questions 
  } = result;

  const hasAnySkills = Object.values(extractedSkills).some(arr => arr.length > 0);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {company || 'Unknown Company'} - {role || 'Unknown Role'}
          </h2>
          <p className="text-gray-500">
            Analysis completed on {new Date(result.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Readiness & Skills */}
        <div className="space-y-6">
          {/* Readiness Score */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                Readiness Score
              </CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center py-4">
              <CircularProgress value={readinessScore} max={100} size={160} strokeWidth={12} />
            </CardContent>
          </Card>

          {/* Extracted Skills */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="w-5 h-5 text-primary" />
                Key Skills Extracted
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!hasAnySkills ? (
                <div className="text-center py-4">
                  <p className="text-gray-500 mb-2">No specific skills detected</p>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                    General fresher stack
                  </span>
                </div>
              ) : (
                <>
                  <SkillCategory 
                    title="Core CS" 
                    skills={extractedSkills.coreCS} 
                    icon={<Cpu className="w-4 h-4" />}
                  />
                  <SkillCategory 
                    title="Languages" 
                    skills={extractedSkills.languages} 
                    icon={<Code className="w-4 h-4" />}
                  />
                  <SkillCategory 
                    title="Web Technologies" 
                    skills={extractedSkills.web} 
                    icon={<Globe className="w-4 h-4" />}
                  />
                  <SkillCategory 
                    title="Data & Databases" 
                    skills={extractedSkills.data} 
                    icon={<Database className="w-4 h-4" />}
                  />
                  <SkillCategory 
                    title="Cloud & DevOps" 
                    skills={extractedSkills.cloudDevOps} 
                    icon={<Cloud className="w-4 h-4" />}
                  />
                  <SkillCategory 
                    title="Testing" 
                    skills={extractedSkills.testing} 
                    icon={<Beaker className="w-4 h-4" />}
                  />
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Middle & Right Columns */}
        <div className="lg:col-span-2 space-y-6">
          {/* 7-Day Plan */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                7-Day Preparation Plan
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {plan.map((day) => (
                  <div key={day.day} className="border-l-4 border-primary pl-4 py-2">
                    <h4 className="font-semibold text-gray-900">
                      Day {day.day}: {day.title}
                    </h4>
                    <ul className="mt-2 space-y-1">
                      {day.tasks.map((task, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Round-wise Checklist */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                Round-wise Preparation Checklist
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {checklist.map((round) => (
                  <div key={round.round} className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-1">
                      {round.round}: {round.title}
                    </h4>
                    <ul className="space-y-2">
                      {round.items.map((item, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                          <input type="checkbox" className="mt-1 rounded text-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Interview Questions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-primary" />
                Likely Interview Questions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {questions.map((question, idx) => (
                  <div 
                    key={idx} 
                    className="p-3 bg-gray-50 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    <span className="font-medium text-primary mr-2">{idx + 1}.</span>
                    {question}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
