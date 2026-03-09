import type { NextApiRequest, NextApiResponse } from 'next';
import { useAppStore } from '@/lib/store';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const store = useAppStore.getState();

  if (req.method === 'GET') {
    res.status(200).json(store.prompts);
  } else if (req.method === 'POST') {
    const { title, content, tags = [] } = req.body;

    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    store.addPrompt({
      title,
      content,
      features: [],
      tags,
    });

    res.status(201).json({ message: 'Prompt created successfully' });
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}