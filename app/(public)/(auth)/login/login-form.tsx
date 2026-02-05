'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { LoginBody, LoginBodyType } from '@/schemaValidations/auth.schema'
import { Field, FieldLabel, FieldError, FieldSeparator } from '@/components/ui/field'
import { Loader2, Mail, Lock, ShieldCheck } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import authApiRequest from '@/apiRequests/auth'
import { handleErrorApi } from '@/lib/utils'
import { toast } from 'sonner'
import { useMutation } from '@tanstack/react-query'

export default function LoginForm() {
    const router = useRouter()
    const loginMutation = useMutation({
        mutationFn: (body: LoginBodyType) => authApiRequest.login(body)
    })

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors }
    } = useForm<LoginBodyType>({
        resolver: zodResolver(LoginBody),
        defaultValues: {
            email: '',
            password: ''
        }
    })

    const onSubmit = async (values: LoginBodyType) => {
        if (loginMutation.isPending) return
        try {
            const result = await loginMutation.mutateAsync(values)
            toast.success(result.payload.message)
            router.push('/dashboard')
        } catch (error: any) {
            handleErrorApi({
                error,
                setError
            })
        }
    }

    return (
        <Card className='w-full max-w-md border-none shadow-xl bg-card/60 backdrop-blur-sm ring-1 ring-border'>
            <CardHeader className='space-y-3 pb-8 text-center'>
                <div className='flex justify-center'>
                    <div className='rounded-2xl bg-primary/10 p-3 ring-8 ring-primary/5'>
                        <ShieldCheck className='h-8 w-8 text-primary' />
                    </div>
                </div>
                <div className='space-y-1'>
                    <CardTitle className='text-3xl font-bold tracking-tight'>Đăng nhập</CardTitle>
                    <CardDescription className='text-muted-foreground'>
                        Nhập thông tin của bạn để truy cập hệ thống quản trị
                    </CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className='space-y-5' noValidate>
                    <div className='grid gap-4'>
                        <Field>
                            <FieldLabel htmlFor='email' className='text-sm font-semibold'>
                                Email
                            </FieldLabel>
                            <div className='relative flex items-center group'>
                                <Mail className='absolute left-3.5 h-4.5 w-4.5 text-muted-foreground group-focus-within:text-primary transition-colors' />
                                <Input
                                    id='email'
                                    type='email'
                                    placeholder='admin@example.com'
                                    required
                                    {...register('email')}
                                    className={`pl-11 h-11 bg-muted/30 border-muted-foreground/20 focus:border-primary focus:ring-1 focus:ring-primary transition-all rounded-xl ${errors.email ? 'border-destructive focus:ring-destructive' : ''}`}
                                />
                            </div>
                            <FieldError errors={[errors.email]} />
                        </Field>

                        <Field>
                            <div className='flex items-center justify-between'>
                                <FieldLabel htmlFor='password' className='text-sm font-semibold'>
                                    Mật khẩu
                                </FieldLabel>
                                <Link
                                    href='/forgot-password'
                                    className='text-xs font-medium text-primary hover:text-primary/80 transition-colors'
                                >
                                    Quên mật khẩu?
                                </Link>
                            </div>
                            <div className='relative flex items-center group'>
                                <Lock className='absolute left-3.5 h-4.5 w-4.5 text-muted-foreground group-focus-within:text-primary transition-colors' />
                                <Input
                                    id='password'
                                    type={'password'}
                                    required
                                    {...register('password')}
                                    className={`pl-11 pr-5 h-11 bg-muted/30 border-muted-foreground/20 focus:border-primary focus:ring-1 focus:ring-primary transition-all rounded-xl ${errors.password ? 'border-destructive focus:ring-destructive' : ''}`}
                                />

                            </div>
                            <FieldError errors={[errors.password]} />
                        </Field>

                        <Button
                            type='submit'
                            className='w-full h-11 text-base font-bold rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/30 active:scale-[0.98] transition-all mt-2'
                            disabled={loginMutation.isPending}
                        >
                            {loginMutation.isPending ? (
                                <>
                                    <Loader2 className='mr-2 h-5 w-5 animate-spin' />
                                    Đang xử lý...
                                </>
                            ) : (
                                'Đăng nhập'
                            )}
                        </Button>

                        <FieldSeparator className='my-2'>Hoặc</FieldSeparator>

                        <div className='grid '>
                            <Button
                                variant='outline'
                                className='h-11 rounded-xl hover:bg-muted font-semibold active:scale-[0.98] transition-all'
                                type='button'
                            >
                                Google
                            </Button>

                        </div>
                    </div>
                </form>

                <p className='text-center text-sm text-muted-foreground mt-8'>
                    Chưa có tài khoản?{' '}
                    <Link href='/signup' className='font-bold text-primary hover:underline hover:text-primary/80'>
                        Đăng ký ngay
                    </Link>
                </p>
            </CardContent>
        </Card>
    )
}
