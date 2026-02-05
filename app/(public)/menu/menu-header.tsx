'use client'

import { Button } from '@/components/ui/button'
import { Search, Utensils, LogOut } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import guestApiRequest from '@/apiRequests/guest'
import { toast } from 'sonner'

export default function MenuHeader() {
    const [isLogin, setIsLogin] = useState(false)
    const router = useRouter()

    useEffect(() => {
        // Kiểm tra xem có accessToken trong localStorage không (phía client)
        setIsLogin(Boolean(localStorage.getItem('accessToken')))
    }, [])

    const handleLogout = async () => {
        try {
            await guestApiRequest.logout()
            localStorage.removeItem('accessToken')
            localStorage.removeItem('refreshToken')
            setIsLogin(false)
            toast.success('Đã đăng xuất')
            router.push('/')
            router.refresh()
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <header className='fixed top-0 z-[100] w-full border-b bg-white/60 backdrop-blur-xl transition-all duration-300'>
            <div className='container mx-auto flex h-16 items-center justify-between px-4 md:px-8'>
                <Link href='/' className='flex items-center gap-2 hover:opacity-80 transition-opacity'>
                    <div className='flex h-9 w-9 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/20'>
                        <Utensils className='h-5 w-5 text-primary-foreground' />
                    </div>
                    <span className='text-xl font-black text-zinc-900 tracking-tight'>Quán Ăn <span className='text-primary'>Pro</span></span>
                </Link>

                <nav className='hidden md:flex items-center gap-8'>
                    <Link href='/' className='text-sm font-bold text-zinc-500 hover:text-primary transition-colors'>Home</Link>
                    <Link href='/menu' className='text-sm font-bold text-primary'>Menu</Link>
                    <Link href='/about' className='text-sm font-bold text-zinc-500 hover:text-primary transition-colors'>About</Link>
                    <Link href='/contact' className='text-sm font-bold text-zinc-500 hover:text-primary transition-colors'>Contact</Link>
                </nav>

                <div className='flex items-center gap-4'>
                    <Button variant='ghost' size='icon' className='rounded-xl text-zinc-500'>
                        <Search className='h-5 w-5' />
                    </Button>

                    {isLogin ? (
                        <Button
                            variant='outline'
                            onClick={handleLogout}
                            className='rounded-xl font-bold px-4 gap-2 border-zinc-200 hover:bg-zinc-50'
                        >
                            <LogOut className='h-4 w-4' />
                            Logout
                        </Button>
                    ) : (
                        <Link href='/login'>
                            <Button className='rounded-xl font-bold px-6 shadow-lg shadow-primary/10'>Login</Button>
                        </Link>
                    )}
                </div>
            </div>
        </header>
    )
}
