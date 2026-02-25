import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Clock, Calendar } from 'lucide-react';

const assessments = [
  {
    name: 'DSA Mock Test',
    date: 'Tomorrow',
    time: '10:00 AM',
  },
  {
    name: 'System Design Review',
    date: 'Wed',
    time: '2:00 PM',
  },
  {
    name: 'HR Interview Prep',
    date: 'Friday',
    time: '11:00 AM',
  },
];

export const UpcomingAssessments: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Assessments</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {assessments.map((assessment, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div>
                <h4 className="font-medium text-gray-900">{assessment.name}</h4>
                <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {assessment.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {assessment.time}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
