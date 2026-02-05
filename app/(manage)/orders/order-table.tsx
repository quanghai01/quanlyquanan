'use client'

import { useMutation } from '@tanstack/react-query'
import orderApiRequest from '@/apiRequests/order'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { formatCurrency, handleErrorApi } from '@/lib/utils'
import { toast } from 'sonner'
import { OrderStatus, OrderStatusValues } from '@/app/constants/type'
import { format } from 'date-fns'
import { Loader2, CheckCircle2, XCircle, Clock, ChefHat, Truck } from 'lucide-react'
import Image from 'next/image'
import { OrderSchema } from '@/schemaValidations/order.schema'
import { z } from 'zod'

type OrderItem = z.infer<typeof OrderSchema>

export default function OrderTable({
    data: orders,
    isLoading,
    refetch
}: {
    data: OrderItem[],
    isLoading: boolean,
    refetch: () => void
}) {
    const updateOrderMutation = useMutation({
        mutationFn: ({ orderId, status, dishId, quantity }: { orderId: number, status: string, dishId: number, quantity: number }) =>
            orderApiRequest.updateOrder(orderId, {
                status: status as any,
                dishId,
                quantity
            })
    })

    const handleStatusChange = async (orderId: number, status: string, dishId: number, quantity: number) => {
        try {
            await updateOrderMutation.mutateAsync({ orderId, status, dishId, quantity })
            toast.success('Cập nhật trạng thái thành công')
            refetch()
        } catch (error) {
            handleErrorApi({ error })
        }
    }

    if (isLoading) {
        return (
            <div className='flex items-center justify-center h-64 bg-white rounded-[2rem] shadow-sm'>
                <Loader2 className='h-8 w-8 animate-spin text-primary' />
            </div>
        )
    }

    const getStatusIcon = (status: string) => {
        switch (status) {
            case OrderStatus.Pending: return <Clock className='h-3 w-3 mr-1' />
            case OrderStatus.Processing: return <ChefHat className='h-3 w-3 mr-1' />
            case OrderStatus.Delivered: return <Truck className='h-3 w-3 mr-1' />
            case OrderStatus.Paid: return <CheckCircle2 className='h-3 w-3 mr-1' />
            case OrderStatus.Rejected: return <XCircle className='h-3 w-3 mr-1' />
            default: return null
        }
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case OrderStatus.Pending: return 'bg-orange-50 text-orange-700 border-orange-200'
            case OrderStatus.Processing: return 'bg-blue-50 text-blue-700 border-blue-200'
            case OrderStatus.Delivered: return 'bg-purple-50 text-purple-700 border-purple-200'
            case OrderStatus.Paid: return 'bg-emerald-50 text-emerald-700 border-emerald-200'
            case OrderStatus.Rejected: return 'bg-rose-50 text-rose-700 border-rose-200'
            default: return ''
        }
    }

    return (
        <div className='bg-white rounded-[2rem] shadow-xl shadow-zinc-200/50 border border-zinc-100 overflow-hidden'>
            <div className='overflow-x-auto'>
                <Table>
                    <TableHeader>
                        <TableRow className='hover:bg-transparent border-b border-zinc-50'>
                            <TableHead className='pl-6 py-5 font-bold text-zinc-900 w-[100px]'>Bàn</TableHead>
                            <TableHead className='font-bold text-zinc-900'>Khách hàng</TableHead>
                            <TableHead className='font-bold text-zinc-900'>Món ăn</TableHead>
                            <TableHead className='text-center font-bold text-zinc-900'>Số lượng</TableHead>
                            <TableHead className='text-right font-bold text-zinc-900'>Thành tiền</TableHead>
                            <TableHead className='text-center font-bold text-zinc-900'>Trạng thái</TableHead>
                            <TableHead className='pr-6 text-right font-bold text-zinc-900'>Thời gian</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {orders.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={7} className='h-64 text-center'>
                                    <div className='flex flex-col items-center gap-2 text-zinc-400'>
                                        <Clock className='h-10 w-10 opacity-20' />
                                        <p className='font-medium'>Chưa có đơn hàng nào cần xử lý</p>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ) : (
                            orders.map((order) => (
                                <TableRow key={order.id} className='group hover:bg-zinc-50/50 transition-colors border-b border-zinc-50'>
                                    <TableCell className='pl-6 py-4'>
                                        <Badge variant='outline' className='h-10 w-10 rounded-2xl flex items-center justify-center bg-zinc-900 text-white font-black border-none text-lg shadow-lg shadow-zinc-200'>
                                            {order.tableNumber}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <div className='flex flex-col'>
                                            <span className='font-bold text-zinc-900'>{order.guest?.name || 'Vãng lai'}</span>
                                            <span className='text-[10px] text-zinc-400 font-medium tracking-wider uppercase'>ID: #{order.id}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className='flex items-center gap-3'>
                                            <div className='relative h-12 w-12 rounded-2xl overflow-hidden border border-zinc-100 shadow-sm'>
                                                <Image
                                                    src={order.dishSnapshot.image}
                                                    alt={order.dishSnapshot.name}
                                                    fill
                                                    className='object-cover group-hover:scale-110 transition-transform duration-500'
                                                />
                                            </div>
                                            <div className='flex flex-col'>
                                                <span className='font-bold text-zinc-800 leading-none mb-1'>{order.dishSnapshot.name}</span>
                                                <span className='text-[10px] text-zinc-400 font-medium'>{formatCurrency(order.dishSnapshot.price)}</span>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className='text-center'>
                                        <span className='inline-flex items-center justify-center h-8 w-8 rounded-lg bg-zinc-100 font-black text-zinc-900 text-sm'>
                                            {order.quantity}
                                        </span>
                                    </TableCell>
                                    <TableCell className='text-right font-black text-primary text-lg'>
                                        {formatCurrency(order.dishSnapshot.price * order.quantity)}
                                    </TableCell>
                                    <TableCell>
                                        <div className='flex items-center justify-center'>
                                            <Select
                                                defaultValue={order.status}
                                                onValueChange={(value) => handleStatusChange(order.id, value, order.dishSnapshot.dishId || 0, order.quantity)}
                                                disabled={updateOrderMutation.isPending && updateOrderMutation.variables?.orderId === order.id}
                                            >
                                                <SelectTrigger className={`h-10 w-[170px] rounded-xl font-bold text-[10px] uppercase tracking-wider transition-all shadow-sm ${getStatusColor(order.status)}`}>
                                                    <div className='flex items-center'>
                                                        {updateOrderMutation.isPending && updateOrderMutation.variables?.orderId === order.id ? (
                                                            <Loader2 className='h-3 w-3 mr-2 animate-spin' />
                                                        ) : (
                                                            getStatusIcon(order.status)
                                                        )}
                                                        <SelectValue />
                                                    </div>
                                                </SelectTrigger>
                                                <SelectContent className='rounded-[1.5rem] border-zinc-100 shadow-2xl p-2'>
                                                    {OrderStatusValues.map((status) => (
                                                        <SelectItem
                                                            key={status}
                                                            value={status}
                                                            className='font-bold text-[10px] uppercase tracking-wider rounded-lg py-2.5 mb-1 last:mb-0 focus:bg-primary/5 focus:text-primary transition-colors'
                                                        >
                                                            <div className='flex items-center gap-2'>
                                                                {getStatusIcon(status)}
                                                                {status}
                                                            </div>
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </TableCell>
                                    <TableCell className='pr-6 text-right'>
                                        <div className='flex flex-col text-right'>
                                            <span className='text-sm font-black text-zinc-900 leading-none mb-1'>
                                                {format(new Date(order.createdAt), 'HH:mm')}
                                            </span>
                                            <span className='text-[10px] font-bold text-zinc-300 uppercase'>
                                                {format(new Date(order.createdAt), 'dd MMM')}
                                            </span>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
