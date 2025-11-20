import { buttonVariants } from '@/components/ui/button'
import { ArrowBigLeft } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { ReactNode } from 'react'
import Logo from '@/public/logo.png'

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className='relative flex min-h-svh flex-col items-center justify-center'>

      <Link href='/' className={buttonVariants({
        variant: 'outline',
        className: 'absolute top-4 left-4'
      })}>
        <ArrowBigLeft className='size-4' />
        Voltar
      </Link>
      <div className='flex w-full max-w-sm flex-col gap-6'>
        <Link href='/' className='flex items-center justify-center gap-2 self-center font-medium'>
          <Image src={Logo} alt='Logo' width={180} height={180} />
          <span className='absolute pt-29 pl-22 text-shadow-fuchsia-300'>LMS</span>
        </Link>
        {children}

        <div className='text-balance text-center text-xs text-muted-foreground'>
          Ao fazer login, você estará automaticamente aceitando os nossos <span className='hover:text-primary hover:underline'>Termos de serviço</span>
          {" "}
          e <span className='hover:text-primary hover:underline'>Políticas de Privacidade</span>.
        </div>
      </div>
    </div>
  )
}
