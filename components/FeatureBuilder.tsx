import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Trash2, Edit2, Plus } from 'lucide-react';

export default function FeatureBuilder() {
  const { features, addFeature, deleteFeature, updateFeature } = useAppStore();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    modifier: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.description.trim() || !formData.modifier.trim()) {
      alert('All fields are required');
      return;
    }

    if (editingId) {
      updateFeature(editingId, {
        name: formData.name,
        description: formData.description,
        modifier: formData.modifier,
      });
      setEditingId(null);
    } else {
      addFeature({
        name: formData.name,
        description: formData.description,
        modifier: formData.modifier,
        isActive: true,
      });
    }

    setFormData({ name: '', description: '', modifier: '' });
    setIsAdding(false);
  };

  const startEdit = (id: string) => {
    const feature = features.find((f) => f.id === id);
    if (feature) {
      setEditingId(id);
      setFormData({
        name: feature.name,
        description: feature.description,
        modifier: feature.modifier,
      });
      setIsAdding(true);
    }
  };

  const exampleFeatures = [
    {
      name: 'Step by Step',
      description: 'Encourage the model to think through the problem step by step',
      modifier: 'Please solve this step by step.',
    },
    {
      name: 'Be Concise',
      description: 'Request short, direct answers',
      modifier: 'Keep your response concise and to the point.',
    },
    {
      name: 'Include Examples',
      description: 'Ask for concrete examples in responses',
      modifier: 'Include concrete examples in your response.',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Custom Features</h2>
          <p className="text-gray-600 text-sm mt-1">
            Create reusable prompt modifiers that enhance your prompts
          </p>
        </div>
        {!isAdding && (
          <button
            onClick={() => {
              setIsAdding(true);
              setEditingId(null);
              setFormData({ name: '', description: '', modifier: '' });
            }}
            className="flex items-center gap-2 bg-accent-500 text-white px-4 py-2 rounded-lg hover:bg-accent-600 transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Feature
          </button>
        )}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-semibold text-blue-900 mb-2">💡 Feature Building Tips</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>✓ Features are prompt modifications that can be applied to any prompt</li>
          <li>✓ A good feature is specific and reusable across multiple prompts</li>
          <li>✓ Keep modifiers concise - they'll be appended to your base prompt</li>
          <li>✓ Test features with different prompts to find the best combinations</li>
        </ul>
      </div>

      {isAdding && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm space-y-4"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Feature Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Step-by-Step Thinking"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <input
              type="text"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="What does this feature do?"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Prompt Modifier Text
            </label>
            <textarea
              value={formData.modifier}
              onChange={(e) => setFormData({ ...formData, modifier: e.target.value })}
              placeholder="e.g., Think through this step by step before answering."
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent outline-none font-mono text-sm"
            />
            <p className="text-xs text-gray-500 mt-2">
              This text will be appended to your prompt when this feature is active
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 bg-accent-500 text-white px-4 py-2 rounded-lg hover:bg-accent-600 transition-colors font-medium"
            >
              {editingId ? 'Update Feature' : 'Create Feature'}
            </button>
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors font-medium"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-4">
        {features.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-500 mb-4">No custom features yet</p>
            <p className="text-sm text-gray-400 mb-4">Try creating one of these examples:</p>
            <div className="space-y-2 text-left max-w-md mx-auto">
              {exampleFeatures.map((ex, i) => (
                <div key={i} className="text-sm text-gray-600 border-l-2 border-blue-200 pl-3">
                  <p className="font-medium">{ex.name}</p>
                  <p className="text-xs">{ex.description}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          features.map((feature) => (
            <div key={feature.id} className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900">{feature.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{feature.description}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(feature.id)}
                    className="p-2 text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteFeature(feature.id)}
                    className="p-2 text-gray-500 hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-sm bg-gray-50 p-3 rounded font-mono text-gray-700">
                "{feature.modifier}"
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}