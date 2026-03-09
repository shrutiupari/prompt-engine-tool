import type { NextApiRequest, NextApiResponse } from 'next';
import { generateMockResponse } from '@/lib/prompting-utils';
import { useAppStore } from '@/lib/store';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { promptId, userInput, features = [] } = req.body;
  const store = useAppStore.getState();

  const prompt = store.prompts.find((p) => p.id === promptId);
  if (!prompt) {
    return res.status(404).json({ error: 'Prompt not found' });
  }

  const activeFeatures = store.features.filter((f) => features.includes(f.id) && f.isActive);

  let fullPrompt = prompt.content;
  activeFeatures.forEach((feature) => {
    fullPrompt += ' ' + feature.modifier;
  });
  fullPrompt += ` User input: ${userInput}`;

  const result = generateMockResponse(fullPrompt);
  const quality = Math.floor(Math.random() * 5) + 1;
  
  store.logUsage({
    promptId,
    features,
    result,
    quality,
  });

  res.status(200).json({
    success: true,
    result,
    quality,
    featuresApplied: activeFeatures.map((f) => f.name),
  });
}