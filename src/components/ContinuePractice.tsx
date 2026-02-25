import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Play } from 'lucide-react';

export const ContinuePractice: React.FC = () => {
  const completed = 3;
  const total = 10;
  const progress = (completed / total) * 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Continue Practice</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <h4 className="text-lg font-semibold text-gray-900 mb-1">
            Dynamic Programming
          </h4>
          <p className="text-sm text-gray-500">
            {completed} of {total} problems completed
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
          <div
            className="bg-primary h-3 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <button className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-600 text-white font-medium py-3 px-4 rounded-lg transition-colors">
          <Play className="w-4 h-4" />
          Continue
        </button>
      </CardContent>
    </Card>
  );
};
