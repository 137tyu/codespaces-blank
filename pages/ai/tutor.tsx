import { useState } from 'react'
import NavBar from '../../components/NavBar'

export default function AITutor() {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)

  async function ask(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    const res = await fetch('/api/ai/tutor', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question }) })
    const data = await res.json()
    setAnswer(data.answer)
    setLoading(false)
  }

  return (
    <div>
      <NavBar />
      <div className="container mx-auto p-6">
        <h1 className="text-2xl font-semibold">AI Tutor</h1>
        <form onSubmit={ask} className="mt-6">
          <textarea className="w-full border p-3 rounded" rows={4} value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Ask a question about your materials" />
          <div className="mt-3">
            <button disabled={loading} className="px-4 py-2 bg-primary text-white rounded">{loading ? 'Thinking...' : 'Ask AI'}</button>
          </div>
        </form>
        {answer && <div className="mt-6 bg-white shadow rounded-lg p-6"><h3 className="font-medium">Answer</h3><p className="mt-2">{answer}</p></div>}
      </div>
    </div>
  )
}
