'use client'

import { useQuery } from '@tanstack/react-query'
import dishApiRequest from '@/apiRequests/dish'
import { Utensils } from 'lucide-react'
import { useState } from 'react'
import MenuHeader from './menu-header'
import MenuHero from './menu-hero'
import MenuSearch from './menu-search'

import DishCard from './dish-card'
import CartFAB from './cart-fab'
import { DishStatus } from '@/app/constants/type'

export default function MenuPage() {
    const [search, setSearch] = useState('')


    const { data, isLoading } = useQuery({
        queryKey: ['dishes'],
        queryFn: () => dishApiRequest.getList()
    })

    const dishList = data?.payload.data || []
    const filteredDishes = dishList.filter(dish =>
        dish.name.toLowerCase().includes(search.toLowerCase()) && dish.status === DishStatus.Available
    )



    return (
        <div className='min-h-screen bg-[#fafaf9] font-sans selection:bg-primary/20 pb-20'>
            <MenuHeader />
            <MenuHero />

            <div className='container mx-auto px-4 -mt-10 relative z-20'>
                <div className='max-w-4xl mx-auto'>
                    <MenuSearch search={search} setSearch={setSearch} />

                </div>

                {isLoading ? (
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8'>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                            <div key={i} className='space-y-4 animate-pulse'>
                                <div className='aspect-square rounded-[2rem] bg-zinc-200' />
                                <div className='h-6 w-3/4 bg-zinc-200 rounded-lg' />
                                <div className='h-4 w-full bg-zinc-200 rounded-lg' />
                            </div>
                        ))}
                    </div>
                ) : filteredDishes.length === 0 ? (
                    <div className='text-center py-20'>
                        <div className='h-24 w-24 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-6'>
                            <Utensils className='h-12 w-12 text-zinc-300' />
                        </div>
                        <h3 className='text-2xl font-bold mb-2'>No dishes found</h3>
                        <p className='text-zinc-500'>Try searching for something else or explore our other categories.</p>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8'>
                        {filteredDishes.map((dish) => (
                            <DishCard key={dish.id} dish={dish} />
                        ))}
                    </div>
                )}
            </div>

            <CartFAB />
        </div>
    )
}
