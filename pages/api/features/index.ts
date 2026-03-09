import type { NextApiRequest, NextApiResponse } from 'next';
import { useAppStore } from '@/lib/store';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const store = useAppStore.getState();

  if (req.method === 'GET') {
    res.status(200).json(store.features);
  } else if (req.method === 'POST') {
    const { name, description, modifier } = req.body;

    if (!name || !description || !modifier) {
      return res.status(400).json({
        error: 'Name, description, and modifier are required',
      });
    }

    if (modifier.length < 5) {
      return res.status(400).json({
        error: 'Modifier must be at least 5 characters long',
      });
    }

    store.addFeature({
      name,
      description,
      modifier,
      isActive: true,
    });

    res.status(201).json({ message: 'Feature created successfully' });
  } else if (req.method === 'PUT') {
    const { id, ...updates } = req.body;

    if (!id) {
      return res.status(400).json({ error: 'Feature ID is required' });
    }

    store.updateFeature(id, updates);
    res.status(200).json({ message: 'Feature updated successfully' });
  } else if (req.method === 'DELETE') {
    const { id } = req.body;

    if (!id) {
      return res.status(400).json({ error: 'Feature ID is required' });
    }

    store.deleteFeature(id);
    res.status(200).json({ message: 'Feature deleted successfully' });
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}