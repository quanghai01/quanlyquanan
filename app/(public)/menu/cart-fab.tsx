import { Button } from '@/components/ui/button'
import { ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/store/use-cart-store'
import CartPopup from './cart-popup'

export default function CartFAB() {
    const { cart } = useCartStore()
    const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0)

    return (
        <CartPopup>
            <div className='fixed bottom-8 right-8 z-50'>
                <Button className='h-16 w-16 rounded-full shadow-2xl shadow-primary/40 bg-primary group hover:scale-110 active:scale-90 transition-all'>
                    <ShoppingBag className='h-7 w-7' />
                    {totalQuantity > 0 && (
                        <span className='absolute -top-1 -right-1 h-6 w-6 rounded-full bg-zinc-900 text-white text-[10px] font-bold flex items-center justify-center ring-4 ring-white'>
                            {totalQuantity}
                        </span>
                    )}
                </Button>
            </div>
        </CartPopup>
    )
}
