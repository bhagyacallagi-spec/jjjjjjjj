import { LayoutDashboard, TrendingUp, Target, Award } from 'lucide-react';

export const Dashboard = () => {
  const stats = [
    { label: 'Problems Solved', value: '124', icon: Target, color: 'bg-blue-100 text-blue-600' },
    { label: 'Mock Interviews', value: '8', icon: Award, color: 'bg-green-100 text-green-600' },
    { label: 'Current Streak', value: '12 days', icon: TrendingUp, color: 'bg-orange-100 text-orange-600' },
    { label: 'Overall Score', value: '85%', icon: LayoutDashboard, color: 'bg-primary-100 text-primary' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Welcome to Placement Prep</h3>
        <p className="text-gray-600">
          This is your dashboard home. Use the sidebar to navigate to Practice, Assessments, 
          Resources, or your Profile. Start by exploring practice problems or take a mock interview.
        </p>
      </div>
    </div>
  );
};
