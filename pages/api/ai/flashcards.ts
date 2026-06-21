import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  const { text } = req.body
  // Simple stub converting sentences into Q/A pairs
  const lines = (text || '').split('.').map(l => l.trim()).filter(Boolean)
  const cards = lines.slice(0, 10).map((l, i) => ({ front: `What is: ${l.slice(0, 50)}?`, back: l }))
  res.status(200).json({ cards })
}
