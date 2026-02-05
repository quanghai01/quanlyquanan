'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import authApiRequest from '@/apiRequests/auth'
import { useRouter } from 'next/navigation'
import { handleErrorApi } from '@/lib/utils'
import { toast } from 'sonner'

export default function LogoutButton() {
    const router = useRouter()

    const handleLogout = async () => {
        try {
            await authApiRequest.logout()
            toast.success('Đăng xuất thành công')
            router.push('/login')
            router.refresh()
        } catch (error) {
            handleErrorApi({ error })
        }
    }

    return (
        <Button variant='destructive' className='w-full' onClick={handleLogout}>
            Đăng xuất
        </Button>
    )
}
