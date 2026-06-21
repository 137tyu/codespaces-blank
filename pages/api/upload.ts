import type { NextApiRequest, NextApiResponse } from 'next'
import formidable from 'formidable'
import fs from 'fs'
import { prisma } from '../../lib/prisma'
import path from 'path'

export const config = {
  api: {
    bodyParser: false,
  },
}

const uploadDir = path.join(process.cwd(), 'public', 'uploads')
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true })

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()

  const form = formidable({ uploadDir, keepExtensions: true })

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: 'Upload error' })

    const file = files.file as formidable.File
    if (!file) return res.status(400).json({ error: 'No file' })

    // For demo purposes associate with a demo user
    const demoUser = await prisma.user.findFirst()
    await prisma.upload.create({
      data: {
        userId: demoUser?.id || 'unknown',
        filename: file.originalFilename || file.newFilename,
        src: `/uploads/${path.basename(file.filepath)}`,
        size: file.size || 0,
        mime: file.mimetype || 'application/octet-stream'
      }
    })

    res.status(200).json({ ok: true })
  })
}
