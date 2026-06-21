import Link from 'next/link'
import { useTheme } from 'next-themes'

export default function NavBar() {
  const { theme, setTheme } = useTheme()
  return (
    <header className="w-full bg-transparent border-b">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/"><a className="text-xl font-bold">StudyFlow AI</a></Link>
        <div className="flex items-center gap-4">
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="px-3 py-2 rounded-md bg-gray-100">Toggle</button>
        </div>
      </div>
    </header>
  )
}
