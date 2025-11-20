"use client"

import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/ui/themeToggle'
import { authClient } from '@/lib/auth-client'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

export default function Home() {
  const router = useRouter()

  const { data: session } = authClient.useSession()

  async function signOut() {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login")
          toast.success("Deslogado com sucesso!")
        }
      }
    })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className='text-2xl text-cyan-400'>Olá mundo</h1>

      <ThemeToggle />

      {session ? (
        <div>
          <p>{session?.user.name}</p>
          <Button onClick={signOut}>Sair</Button>
        </div>
      ) : (
        <Button onClick={() => router.push("/login")}>Entrar</Button>
      )
      }
    </div >
  )
}
