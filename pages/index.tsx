import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import PromptLibrary from '@/components/PromptLibrary';
import FeatureBuilder from '@/components/FeatureBuilder';
import PromptTester from '@/components/PromptTester';
import Analytics from '@/components/Analytics';
import LearningHub from '@/components/LearningHub';
import Header from '@/components/Header';

export default function Home() {
  const [activeTab, setActiveTab] = useState('library');
  const { prompts, features } = useAppStore();

  const tabs = [
    { id: 'library', label: 'Prompt Library', icon: '📚' },
    { id: 'tester', label: 'Test Prompts', icon: '🧪' },
    { id: 'features', label: 'Custom Features', icon: '⚙️' },
    { id: 'analytics', label: 'Analytics', icon: '📊' },
    { id: 'learn', label: 'Learn', icon: '🎓' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 via-white to-blue-50">
      <Header />

      <div className="sticky top-0 z-40 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-all ${
                  activeTab === tab.id
                    ? 'border-accent-500 text-accent-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'library' && <PromptLibrary />}
        {activeTab === 'tester' && <PromptTester />}
        {activeTab === 'features' && <FeatureBuilder />}
        {activeTab === 'analytics' && <Analytics />}
        {activeTab === 'learn' && <LearningHub />}
      </div>

      <div className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-brand-600">{prompts.length}</div>
              <div className="text-sm text-gray-600">Total Prompts</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent-500">{features.length}</div>
              <div className="text-sm text-gray-600">Custom Features</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-brand-500">
                {prompts.reduce((sum, p) => sum + p.usageCount, 0)}
              </div>
              <div className="text-sm text-gray-600">Total Usage Count</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}