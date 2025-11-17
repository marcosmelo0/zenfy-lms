import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { GithubIcon } from 'lucide-react'
import React from 'react'

export default function LoginPage() {
  return (
    <Card>
      <div className='grid gap-2 ml-6'>
        <CardTitle className='text-xl'>Bem vindo de volta!</CardTitle>
        <CardDescription>Entre com sua conta do Github</CardDescription>
      </div>

      <CardContent className='flex flex-col gap-4'>
        <Button className='w-full' variant={'outline'}>
          <GithubIcon className='size-4' />
          Entrar com Github
        </Button>

        <div className='relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border'>
          <span className='relative z-10 bg-card px-2 text-muted-foreground'>ou continue com</span>
        </div>

        <div className='grid gap-3'>
          <div className='grid gap-2'>
            <Label htmlFor='email'>Email</Label>
            <Input type='email' placeholder='email@exemplo.com' />
          </div>

          <Button>Continuar com o Email</Button>
        </div>
      </CardContent>
    </Card>

  )
}
