import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/utils'
import { Clock, Flame, ShoppingBag, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { DishSchema } from '@/schemaValidations/dish.schema'
import { z } from 'zod'
import { useCartStore } from '@/store/use-cart-store'
type Dish = z.infer<typeof DishSchema>

export default function DishCard({ dish }: { dish: Dish }) {
    const { addToCart } = useCartStore()
    return (
        <div className='group relative flex flex-col bg-white rounded-[2.5rem] p-4 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-zinc-100'>

            <div className='relative aspect-square w-full overflow-hidden rounded-[2rem] bg-zinc-100 mb-6'>
                <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    className='object-cover transition-transform duration-700 group-hover:scale-110'
                />


                <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500' />

                <div className='absolute top-4 left-4 flex flex-col gap-2'>
                    {dish.price > 100000 && (
                        <Badge className='bg-orange-500 text-white border-none px-3 py-1 font-bold'>
                            <Flame className='h-3 w-3 mr-1' /> Popular
                        </Badge>
                    )}
                </div>

                <div className='absolute top-4 right-4'>
                    <Badge className='bg-white/90 text-zinc-900 backdrop-blur-md border-none font-bold'>
                        <Clock className='h-3 w-3 mr-1' /> 15-20m
                    </Badge>
                </div>


                <div className='absolute bottom-4 translate-y-0 opacity-80 w-full px-6'>
                    <Button onClick={() => addToCart(dish)} className='w-full rounded-2xl bg-primary shadow-xl shadow-primary/30 h-12 font-bold gap-2 text-primary-foreground'>
                        Add to Order <ShoppingBag className='h-4 w-4' />
                    </Button>
                </div>
            </div>


            <div className='flex-1 flex flex-col px-2 pb-2'>
                <div className='flex items-start justify-between mb-2'>
                    <h3 className='text-xl font-black text-zinc-900 leading-tight group-hover:text-primary transition-colors line-clamp-1'>
                        {dish.name}
                    </h3>
                </div>

                <p className='text-zinc-500 text-sm mb-4 line-clamp-2 leading-relaxed'>
                    {dish.description}
                </p>

                <div className='mt-auto pt-4 border-t border-zinc-50 flex items-center justify-between'>
                    <div className='flex flex-col'>
                        <span className='text-xs font-bold text-zinc-400 uppercase tracking-widest mb-0.5'>Price</span>
                        <span className='text-2xl font-black text-primary tracking-tighter'>
                            {formatCurrency(dish.price).replace('₫', '')}
                            <span className='text-xs ml-0.5 opacity-70'>VND</span>
                        </span>
                    </div>

                    <div className='h-12 w-12 rounded-2xl bg-zinc-50 flex items-center justify-center group-hover:bg-primary/10 transition-colors'>
                        <ChevronRight className='h-6 w-6 text-zinc-400 group-hover:text-primary transition-colors' />
                    </div>
                </div>
            </div>
        </div>
    )
}
