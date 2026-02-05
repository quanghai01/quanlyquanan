'use client'

import Link from 'next/link'
import LogoutButton from '@/components/auth/logout-button'
import NavItems from '@/components/layouts/nav-items'
import { Package2, Menu, X, User } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

import { useQuery } from '@tanstack/react-query'
import accountApiRequest from '@/apiRequests/account'
import { Role } from '@/app/constants/type'

export default function ManageLayout({
    children
}: {
    children: React.ReactNode
}) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const { data } = useQuery({
        queryKey: ['account-me'],
        queryFn: () => accountApiRequest.me()
    })

    const user = data?.payload.data
    const role = user?.role as (typeof Role)[keyof typeof Role]

    return (
        <div className='grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr] bg-muted/40'>
            {/* Sidebar Desktop */}
            <div className='hidden border-r bg-background md:block sticky top-0 h-screen'>
                <div className='flex h-full flex-col gap-2'>
                    <div className='flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6'>
                        <Link href='/dashboard' className='flex items-center gap-2 font-semibold hover:opacity-80 transition-opacity'>
                            <Package2 className='h-6 w-6 text-primary' />
                            <span className='text-primary font-bold'>Quán Ăn Pro</span>
                        </Link>
                    </div>
                    <div className='flex-1 py-4 overflow-y-auto'>
                        <NavItems role={role} />
                    </div>
                    <div className='p-4 border-t bg-background'>
                        <LogoutButton />
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className='flex flex-col'>
                {/* Header (Visible on Mobile & Desktop) */}
                <header className='sticky top-0 z-20 flex h-14 items-center gap-4 border-b bg-background px-4 lg:h-[60px] lg:px-6'>
                    {/* Mobile Menu Toggle */}
                    <Button
                        variant='ghost'
                        size='icon'
                        className='md:hidden'
                        onClick={() => setIsMobileMenuOpen(true)}
                    >
                        <Menu className='h-6 w-6' />
                        <span className='sr-only'>Open menu</span>
                    </Button>

                    <div className='flex w-full items-center gap-4 md:gap-8'>
                        <div className='md:hidden flex items-center gap-2 font-semibold'>
                            <Package2 className='h-6 w-6 text-primary' />
                            <span className='text-sm font-bold'>Quán Ăn Pro</span>
                        </div>

                        <div className='ml-auto flex items-center gap-4'>
                            {/* User Info Display */}
                            <div className='flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50 border text-sm font-medium'>
                                <div className='h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-[10px] font-bold'>
                                    {user?.name?.charAt(0) || <User className='h-3 w-3' />}
                                </div>
                                <span className='hidden sm:inline'>{user?.name || 'Loading...'}</span>
                                {role && (
                                    <span className='hidden lg:inline-block px-2 py-0.5 rounded-md bg-primary/10 text-[10px] uppercase font-bold text-primary'>
                                        {role}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Mobile Sidebar Overlay */}
                {isMobileMenuOpen && (
                    <div className='fixed inset-0 z-50 md:hidden'>
                        <div
                            className='fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity'
                            onClick={() => setIsMobileMenuOpen(false)}
                        />
                        <div className='fixed inset-y-0 left-0 w-[280px] bg-background shadow-2xl transition-transform flex flex-col'>
                            <div className='flex h-14 items-center justify-between border-b px-6'>
                                <Link href='/dashboard' className='flex items-center gap-2 font-semibold'>
                                    <Package2 className='h-6 w-6 text-primary' />
                                    <span className='text-primary font-bold'>Quán Ăn Pro</span>
                                </Link>
                                <Button variant='ghost' size='icon' onClick={() => setIsMobileMenuOpen(false)}>
                                    <X className='h-6 w-6' />
                                </Button>
                            </div>
                            <div className='flex-1 py-6' onClick={() => setIsMobileMenuOpen(false)}>
                                <NavItems role={role} />
                            </div>
                            <div className='p-4 border-t'>
                                <LogoutButton />
                            </div>
                        </div>
                    </div>
                )}

                <main className='flex-1 p-4 lg:p-8'>
                    {children}
                </main>
            </div>
        </div>
    )
}
