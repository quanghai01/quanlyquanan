'use client'

import accountApiRequest from '@/apiRequests/account'
import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2, User, Mail, Shield, TrendingUp, UtensilsCrossed, Users } from 'lucide-react'

export default function Dashboard() {
    const { data, isLoading } = useQuery({
        queryKey: ['account-me'],
        queryFn: () => accountApiRequest.me()
    })

    const profile = data?.payload.data

    if (isLoading) {
        return (
            <div className='flex h-[60vh] items-center justify-center'>
                <div className='flex flex-col items-center gap-3'>
                    <Loader2 className='h-10 w-10 animate-spin text-primary' />
                    <p className='text-sm text-muted-foreground'>Đang tải...</p>
                </div>
            </div>
        )
    }

    return (
        <div className='flex flex-col gap-6 animate-in fade-in duration-500'>
            {/* Header */}
            <div className='flex flex-col gap-1'>
                <h1 className='text-3xl md:text-4xl font-semibold tracking-tight'>
                    Xin chào, {profile?.name}! 👋
                </h1>
                <p className='text-muted-foreground'>
                    Chào mừng bạn quay trở lại với hệ thống quản lý
                </p>
            </div>

            {/* Stats Cards */}
            <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
                <Card className='border-border/60 shadow-sm hover:shadow-md transition-shadow rounded-xl'>
                    <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                        <CardTitle className='text-sm font-medium text-muted-foreground'>Tên người dùng</CardTitle>
                        <div className='h-8 w-8 rounded-lg bg-blue-50 flex items-center justify-center'>
                            <User className='h-4 w-4 text-blue-600' />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className='text-2xl font-semibold'>{profile?.name}</div>
                    </CardContent>
                </Card>

                <Card className='border-border/60 shadow-sm hover:shadow-md transition-shadow rounded-xl'>
                    <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                        <CardTitle className='text-sm font-medium text-muted-foreground'>Email</CardTitle>
                        <div className='h-8 w-8 rounded-lg bg-emerald-50 flex items-center justify-center'>
                            <Mail className='h-4 w-4 text-emerald-600' />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className='text-xl font-semibold truncate'>{profile?.email}</div>
                    </CardContent>
                </Card>

                <Card className='border-border/60 shadow-sm hover:shadow-md transition-shadow rounded-xl'>
                    <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                        <CardTitle className='text-sm font-medium text-muted-foreground'>Vai trò</CardTitle>
                        <div className='h-8 w-8 rounded-lg bg-purple-50 flex items-center justify-center'>
                            <Shield className='h-4 w-4 text-purple-600' />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className='text-2xl font-semibold capitalize'>{profile?.role}</div>
                    </CardContent>
                </Card>
            </div>

            {/* Quick Stats */}
            <div className='grid gap-4 md:grid-cols-3'>
                <Card className='border-border/60 shadow-sm rounded-xl'>
                    <CardHeader className='pb-3'>
                        <div className='flex items-center justify-between'>
                            <CardTitle className='text-sm font-medium text-muted-foreground'>Tổng món ăn</CardTitle>
                            <UtensilsCrossed className='h-4 w-4 text-muted-foreground' />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className='text-3xl font-semibold'>24</div>
                        <p className='text-xs text-muted-foreground mt-1'>+2 món mới tuần này</p>
                    </CardContent>
                </Card>

                <Card className='border-border/60 shadow-sm rounded-xl'>
                    <CardHeader className='pb-3'>
                        <div className='flex items-center justify-between'>
                            <CardTitle className='text-sm font-medium text-muted-foreground'>Đơn hàng hôm nay</CardTitle>
                            <TrendingUp className='h-4 w-4 text-muted-foreground' />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className='text-3xl font-semibold'>12</div>
                        <p className='text-xs text-muted-foreground mt-1'>+8% so với hôm qua</p>
                    </CardContent>
                </Card>

                <Card className='border-border/60 shadow-sm rounded-xl'>
                    <CardHeader className='pb-3'>
                        <div className='flex items-center justify-between'>
                            <CardTitle className='text-sm font-medium text-muted-foreground'>Khách hàng</CardTitle>
                            <Users className='h-4 w-4 text-muted-foreground' />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className='text-3xl font-semibold'>156</div>
                        <p className='text-xs text-muted-foreground mt-1'>+12 khách mới tháng này</p>
                    </CardContent>
                </Card>
            </div>

            {/* Welcome Message */}
            <Card className='border-border/60 shadow-sm rounded-xl bg-gradient-to-br from-primary/5 to-primary/10'>
                <CardContent className='pt-6'>
                    <div className='flex items-start gap-4'>
                        <div className='h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0'>
                            <Shield className='h-6 w-6 text-primary' />
                        </div>
                        <div className='flex-1'>
                            <h3 className='font-semibold text-lg mb-1'>Bắt đầu ngày mới</h3>
                            <p className='text-muted-foreground text-sm leading-relaxed'>
                                Hệ thống đang hoạt động tốt. Bạn có thể bắt đầu quản lý món ăn, đơn hàng và theo dõi doanh thu ngay hôm nay!
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
