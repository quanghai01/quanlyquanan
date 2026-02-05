'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { GuestLoginBody, GuestLoginBodyType } from '@/schemaValidations/guest.schema'
import { useMutation } from '@tanstack/react-query'
import guestApiRequest from '@/apiRequests/guest'
import { handleErrorApi } from '@/lib/utils'
import { toast } from 'sonner'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Loader2, UtensilsCrossed } from 'lucide-react'

export default function TableForm({ tableNumber, token }: { tableNumber: number; token: string | null }) {
    const router = useRouter()

    const loginMutation = useMutation({
        mutationFn: (body: GuestLoginBodyType) => guestApiRequest.login(body)
    })

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors }
    } = useForm<GuestLoginBodyType>({
        resolver: zodResolver(GuestLoginBody),
        defaultValues: {
            name: '',
            tableNumber: tableNumber,
            token: token || ''
        }
    })

    useEffect(() => {
        if (!token) {
            toast.error('Token không hợp lệ hoặc thiếu')
        }
    }, [token])

    const onSubmit = async (data: GuestLoginBodyType) => {
        if (loginMutation.isPending) return
        try {
            const result = await loginMutation.mutateAsync(data)
            localStorage.setItem('accessToken', result.payload.data.accessToken)
            localStorage.setItem('refreshToken', result.payload.data.refreshToken)
            toast.success('Đăng nhập thành công')
            router.refresh()
            router.push('/menu')
        } catch (error) {
            handleErrorApi({ error, setError })
        }
    }

    return (
        <div className='min-h-screen flex items-center justify-center bg-[#fafaf9] p-4'>
            <Card className='w-full max-w-md rounded-[2.5rem] shadow-2xl border-none p-4'>
                <CardHeader className='text-center space-y-4'>
                    <div className='mx-auto h-20 w-20 bg-primary/10 rounded-[2rem] flex items-center justify-center ring-8 ring-primary/5'>
                        <UtensilsCrossed className='h-10 w-10 text-primary' />
                    </div>
                    <div>
                        <CardTitle className='text-3xl font-black text-zinc-900'>Welcome!</CardTitle>
                        <CardDescription className='text-zinc-500 font-medium mt-2'>
                            You are at Table <span className='text-primary font-bold'>#{tableNumber}</span>.
                            Please enter your name to view the menu.
                        </CardDescription>
                    </div>
                </CardHeader>
                <CardContent className='pt-6'>
                    <form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>
                        <div className='space-y-2'>
                            <Input
                                placeholder='Your name (e.g. John Doe)'
                                {...register('name')}
                                className='h-14 rounded-2xl border-zinc-100 bg-zinc-50 text-lg px-6 focus-visible:ring-primary/20 transition-all font-medium'
                            />
                            {errors.name && (
                                <p className='text-destructive text-sm font-bold ml-2'>{errors.name.message}</p>
                            )}
                        </div>

                        <Button
                            type='submit'
                            className='w-full h-14 rounded-2xl text-lg font-black shadow-xl shadow-primary/20 bg-primary hover:bg-primary/95 transition-all flex items-center justify-center gap-2'
                            disabled={loginMutation.isPending || !token}
                        >
                            {loginMutation.isPending ? (
                                <Loader2 className='h-6 w-6 animate-spin' />
                            ) : (
                                'Join the Feast'
                            )}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
