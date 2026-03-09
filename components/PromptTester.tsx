import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Play } from 'lucide-react';

export default function PromptTester() {
  const { prompts, features } = useAppStore();
  const [selectedPromptId, setSelectedPromptId] = useState(prompts[0]?.id || '');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{
    success: boolean;
    result?: string;
    quality?: number;
    featuresApplied?: string[];
    error?: string;
  } | null>(null);

  const selectedPrompt = prompts.find((p) => p.id === selectedPromptId);

  const handleToggleFeature = (featureId: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(featureId) ? prev.filter((f) => f !== featureId) : [...prev, featureId]
    );
  };

  const handleTest = async () => {
    if (!selectedPromptId || !userInput.trim()) {
      alert('Please select a prompt and enter user input');
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/prompts/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          promptId: selectedPromptId,
          userInput,
          features: selectedFeatures,
        }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      setResult({
        success: false,
        error: 'Failed to test prompt. Check your connection.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const qualityStars = (quality: number) => {
    return '⭐'.repeat(quality);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Test Your Prompts</h2>
        <p className="text-gray-600 text-sm mt-1">
          Combine prompts with features and see how they perform
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Select Prompt
            </label>
            <select
              value={selectedPromptId}
              onChange={(e) => setSelectedPromptId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent outline-none"
            >
              {prompts.map((prompt) => (
                <option key={prompt.id} value={prompt.id}>
                  {prompt.title}
                </option>
              ))}
            </select>
          </div>

          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Active Features
            </label>
            <div className="space-y-2">
              {features.length === 0 ? (
                <p className="text-sm text-gray-500">No features created yet</p>
              ) : (
                features.map((feature) => (
                  <label key={feature.id} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedFeatures.includes(feature.id)}
                      onChange={() => handleToggleFeature(feature.id)}
                      className="w-4 h-4 rounded border-gray-300"
                    />
                    <span className="text-sm text-gray-700">{feature.name}</span>
                  </label>
                ))
              )}
            </div>
          </div>

          {selectedPrompt && (
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p className="text-xs font-semibold text-blue-900 mb-2">SELECTED PROMPT</p>
              <p className="text-sm text-blue-800 font-mono bg-white p-2 rounded border border-blue-100">
                {selectedPrompt.content.substring(0, 120)}
                {selectedPrompt.content.length > 120 ? '...' : ''}
              </p>
              <div className="mt-2 text-xs text-blue-700">
                <p>Used {selectedPrompt.usageCount} times</p>
                <p>Quality: {selectedPrompt.avgQuality.toFixed(1)}/5</p>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Your Input / Question
            </label>
            <textarea
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Type what you want the prompt to work with..."
              rows={6}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent outline-none"
            />
          </div>

          <button
            onClick={handleTest}
            disabled={isLoading || !selectedPromptId}
            className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg font-semibold text-white transition-all ${
              isLoading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-accent-500 to-accent-600 hover:shadow-lg'
            }`}
          >
            <Play className="w-5 h-5" />
            {isLoading ? 'Testing...' : 'Test Prompt'}
          </button>

          {result && (
            <div
              className={`p-4 rounded-lg border-2 ${
                result.success
                  ? 'bg-green-50 border-green-200'
                  : 'bg-red-50 border-red-200'
              }`}
            >
              {result.success ? (
                <>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-green-900">Result</h3>
                    {result.quality && (
                      <span className="text-sm">{qualityStars(result.quality)}</span>
                    )}
                  </div>
                  <p className="text-green-800 text-sm mb-3">{result.result}</p>
                  {result.featuresApplied && result.featuresApplied.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {result.featuresApplied.map((f) => (
                        <span key={f} className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                          ✓ {f}
                        </span>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <>
                  <h3 className="font-semibold text-red-900 mb-2">Error</h3>
                  <p className="text-red-800 text-sm">{result.error}</p>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}