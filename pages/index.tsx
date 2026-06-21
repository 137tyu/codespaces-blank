import Head from 'next/head'
import Link from 'next/link'
import NavBar from '../components/NavBar'
import Sidebar from '../components/Sidebar'
import FileUploader from '../components/FileUploader'

export default function Dashboard() {
  return (
    <div>
      <Head>
        <title>StudyFlow AI — Dashboard</title>
      </Head>
      <NavBar />
      <div className="flex container mx-auto px-6 py-8 gap-6">
        <Sidebar />
        <main className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">Welcome back</h2>
              <p className="text-muted">Your study hub — AI tools, uploads, and planner</p>
              <FileUploader />
            </section>
            <section className="space-y-4">
              <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg font-medium">AI Tutor</h3>
                <p className="mt-2 text-sm text-muted">Ask the AI about your uploaded materials.</p>
                <div className="mt-4">
                  <Link href="/ai/tutor"><a className="text-primary">Open AI Tutor →</a></Link>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}
