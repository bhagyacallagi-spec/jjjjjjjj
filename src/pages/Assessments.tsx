export const Assessments = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Assessments</h2>
      <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
        <p className="text-gray-600 mb-4">
          Take assessments to evaluate your readiness.
        </p>
        <div className="space-y-4">
          {[
            { name: 'Aptitude Test', duration: '30 mins', questions: 30 },
            { name: 'Technical Round 1', duration: '45 mins', questions: 20 },
            { name: 'Coding Challenge', duration: '60 mins', questions: 3 },
          ].map((assessment, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div>
                <h4 className="font-medium text-gray-900">{assessment.name}</h4>
                <p className="text-sm text-gray-500">{assessment.questions} questions • {assessment.duration}</p>
              </div>
              <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-600 transition-colors">
                Start
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
