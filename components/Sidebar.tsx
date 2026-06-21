import Link from 'next/link'

export default function Sidebar() {
  return (
    <aside className="w-64 hidden md:block">
      <nav className="space-y-2">
        <Link href="/"><a className="block p-3 rounded hover:bg-gray-50">Dashboard</a></Link>
        <Link href="/ai/tutor"><a className="block p-3 rounded hover:bg-gray-50">AI Tutor</a></Link>
        <Link href="/planner"><a className="block p-3 rounded hover:bg-gray-50">Homework Planner</a></Link>
        <Link href="/analytics"><a className="block p-3 rounded hover:bg-gray-50">Analytics</a></Link>
        <Link href="/admin"><a className="block p-3 rounded hover:bg-gray-50">Admin</a></Link>
      </nav>
    </aside>
  )
}
