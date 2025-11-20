"use client"

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { GithubIcon, Loader } from 'lucide-react'
import React, { useTransition } from 'react'
import { authClient } from '@/lib/auth-client'
import { toast } from 'sonner'

export function LoginForm() {
  const [githubPending, startGithubTransition] = useTransition()

  async function signWithGitub() {
    startGithubTransition(async () => {
      await authClient.signIn.social({
        provider: 'github',
        callbackURL: '/',
        fetchOptions: {
          onSuccess: () => {
            toast.success("Entrando com o Github, redirecionando...")
          },

          onError: (error) => {
            toast.error("Erro interno do servidor")
          }
        },

      })
    })
  }

  return (
    <Card>
      <div className='grid gap-2 ml-6'>
        <CardTitle className='text-xl'>Bem vindo de volta!</CardTitle>
        <CardDescription>Entre com sua conta do Github ou com seu e-mail</CardDescription>
      </div>

      <CardContent className='flex flex-col gap-4'>
        <Button
          disabled={githubPending}
          onClick={signWithGitub}
          className='w-full'
          variant={'outline'}
        >
          {githubPending ? (
            <>
              <Loader className='size-4 animate-spin' />
              <span>Carregando...</span>
            </>
          ) : (
            <>
              <GithubIcon className='size-4' />
              Entrar usando o Github
            </>
          )}

        </Button>

        <div className='relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border'>
          <span className='relative z-10 bg-card px-2 text-muted-foreground'>ou entre com</span>
        </div>

        <div className='grid gap-3'>
          <div className='grid gap-2'>
            <Label htmlFor='email'>Email</Label>
            <Input type='email' placeholder='email@exemplo.com' />
          </div>

          <Button>Entrar com o Email</Button>
        </div>
      </CardContent>
    </Card>
  )
}