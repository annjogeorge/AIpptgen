import React, { useState } from 'react';
import geminiService from '../services/geminiService';

const AIDebugPanel = () => {
  const [testResult, setTestResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const testAPI = async () => {
    setIsLoading(true);
    try {
      const result = await geminiService.testConnection();
      setTestResult(result);
      console.log('Debug test result:', result);
    } catch (error) {
      setTestResult({ success: false, error: error.message });
      console.error('Debug test error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const testGeneration = async () => {
    setIsLoading(true);
    try {
      const result = await geminiService.generatePresentation('Test topic', 2, 'general');
      console.log('Generation test result:', result);
      setTestResult({ success: true, data: result });
    } catch (error) {
      setTestResult({ success: false, error: error.message });
      console.error('Generation test error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 bg-white border border-gray-300 rounded-lg p-4 shadow-lg z-50 max-w-md">
      <h3 className="font-bold text-sm mb-2">AI Debug Panel</h3>
      <div className="space-y-2">
        <button
          onClick={testAPI}
          disabled={isLoading}
          className="w-full px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
        >
          {isLoading ? 'Testing...' : 'Test API Connection'}
        </button>
        <button
          onClick={testGeneration}
          disabled={isLoading}
          className="w-full px-3 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
        >
          {isLoading ? 'Testing...' : 'Test Generation'}
        </button>
      </div>
      
      {testResult && (
        <div className="mt-3 p-2 bg-gray-100 rounded text-xs">
          <strong>Result:</strong>
          <pre className="mt-1 whitespace-pre-wrap">
            {JSON.stringify(testResult, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default AIDebugPanel;
