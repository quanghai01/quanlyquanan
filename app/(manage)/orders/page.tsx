'use client'

import OrderTable from './order-table'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ShoppingBag, Clock, CheckCircle2, AlertCircle, Calendar as CalendarIcon, FilterX } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import orderApiRequest from '@/apiRequests/order'
import { OrderStatus } from '@/app/constants/type'
import { useState, useEffect } from 'react'
import { format, startOfDay, endOfDay } from 'date-fns'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import socket from '@/lib/socket'
import { toast as sonnerToast } from 'sonner'

export default function OrdersPage() {
    const [fromDate, setFromDate] = useState<string>(format(startOfDay(new Date()), "yyyy-MM-dd'T'HH:mm"))
    const [toDate, setToDate] = useState<string>(format(endOfDay(new Date()), "yyyy-MM-dd'T'HH:mm"))

    const { data, isLoading, refetch } = useQuery({
        queryKey: ['orders', fromDate, toDate],
        queryFn: () => orderApiRequest.getList({
            fromDate: new Date(fromDate),
            toDate: new Date(toDate)
        })
    })

    useEffect(() => {
        function onConnect() {
            console.log('Socket connected')
        }

        function onDisconnect() {
            console.log('Socket disconnected')
        }

        function onNewOrder() {
            sonnerToast.success('Có đơn hàng mới!', {
                description: 'Vui lòng kiểm tra danh sách đơn hàng.'
            })
            refetch()
        }

        function onUpdateOrder() {
            refetch()
        }

        if (socket.connected) {
            onConnect()
        }

        socket.on('connect', onConnect)
        socket.on('disconnect', onDisconnect)
        socket.on('new-order', onNewOrder)
        socket.on('update-order', onUpdateOrder)

        return () => {
            socket.off('connect', onConnect)
            socket.off('disconnect', onDisconnect)
            socket.off('new-order', onNewOrder)
            socket.off('update-order', onUpdateOrder)
        }
    }, [refetch])

    const orders = data?.payload.data || []

    const stats = {
        pending: orders.filter(o => o.status === OrderStatus.Pending).length,
        processing: orders.filter(o => o.status === OrderStatus.Processing).length,
        delivered: orders.filter(o => o.status === OrderStatus.Delivered).length,
        rejected: orders.filter(o => o.status === OrderStatus.Rejected).length
    }

    const resetFilter = () => {
        setFromDate(format(startOfDay(new Date()), "yyyy-MM-dd'T'HH:mm"))
        setToDate(format(endOfDay(new Date()), "yyyy-MM-dd'T'HH:mm"))
    }

    return (
        <div className='flex flex-col gap-8 animate-in fade-in duration-700'>
            <div className='flex flex-col md:flex-row md:items-end justify-between gap-6'>
                <div>
                    <h1 className='text-4xl font-black text-zinc-900 tracking-tight'>Quản lý đơn hàng</h1>
                    <p className='text-zinc-500 font-medium mt-1'>Theo dõi và xử lý các yêu cầu từ khách hàng.</p>
                </div>

                <div className='flex flex-wrap items-center gap-3 bg-white p-3 rounded-[1.5rem] shadow-xl shadow-zinc-200/50 border border-zinc-100'>
                    <div className='flex flex-col gap-1'>
                        <span className='text-[10px] font-bold text-zinc-400 uppercase ml-2'>Từ ngày</span>
                        <Input
                            type='datetime-local'
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                            className='h-10 rounded-xl border-zinc-100 bg-zinc-50 font-bold text-xs'
                        />
                    </div>
                    <div className='flex flex-col gap-1'>
                        <span className='text-[10px] font-bold text-zinc-400 uppercase ml-2'>Đến ngày</span>
                        <Input
                            type='datetime-local'
                            value={toDate}
                            onChange={(e) => setToDate(e.target.value)}
                            className='h-10 rounded-xl border-zinc-100 bg-zinc-50 font-bold text-xs'
                        />
                    </div>
                    <div className='flex items-end h-full pt-4'>
                        <Button
                            variant='ghost'
                            size='icon'
                            onClick={resetFilter}
                            className='h-10 w-10 rounded-xl hover:bg-rose-50 hover:text-rose-500 transition-colors'
                            title="Reset về hôm nay"
                        >
                            <FilterX className='h-5 w-5' />
                        </Button>
                    </div>
                </div>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
                <Card className='rounded-[2rem] border-none shadow-xl shadow-zinc-200/50 bg-white group hover:scale-105 transition-all duration-300'>
                    <CardHeader className='pb-2 flex flex-row items-center justify-between'>
                        <CardTitle className='text-sm font-bold text-zinc-500'>Đang chờ</CardTitle>
                        <div className='bg-orange-100 p-2 rounded-xl group-hover:bg-orange-500 group-hover:text-white transition-colors'>
                            <Clock className='h-4 w-4 text-orange-600 group-hover:text-white' />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className='text-3xl font-black text-zinc-900'>{stats.pending}</div>
                        <p className='text-[10px] text-orange-600 font-bold mt-1 uppercase'>Cần xử lý ngay</p>
                    </CardContent>
                </Card>

                <Card className='rounded-[2rem] border-none shadow-xl shadow-zinc-200/50 bg-white group hover:scale-105 transition-all duration-300'>
                    <CardHeader className='pb-2 flex flex-row items-center justify-between'>
                        <CardTitle className='text-sm font-bold text-zinc-500'>Đang nấu</CardTitle>
                        <div className='bg-blue-100 p-2 rounded-xl group-hover:bg-blue-500 group-hover:text-white transition-colors'>
                            <ShoppingBag className='h-4 w-4 text-blue-600 group-hover:text-white' />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className='text-3xl font-black text-zinc-900'>{stats.processing}</div>
                        <p className='text-[10px] text-blue-600 font-bold mt-1 uppercase'>Trong nhà bếp</p>
                    </CardContent>
                </Card>

                <Card className='rounded-[2rem] border-none shadow-xl shadow-zinc-200/50 bg-white group hover:scale-105 transition-all duration-300'>
                    <CardHeader className='pb-2 flex flex-row items-center justify-between'>
                        <CardTitle className='text-sm font-bold text-zinc-500'>Chờ giao</CardTitle>
                        <div className='bg-purple-100 p-2 rounded-xl group-hover:bg-purple-500 group-hover:text-white transition-colors'>
                            <CheckCircle2 className='h-4 w-4 text-purple-600 group-hover:text-white' />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className='text-3xl font-black text-zinc-900'>{stats.delivered}</div>
                        <p className='text-[10px] text-purple-600 font-bold mt-1 uppercase'>Sẵn sàng phục vụ</p>
                    </CardContent>
                </Card>

                <Card className='rounded-[2rem] border-none shadow-xl shadow-zinc-200/50 bg-white group hover:scale-105 transition-all duration-300'>
                    <CardHeader className='pb-2 flex flex-row items-center justify-between'>
                        <CardTitle className='text-sm font-bold text-zinc-500'>Bị từ chối</CardTitle>
                        <div className='bg-rose-100 p-2 rounded-xl group-hover:bg-rose-500 group-hover:text-white transition-colors'>
                            <AlertCircle className='h-4 w-4 text-rose-600 group-hover:text-white' />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className='text-3xl font-black text-zinc-900'>{stats.rejected}</div>
                        <p className='text-[10px] text-rose-600 font-bold mt-1 uppercase'>Hủy trong ngày</p>
                    </CardContent>
                </Card>
            </div>

            <OrderTable data={orders} isLoading={isLoading} refetch={refetch} />
        </div>
    )
}
