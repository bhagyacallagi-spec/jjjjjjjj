import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { CircularProgress } from '../components/CircularProgress';
import { SkillRadarChart } from '../components/SkillRadarChart';
import { ContinuePractice } from '../components/ContinuePractice';
import { WeeklyGoals } from '../components/WeeklyGoals';
import { UpcomingAssessments } from '../components/UpcomingAssessments';

export const Dashboard = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h2>

      {/* 2-column grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Overall Readiness - Circular Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Overall Readiness</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center py-8">
            <CircularProgress value={72} max={100} size={180} strokeWidth={14} />
          </CardContent>
        </Card>

        {/* Skill Breakdown - Radar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Skill Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <SkillRadarChart />
          </CardContent>
        </Card>

        {/* Continue Practice */}
        <ContinuePractice />

        {/* Weekly Goals */}
        <WeeklyGoals />

        {/* Upcoming Assessments - spans full width on mobile, 1 column on desktop */}
        <div className="lg:col-span-2">
          <UpcomingAssessments />
        </div>
      </div>
    </div>
  );
};
