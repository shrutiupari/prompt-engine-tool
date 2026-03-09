import React from 'react';
import { Zap } from 'lucide-react';

export default function Header() {
  return (
    <div className="bg-gradient-to-r from-brand-600 to-accent-500 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-lg">
              <Zap className="w-6 h-6 text-accent-500" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Prompt Engineering Lab</h1>
              <p className="text-accent-100 text-sm mt-1">
                Build, test, and master AI prompts with custom features
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-accent-100">No API Key Needed</p>
            <p className="text-xs text-accent-100 mt-1">✨ Mock AI Responses Included</p>
          </div>
        </div>
      </div>
    </div>
  );
}