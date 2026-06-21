import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  const { text } = req.body
  // Very simple summary stub
  const summary = text ? text.split('.').slice(0, 2).join('.').trim() + '.' : ''
  res.status(200).json({ summary })
}
