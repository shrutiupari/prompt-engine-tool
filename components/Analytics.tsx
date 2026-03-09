import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useAppStore } from '@/lib/store';

interface AnalyticsData {
  summary: {
    totalPrompts: number;
    totalFeatures: number;
    totalUsages: number;
    avgQualityOverall: number;
  };
  topPrompts: Array<{ id: string; title: string; usageCount: number; avgQuality: number }>;
  featurePerformance: Array<{ featureName: string; timesUsed: number; avgQuality: number }>;
  dailyUsage: Array<{ day: string; usage: number }>;
}

export default function Analytics() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { prompts, features, usageLogs } = useAppStore();

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await fetch('/api/analytics/stats');
        const data = await response.json();
        setAnalyticsData(data);
      } catch (error) {
        console.error('Failed to fetch analytics:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnalytics();
  }, [prompts, features, usageLogs]);

  if (isLoading || !analyticsData) {
    return <div className="text-center py-12 text-gray-500">Loading analytics...</div>;
  }

  const { summary, topPrompts, featurePerformance, dailyUsage } = analyticsData;
  const COLORS = ['#ef6b4a', '#8896c6', '#f29278', '#a8b3d8', '#d6603d'];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Analytics & Insights</h2>
        <p className="text-gray-600 text-sm mt-1">
          Monitor your prompt performance and feature effectiveness
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Total Prompts</p>
          <p className="text-2xl font-bold text-brand-600">{summary.totalPrompts}</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Active Features</p>
          <p className="text-2xl font-bold text-accent-500">{summary.totalFeatures}</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Total Tests</p>
          <p className="text-2xl font-bold text-blue-600">{summary.totalUsages}</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Avg Quality</p>
          <p className="text-2xl font-bold text-green-600">
            {summary.avgQualityOverall.toFixed(1)}/5
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Usage Trend (Last 7 Days)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dailyUsage}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '0.5rem',
                }}
              />
              <Line
                type="monotone"
                dataKey="usage"
                stroke="#ef6b4a"
                strokeWidth={2}
                dot={{ fill: '#ef6b4a', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Top Performing Prompts</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topPrompts}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="title" stroke="#6b7280" angle={-45} textAnchor="end" height={80} />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '0.5rem',
                }}
              />
              <Bar dataKey="usageCount" fill="#8896c6" name="Usage Count" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Feature Effectiveness</h3>
          <div className="space-y-3">
            {featurePerformance.length === 0 ? (
              <p className="text-gray-500 text-sm">No features used yet</p>
            ) : (
              featurePerformance.map((feature, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-3">
                  <div className="flex justify-between items-center mb-2">
                    <p className="font-medium text-gray-900">{feature.featureName}</p>
                    <span className="text-sm font-bold text-accent-500">
                      {feature.avgQuality.toFixed(1)}/5
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-accent-400 to-accent-600 h-2 rounded-full"
                      style={{
                        width: `${(feature.avgQuality / 5) * 100}%`,
                      }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Used {feature.timesUsed} times</p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Quality Score Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={[
                  { name: 'Excellent (5)', value: topPrompts.filter((p) => p.avgQuality === 5).length || 1 },
                  { name: 'Very Good (4)', value: topPrompts.filter((p) => p.avgQuality >= 4).length || 1 },
                  { name: 'Good (3)', value: topPrompts.filter((p) => p.avgQuality >= 3).length || 1 },
                  { name: 'Fair (2)', value: topPrompts.filter((p) => p.avgQuality >= 2).length || 1 },
                ]}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {COLORS.map((color, index) => (
                  <Cell key={`cell-${index}`} fill={color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-gradient-to-r from-brand-50 to-accent-50 p-6 rounded-lg border border-gray-200">
        <h3 className="text-lg font-bold text-gray-900 mb-4">📊 Key Insights</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>
            ✓ <span className="font-semibold">Most Used Prompt:</span> {topPrompts[0]?.title || 'None'} (
            {topPrompts[0]?.usageCount || 0} uses)
          </li>
          <li>
            ✓ <span className="font-semibold">Best Performing Feature:</span>{' '}
            {featurePerformance.sort((a, b) => b.avgQuality - a.avgQuality)[0]?.featureName || 'None'} (
            {featurePerformance.sort((a, b) => b.avgQuality - a.avgQuality)[0]?.avgQuality.toFixed(1) || '0'}/5)
          </li>
          <li>
            ✓ <span className="font-semibold">Overall Trend:</span> Your prompts have achieved an average quality of{' '}
            <span className="font-bold text-accent-600">{summary.avgQualityOverall.toFixed(1)}/5</span> across{' '}
            <span className="font-bold">{summary.totalUsages}</span> tests.
          </li>
        </ul>
      </div>
    </div>
  );
}