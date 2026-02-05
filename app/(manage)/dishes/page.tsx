'use client'

import { useQuery } from '@tanstack/react-query'
import dishApiRequest from '@/apiRequests/dish'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { useState } from 'react'
import DishTable from './dish-table'
import AddDish from './add-dish'

export default function DishesPage() {
    const [search, setSearch] = useState('')

    const { data, isLoading, refetch } = useQuery({
        queryKey: ['dishes'],
        queryFn: () => dishApiRequest.getList()
    })

    const dishList = data?.payload.data || []
    const filteredDishes = dishList.filter(dish =>
        dish.name.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className='flex flex-col gap-6 animate-in fade-in duration-500'>
            <div className='flex flex-col md:flex-row md:items-center justify-between gap-4'>
                <div>
                    <h1 className='text-3xl font-semibold tracking-tight'>Quản lý món ăn</h1>
                    <p className='text-muted-foreground mt-1'>Quản lý thực đơn và giá cả của quán</p>
                </div>
                <AddDish onSubmitSuccess={() => refetch()} />
            </div>

            <div className='flex items-center gap-4'>
                <div className='relative flex-1 group'>
                    <Search className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors' />
                    <Input
                        placeholder='Tìm kiếm món ăn...'
                        className='pl-9 h-10 rounded-xl bg-background border-border/60'
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <Card className='border-border/60 shadow-sm rounded-2xl overflow-hidden'>
                <CardHeader className='bg-muted/30 border-b py-4'>
                    <CardTitle className='text-lg font-semibold'>Danh sách thực đơn</CardTitle>
                    <CardDescription>
                        Tổng cộng có {filteredDishes.length} món ăn được tìm thấy
                    </CardDescription>
                </CardHeader>
                <CardContent className='p-0'>
                    {isLoading ? (
                        <div className='flex h-64 items-center justify-center'>
                            <Loader2 className='h-8 w-8 animate-spin text-primary' />
                        </div>
                    ) : (
                        <DishTable dishes={filteredDishes} refetch={refetch} />
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
