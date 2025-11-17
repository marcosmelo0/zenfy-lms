import { ThemeToggle } from '@/components/ui/themeToggle'
import Image from "next/image"

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className='text-2xl text-cyan-400'>Olá mundo</h1>

      <ThemeToggle />
    </div>
  )
}
