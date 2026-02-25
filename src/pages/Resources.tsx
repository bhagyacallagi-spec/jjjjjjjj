export const Resources = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Resources</h2>
      <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
        <p className="text-gray-600 mb-4">
          Study materials and resources to help you prepare.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { title: 'Resume Tips', type: 'Guide' },
            { title: 'Interview Preparation', type: 'Video' },
            { title: 'Company Research', type: 'Article' },
            { title: 'Salary Negotiation', type: 'Guide' },
          ].map((resource, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 cursor-pointer transition-colors">
              <span className="text-xs font-medium text-primary bg-primary-50 px-2 py-1 rounded">{resource.type}</span>
              <h4 className="font-medium text-gray-900 mt-2">{resource.title}</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
