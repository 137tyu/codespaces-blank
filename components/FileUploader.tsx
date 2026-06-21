import { useRef, useState, type FormEvent } from 'react'

export default function FileUploader() {
  const fileRef = useRef<HTMLInputElement | null>(null)
  const [uploading, setUploading] = useState(false)

  async function onUpload(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!fileRef.current?.files?.length) return
    const file = fileRef.current.files[0]
    const form = new FormData()
    form.append('file', file)
    setUploading(true)
    try {
      await fetch('/api/upload', { method: 'POST', body: form })
      alert('Uploaded')
    } catch (err) {
      alert('Upload failed')
    } finally {
      setUploading(false)
    }
  }

  return (
    <form onSubmit={onUpload} className="bg-white shadow rounded-lg p-6">
      <label className="block text-sm font-medium">Upload study materials</label>
      <p className="text-muted text-sm">PDF, DOCX, PPTX, images</p>
      <div className="mt-4 flex gap-2">
        <input ref={fileRef} type="file" className="" />
        <button disabled={uploading} className="px-4 py-2 bg-primary text-white rounded">{uploading ? 'Uploading...' : 'Upload'}</button>
      </div>
    </form>
  )
}
