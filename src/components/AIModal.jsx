import React, { useState } from 'react';
import useStore from '../store/useStore';
import { XMarkIcon, SparklesIcon, PresentationChartBarIcon, DocumentPlusIcon } from '@heroicons/react/24/outline';

const AIModal = () => {
  const { setShowAIModal, addAIGeneratedSlide, generateFullPresentation } = useStore();
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState('general');
  const [slideCount, setSlideCount] = useState(5);
  const [generationType, setGenerationType] = useState('single'); // 'single' or 'full'

  const templates = [
    {
      id: 'general',
      name: 'General Presentation',
      description: 'Create a general presentation slide',
      icon: '📊'
    },
    {
      id: 'business',
      name: 'Business Proposal',
      description: 'Professional business presentation',
      icon: '💼'
    },
    {
      id: 'educational',
      name: 'Educational Content',
      description: 'Learning and educational materials',
      icon: '🎓'
    },
    {
      id: 'marketing',
      name: 'Marketing Pitch',
      description: 'Marketing and sales presentations',
      icon: '📈'
    },
    {
      id: 'creative',
      name: 'Creative Project',
      description: 'Creative and artistic presentations',
      icon: '🎨'
    }
  ];

  const examplePrompts = {
    single: [
      "Benefits of renewable energy for businesses",
      "Introduction to machine learning concepts",
      "Team productivity best practices",
      "Social media marketing strategies",
      "Data visualization principles"
    ],
    full: [
      "Climate change and environmental solutions",
      "Digital transformation in healthcare",
      "The future of artificial intelligence",
      "Sustainable business practices",
      "Remote work and team collaboration"
    ]
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    try {
      if (generationType === 'full') {
        await generateFullPresentation(prompt, slideCount, selectedTemplate);
      } else {
        await addAIGeneratedSlide(prompt, selectedTemplate);
      }
    } catch (error) {
      console.error('Error generating content:', error);
      alert('Error generating content. Please check your API key and try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleClose = () => {
    setShowAIModal(false);
    setPrompt('');
    setIsGenerating(false);
  };

  const handlePromptSelect = (examplePrompt) => {
    setPrompt(examplePrompt);
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-purple-500 to-blue-600 rounded-lg">
              <SparklesIcon className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                AI Presentation Generator
              </h2>
              <p className="text-sm text-gray-500">
                Generate content using Google Gemini AI
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Generation Type */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-3">
              What do you want to create?
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setGenerationType('single')}
                className={`p-4 text-left border-2 rounded-lg transition-colors ${
                  generationType === 'single'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <DocumentPlusIcon className="h-8 w-8 text-blue-600" />
                  <div>
                    <div className="font-medium text-gray-900">Single Slide</div>
                    <div className="text-sm text-gray-500">Add one AI-generated slide</div>
                  </div>
                </div>
              </button>
              
              <button
                onClick={() => setGenerationType('full')}
                className={`p-4 text-left border-2 rounded-lg transition-colors ${
                  generationType === 'full'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <PresentationChartBarIcon className="h-8 w-8 text-purple-600" />
                  <div>
                    <div className="font-medium text-gray-900">Full Presentation</div>
                    <div className="text-sm text-gray-500">Generate complete presentation</div>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Slide Count (only for full presentation) */}
          {generationType === 'full' && (
            <div>
              <h4 className="text-md font-medium text-gray-800 mb-3">
                Number of Slides
              </h4>
              <div className="flex items-center space-x-4">
                <input
                  type="range"
                  min="3"
                  max="10"
                  value={slideCount}
                  onChange={(e) => setSlideCount(parseInt(e.target.value))}
                  className="flex-1"
                />
                <span className="text-sm font-medium text-gray-700 min-w-[60px]">
                  {slideCount} slides
                </span>
              </div>
            </div>
          )}

          {/* Template Selection */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-3">
              Choose a Template
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {templates.map((template) => (
                <button
                  key={template.id}
                  onClick={() => setSelectedTemplate(template.id)}
                  className={`p-3 text-left border-2 rounded-lg transition-colors ${
                    selectedTemplate === template.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <span className="text-2xl">{template.icon}</span>
                    <div>
                      <div className="font-medium text-gray-900">
                        {template.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {template.description}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Prompt Input */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-3">
              {generationType === 'full' ? 'Presentation Topic' : 'Slide Topic'}
            </h3>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={
                generationType === 'full' 
                  ? "Enter the main topic for your presentation. Be specific about what you want to cover..."
                  : "Describe what you want this slide to contain. Be specific about the content or message..."
              }
              className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              disabled={isGenerating}
            />
          </div>

          {/* Example Prompts */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">
              Example {generationType === 'full' ? 'Topics' : 'Prompts'}
            </h4>
            <div className="space-y-2">
              {examplePrompts[generationType].map((example, index) => (
                <button
                  key={index}
                  onClick={() => handlePromptSelect(example)}
                  className="block w-full text-left px-3 py-2 text-sm text-gray-600 bg-gray-50 rounded hover:bg-gray-100 transition-colors"
                  disabled={isGenerating}
                >
                  "{example}"
                </button>
              ))}
            </div>
          </div>

          {/* AI Info */}
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-4">
            <h4 className="text-sm font-medium text-purple-900 mb-2 flex items-center">
              <SparklesIcon className="h-4 w-4 mr-1" />
              Powered by Google Gemini AI
            </h4>
            <ul className="text-sm text-purple-700 space-y-1">
              <li>• Generates contextual, relevant content</li>
              <li>• Creates structured, professional layouts</li>
              <li>• Adapts to different presentation styles</li>
              <li>• Provides comprehensive topic coverage</li>
            </ul>
            <div className="mt-3 p-2 bg-yellow-50 border border-yellow-200 rounded text-xs text-yellow-800">
              <strong>Setup Required:</strong> Add your Gemini API key to the .env file to enable AI features. 
              Without an API key, mock responses will be used.
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end space-x-3 p-6 border-t border-gray-200">
          <button
            onClick={handleClose}
            className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            disabled={isGenerating}
          >
            Cancel
          </button>
          <button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="px-6 py-2 bg-gradient-to-r from-purple-500 to-blue-600 text-white rounded-md hover:from-purple-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            {isGenerating ? (
              <>
                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                <span>Generating...</span>
              </>
            ) : (
              <>
                <SparklesIcon className="h-4 w-4" />
                <span>
                  {generationType === 'full' ? 'Generate Presentation' : 'Generate Slide'}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIModal;
