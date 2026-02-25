import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { 
  getTestChecklist, 
  toggleTestItem, 
  resetTestChecklist, 
  getTestStatus,
  type TestItem 
} from '../utils/testChecklist';
import { 
  CheckCircle, 
  Circle, 
  AlertTriangle, 
  RotateCcw, 
  ArrowRight,
  ClipboardCheck,
  HelpCircle
} from 'lucide-react';

export const TestChecklist: React.FC = () => {
  const navigate = useNavigate();
  const [checklist, setChecklist] = useState<TestItem[]>([]);
  const [status, setStatus] = useState({ passed: 0, total: 10, allPassed: false });
  const [showHints, setShowHints] = useState<Record<string, boolean>>({});

  useEffect(() => {
    loadChecklist();
  }, []);

  const loadChecklist = () => {
    const items = getTestChecklist();
    setChecklist(items);
    setStatus(getTestStatus());
  };

  const handleToggle = (id: string) => {
    toggleTestItem(id);
    loadChecklist();
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset the checklist? All progress will be lost.')) {
      resetTestChecklist();
      loadChecklist();
    }
  };

  const toggleHint = (id: string) => {
    setShowHints(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
          <ClipboardCheck className="w-6 h-6 text-primary" />
          Pre-Ship Test Checklist
        </h2>
        <p className="text-gray-600">
          Complete all tests before shipping. Check each item after manual verification.
        </p>
      </div>

      {/* Summary Card */}
      <Card className={`mb-6 ${status.allPassed ? 'border-green-400 bg-green-50' : 'border-amber-400 bg-amber-50'}`}>
        <CardContent className="py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold ${
                status.allPassed 
                  ? 'bg-green-500 text-white' 
                  : 'bg-amber-500 text-white'
              }`}>
                {status.passed}/{status.total}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Tests Passed: {status.passed} / {status.total}
                </h3>
                {!status.allPassed && (
                  <p className="text-amber-700 flex items-center gap-2 mt-1">
                    <AlertTriangle className="w-4 h-4" />
                    Fix issues before shipping.
                  </p>
                )}
                {status.allPassed && (
                  <p className="text-green-700 flex items-center gap-2 mt-1">
                    <CheckCircle className="w-4 h-4" />
                    All tests passed! Ready to ship.
                  </p>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Reset checklist
              </button>
              
              <button
                onClick={() => navigate('/prp/08-ship')}
                disabled={!status.allPassed}
                className={`flex items-center gap-2 px-6 py-2 rounded-lg font-medium transition-colors ${
                  status.allPassed
                    ? 'bg-primary text-white hover:bg-primary-600'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Proceed to Ship
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Test Items */}
      <Card>
        <CardHeader>
          <CardTitle>Test Items</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {checklist.map((item, index) => (
              <div 
                key={item.id}
                className={`p-4 rounded-lg border transition-all ${
                  item.checked 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-white border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => handleToggle(item.id)}
                    className="mt-0.5 shrink-0"
                  >
                    {item.checked ? (
                      <CheckCircle className="w-6 h-6 text-green-500" />
                    ) : (
                      <Circle className="w-6 h-6 text-gray-300 hover:text-gray-400" />
                    )}
                  </button>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-400 w-6">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className={`font-medium ${item.checked ? 'text-gray-700 line-through' : 'text-gray-900'}`}>
                        {item.label}
                      </span>
                    </div>
                    
                    {/* Hint Toggle */}
                    <button
                      onClick={() => toggleHint(item.id)}
                      className="flex items-center gap-1 mt-2 text-sm text-gray-500 hover:text-primary transition-colors"
                    >
                      <HelpCircle className="w-4 h-4" />
                      {showHints[item.id] ? 'Hide hint' : 'How to test'}
                    </button>
                    
                    {/* Hint Content */}
                    {showHints[item.id] && (
                      <div className="mt-2 p-3 bg-gray-50 rounded-lg text-sm text-gray-600">
                        {item.hint}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Bottom Actions */}
      <div className="mt-6 flex items-center justify-between">
        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          Reset checklist
        </button>
        
        <button
          onClick={() => navigate('/prp/08-ship')}
          disabled={!status.allPassed}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
            status.allPassed
              ? 'bg-primary text-white hover:bg-primary-600'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Proceed to Ship
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
