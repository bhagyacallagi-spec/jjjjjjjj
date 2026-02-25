import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { isAllTestsPassed, getTestStatus, resetTestChecklist } from '../utils/testChecklist';
import { 
  Lock, 
  Unlock, 
  Rocket, 
  CheckCircle, 
  AlertTriangle,
  ArrowLeft,
  RotateCcw,
  ExternalLink
} from 'lucide-react';

export const Ship: React.FC = () => {
  const navigate = useNavigate();
  const [isLocked, setIsLocked] = useState(true);
  const [status, setStatus] = useState({ passed: 0, total: 10, allPassed: false });

  useEffect(() => {
    checkLockStatus();
  }, []);

  const checkLockStatus = () => {
    const passed = isAllTestsPassed();
    setIsLocked(!passed);
    setStatus(getTestStatus());
  };

  const handleGoToTests = () => {
    navigate('/prp/07-test');
  };

  const handleReset = () => {
    if (confirm('Reset checklist? You will need to complete all tests again.')) {
      resetTestChecklist();
      checkLockStatus();
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
          <Rocket className="w-6 h-6 text-primary" />
          Ship
        </h2>
        <p className="text-gray-600">
          Ready to deploy? Complete all tests to unlock.
        </p>
      </div>

      {/* Lock Status Card */}
      <Card className={`mb-6 ${isLocked ? 'border-red-400 bg-red-50' : 'border-green-400 bg-green-50'}`}>
        <CardContent className="py-8">
          <div className="text-center">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
              isLocked ? 'bg-red-500' : 'bg-green-500'
            }`}>
              {isLocked ? (
                <Lock className="w-10 h-10 text-white" />
              ) : (
                <Unlock className="w-10 h-10 text-white" />
              )}
            </div>
            
            <h3 className={`text-xl font-semibold mb-2 ${isLocked ? 'text-red-800' : 'text-green-800'}`}>
              {isLocked ? 'Shipping Locked' : 'Ready to Ship!'}
            </h3>
            
            <p className={`mb-6 ${isLocked ? 'text-red-600' : 'text-green-600'}`}>
              {isLocked 
                ? `Complete all 10 tests to unlock. Currently ${status.passed}/${status.total} passed.`
                : 'All tests passed. You can now proceed with deployment.'
              }
            </p>

            {isLocked && (
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={handleGoToTests}
                  className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-600 transition-colors font-medium"
                >
                  Go to Test Checklist
                  <ArrowLeft className="w-4 h-4 rotate-180" />
                </button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Progress */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Test Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div 
                className={`h-4 rounded-full transition-all duration-500 ${
                  status.allPassed ? 'bg-green-500' : 'bg-amber-500'
                }`}
                style={{ width: `${(status.passed / status.total) * 100}%` }}
              />
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">
                {status.passed} of {status.total} tests completed
              </span>
              <span className={`font-medium ${status.allPassed ? 'text-green-600' : 'text-amber-600'}`}>
                {status.allPassed ? '100%' : `${Math.round((status.passed / status.total) * 100)}%`}
              </span>
            </div>

            {!status.allPassed && (
              <div className="flex items-start gap-2 p-3 bg-amber-50 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <p className="text-sm text-amber-700">
                  You need to pass {status.total - status.passed} more test{status.total - status.passed !== 1 ? 's' : ''} before shipping.
                </p>
              </div>
            )}

            {status.allPassed && (
              <div className="flex items-start gap-2 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                <p className="text-sm text-green-700">
                  All tests passed! The platform is ready for deployment.
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Ship Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Deployment Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Build Action */}
            <div className={`p-4 rounded-lg border ${isLocked ? 'opacity-50 bg-gray-50' : 'bg-white'}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    isLocked ? 'bg-gray-200' : 'bg-primary-100'
                  }`}>
                    <Rocket className={`w-5 h-5 ${isLocked ? 'text-gray-400' : 'text-primary'}`} />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Build for Production</h4>
                    <p className="text-sm text-gray-500">npm run build</p>
                  </div>
                </div>
                <button
                  disabled={isLocked}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    isLocked
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-primary text-white hover:bg-primary-600'
                  }`}
                >
                  Build
                </button>
              </div>
            </div>

            {/* Deploy Action */}
            <div className={`p-4 rounded-lg border ${isLocked ? 'opacity-50 bg-gray-50' : 'bg-white'}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    isLocked ? 'bg-gray-200' : 'bg-green-100'
                  }`}>
                    <ExternalLink className={`w-5 h-5 ${isLocked ? 'text-gray-400' : 'text-green-600'}`} />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Deploy to Production</h4>
                    <p className="text-sm text-gray-500">Push to production branch</p>
                  </div>
                </div>
                <button
                  disabled={isLocked}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    isLocked
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                >
                  Deploy
                </button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reset Option */}
      <div className="mt-6 text-center">
        <button
          onClick={handleReset}
          className="flex items-center gap-2 mx-auto px-4 py-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors text-sm"
        >
          <RotateCcw className="w-4 h-4" />
          Reset checklist and start over
        </button>
      </div>
    </div>
  );
};
