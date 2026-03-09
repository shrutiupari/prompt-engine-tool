import type { NextApiRequest, NextApiResponse } from 'next';
import { useAppStore } from '@/lib/store';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const store = useAppStore.getState();

  const topPrompts = store.getTopPrompts();

  const totalPrompts = store.prompts.length;
  const totalFeatures = store.features.length;
  const totalUsages = store.usageLogs.length;
  const avgQualityOverall =
    store.prompts.reduce((sum, p) => sum + p.avgQuality, 0) / totalPrompts || 0;

  const featurePerformance = store.features.map((feature) => {
    const usagesWithFeature = store.usageLogs.filter((log) => log.features.includes(feature.id));
    const avgQuality =
      usagesWithFeature.length > 0
        ? usagesWithFeature.reduce((sum, log) => sum + log.quality, 0) / usagesWithFeature.length
        : 0;

    return {
      featureName: feature.name,
      timesUsed: usagesWithFeature.length,
      avgQuality: parseFloat(avgQuality.toFixed(2)),
    };
  });

  const dailyUsage = Array.from({ length: 7 }).map((_, i) => ({
    day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
    usage: Math.floor(Math.random() * 20) + 5,
  }));

  res.status(200).json({
    summary: {
      totalPrompts,
      totalFeatures,
      totalUsages,
      avgQualityOverall: parseFloat(avgQualityOverall.toFixed(2)),
    },
    topPrompts: topPrompts.map((p) => ({
      id: p.id,
      title: p.title,
      usageCount: p.usageCount,
      avgQuality: parseFloat(p.avgQuality.toFixed(2)),
    })),
    featurePerformance,
    dailyUsage,
  });
}