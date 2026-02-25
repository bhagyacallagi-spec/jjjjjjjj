export const Practice = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Practice Problems</h2>
      <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
        <p className="text-gray-600 mb-4">
          Practice coding problems to improve your skills.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {['Arrays & Strings', 'Linked Lists', 'Trees & Graphs', 'Dynamic Programming', 'Sorting', 'Recursion'].map((topic) => (
            <div key={topic} className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 cursor-pointer transition-colors">
              <h4 className="font-medium text-gray-900">{topic}</h4>
              <p className="text-sm text-gray-500 mt-1">0 problems solved</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
