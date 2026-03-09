import { create } from 'zustand';

export interface CustomFeature {
  id: string;
  name: string;
  description: string;
  modifier: string;
  isActive: boolean;
  createdAt: string;
}

export interface Prompt {
  id: string;
  title: string;
  content: string;
  features: string[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
  usageCount: number;
  avgQuality: number;
}

export interface UsageLog {
  id: string;
  promptId: string;
  features: string[];
  result: string;
  quality: number;
  timestamp: string;
}

interface AppStore {
  prompts: Prompt[];
  features: CustomFeature[];
  usageLogs: UsageLog[];
  
  addPrompt: (prompt: Omit<Prompt, 'id' | 'createdAt' | 'updatedAt' | 'usageCount' | 'avgQuality'>) => void;
  updatePrompt: (id: string, prompt: Partial<Prompt>) => void;
  deletePrompt: (id: string) => void;
  
  addFeature: (feature: Omit<CustomFeature, 'id' | 'createdAt'>) => void;
  updateFeature: (id: string, feature: Partial<CustomFeature>) => void;
  deleteFeature: (id: string) => void;
  
  logUsage: (log: Omit<UsageLog, 'id' | 'timestamp'>) => void;
  
  getPromptStats: (promptId: string) => { avgQuality: number; usageCount: number };
  getTopPrompts: () => Prompt[];
}

export const useAppStore = create<AppStore>((set, get) => ({
  prompts: [
    {
      id: '1',
      title: 'Creative Writer',
      content: 'You are a creative writing assistant. Generate engaging stories based on user prompts.',
      features: [],
      tags: ['writing', 'creative'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      usageCount: 12,
      avgQuality: 4.5,
    },
  ],
  features: [
    {
      id: 'f1',
      name: 'Tone Modifier',
      description: 'Adjust the tone of responses (formal, casual, humorous)',
      modifier: 'Adjust your tone to be [tone]. ',
      isActive: true,
      createdAt: new Date().toISOString(),
    },
  ],
  usageLogs: [],

  addPrompt: (prompt) => {
    const newPrompt: Prompt = {
      ...prompt,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      usageCount: 0,
      avgQuality: 0,
    };
    set((state) => ({ prompts: [...state.prompts, newPrompt] }));
  },

  updatePrompt: (id, updates) => {
    set((state) => ({
      prompts: state.prompts.map((p) =>
        p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
      ),
    }));
  },

  deletePrompt: (id) => {
    set((state) => ({
      prompts: state.prompts.filter((p) => p.id !== id),
    }));
  },

  addFeature: (feature) => {
    const newFeature: CustomFeature = {
      ...feature,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };
    set((state) => ({ features: [...state.features, newFeature] }));
  },

  updateFeature: (id, updates) => {
    set((state) => ({
      features: state.features.map((f) => (f.id === id ? { ...f, ...updates } : f)),
    }));
  },

  deleteFeature: (id) => {
    set((state) => ({
      features: state.features.filter((f) => f.id !== id),
    }));
  },

  logUsage: (log) => {
    const newLog: UsageLog = {
      ...log,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
    };
    set((state) => {
      const updatedPrompts = state.prompts.map((p) => {
        if (p.id === log.promptId) {
          const newUsageCount = p.usageCount + 1;
          const newAvgQuality = (p.avgQuality * p.usageCount + log.quality) / newUsageCount;
          return { ...p, usageCount: newUsageCount, avgQuality: newAvgQuality };
        }
        return p;
      });
      return {
        prompts: updatedPrompts,
        usageLogs: [...state.usageLogs, newLog],
      };
    });
  },

  getPromptStats: (promptId) => {
    const state = get();
    const prompt = state.prompts.find((p) => p.id === promptId);
    return {
      avgQuality: prompt?.avgQuality || 0,
      usageCount: prompt?.usageCount || 0,
    };
  },

  getTopPrompts: () => {
    const state = get();
    return [...state.prompts].sort((a, b) => b.usageCount - a.usageCount).slice(0, 5);
  },
}));