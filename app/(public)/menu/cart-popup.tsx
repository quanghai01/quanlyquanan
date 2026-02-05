'use client'

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { ShoppingBag, Plus, Minus, Trash2, Utensils } from 'lucide-react'
import { useCartStore } from '@/store/use-cart-store'
import Image from 'next/image'
import { formatCurrency, handleErrorApi } from '@/lib/utils'
import { useMutation } from '@tanstack/react-query'
import guestApiRequest from '@/apiRequests/guest'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'

export default function CartPopup({ children }: { children: React.ReactNode }) {
    const { cart, updateQuantity, removeFromCart, clearCart } = useCartStore()

    const orderMutation = useMutation({
        mutationFn: guestApiRequest.order
    })

    const handleOrder = async () => {
        if (orderMutation.isPending) return
        try {
            const body = cart.map(item => ({
                dishId: item.dishId,
                quantity: item.quantity
            }))

            await orderMutation.mutateAsync(body)
            toast.success('Đã gửi đơn hàng thành công! Bếp đang chuẩn bị món cho bạn.')
            clearCart()
        } catch (error) {
            handleErrorApi({ error })
        }
    }
    const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0)
    const totalPrice = cart.reduce((total, item) => total + item.dish.price * item.quantity, 0)

    return (
        <Dialog>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className='sm:max-w-[425px] rounded-[2rem] p-0 overflow-hidden border-none shadow-2xl'>
                <DialogHeader className='p-6 pb-2 bg-white'>
                    <DialogTitle className='text-2xl font-black flex items-center gap-3'>
                        <div className='bg-primary/10 p-2 rounded-xl'>
                            <ShoppingBag className='h-6 w-6 text-primary' />
                        </div>
                        Your Order
                        {totalQuantity > 0 && (
                            <span className='text-sm font-bold bg-zinc-100 px-3 py-1 rounded-full text-zinc-500'>
                                {totalQuantity} items
                            </span>
                        )}
                    </DialogTitle>
                </DialogHeader>

                <div className='px-6 pt-2 pb-6'>
                    {cart.length === 0 ? (
                        <div className='flex flex-col items-center justify-center py-12 text-center'>
                            <div className='h-20 w-20 bg-zinc-50 rounded-full flex items-center justify-center mb-4'>
                                <Utensils className='h-10 w-10 text-zinc-200' />
                            </div>
                            <h3 className='text-lg font-bold text-zinc-900'>Your cart is empty</h3>
                            <p className='text-zinc-500 text-sm'>Add some delicious dishes to get started!</p>
                        </div>
                    ) : (
                        <div className='max-h-[50vh] overflow-y-auto pr-2 space-y-4 no-scrollbar'>
                            {cart.map((item) => (
                                <div key={item.dishId} className='flex items-center gap-4 group'>
                                    <div className='relative h-20 w-20 flex-shrink-0 rounded-2xl overflow-hidden bg-zinc-100'>
                                        <Image
                                            src={item.dish.image}
                                            alt={item.dish.name}
                                            fill
                                            className='object-cover'
                                        />
                                    </div>
                                    <div className='flex-1 min-w-0'>
                                        <h4 className='font-bold text-zinc-900 truncate'>{item.dish.name}</h4>
                                        <p className='text-primary font-black text-sm'>
                                            {formatCurrency(item.dish.price)}
                                        </p>
                                        <div className='flex items-center gap-3 mt-2 justify-between'>
                                            <div className='flex items-center bg-zinc-100 rounded-lg p-1'>
                                                <button
                                                    onClick={() => updateQuantity(item.dishId, Math.max(1, item.quantity - 1))}
                                                    className='h-7 w-7 flex items-center justify-center hover:bg-white rounded-md transition-colors'
                                                >
                                                    <Minus className='h-3 w-3' />
                                                </button>
                                                <span className='w-8 text-center text-sm font-bold'>{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.dishId, item.quantity + 1)}
                                                    className='h-7 w-7 flex items-center justify-center hover:bg-white rounded-md transition-colors'
                                                >
                                                    <Plus className='h-3 w-3' />
                                                </button>
                                            </div>
                                            <button
                                                onClick={() => removeFromCart(item.dishId)}
                                                className='text-zinc-400 hover:text-red-500 transition-colors p-1'
                                            >
                                                <Trash2 className='h-4 w-4' />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {cart.length > 0 && (
                    <DialogFooter className='p-6 bg-zinc-50 flex-col gap-4 sm:flex-col'>
                        <div className='flex items-center justify-between w-full'>
                            <span className='text-zinc-500 font-bold'>Total Amount</span>
                            <span className='text-2xl font-black text-primary'>{formatCurrency(totalPrice)}</span>
                        </div>
                        <Button
                            onClick={handleOrder}
                            disabled={orderMutation.isPending}
                            className='w-full h-14 rounded-2xl text-lg font-black shadow-xl shadow-primary/20 bg-primary hover:bg-primary/90 flex items-center justify-center gap-2'
                        >
                            {orderMutation.isPending ? (
                                <Loader2 className='h-6 w-6 animate-spin' />
                            ) : (
                                'Place Order'
                            )}
                        </Button>
                    </DialogFooter>
                )}
            </DialogContent>
        </Dialog>
    )
}
