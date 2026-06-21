import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  const { topic } = req.body
  // Generate a few simple multiple-choice questions as a stub
  const questions = [1,2,3,4,5].map(i => ({
    id: i,
    question: `Sample question ${i} about ${topic}`,
    choices: ['A', 'B', 'C', 'D'],
    answer: 'A'
  }))
  res.status(200).json({ questions })
}
