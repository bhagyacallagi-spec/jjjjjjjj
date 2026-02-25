import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';

const days = [
  { day: 'Mon', active: true },
  { day: 'Tue', active: true },
  { day: 'Wed', active: true },
  { day: 'Thu', active: false },
  { day: 'Fri', active: true },
  { day: 'Sat', active: false },
  { day: 'Sun', active: false },
];

export const WeeklyGoals: React.FC = () => {
  const solved = 12;
  const target = 20;
  const progress = (solved / target) * 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Goals</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Problems Solved</span>
            <span className="text-sm font-medium text-gray-900">
              {solved}/{target} this week
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-green-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Day circles */}
        <div className="flex items-center justify-between mt-6">
          {days.map((item, index) => (
            <div key={index} className="flex flex-col items-center gap-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                  item.active
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                {item.day[0]}
              </div>
              <span className="text-xs text-gray-500">{item.day}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
