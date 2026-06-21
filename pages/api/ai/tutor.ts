import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  const { question } = req.body
  // Stubbed AI response — replace with real AI integration
  res.status(200).json({ answer: `This is a helpful answer to: ${question}` })
}
