'use client'

import {
    Edit,
    Trash2,
    Loader2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import Image from 'next/image'
import { formatCurrency, handleErrorApi } from '@/lib/utils'
import { useState } from 'react'
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import dishApiRequest from '@/apiRequests/dish'
import { toast } from 'sonner'
import EditDish from './edit-dish'
import { DishListResType } from '@/schemaValidations/dish.schema'
import { useMutation } from '@tanstack/react-query'

type DishItem = DishListResType['data'][0]

export default function DishTable({
    dishes,
    refetch
}: {
    dishes: DishItem[]
    refetch: () => void
}) {
    const [dishIdEdit, setDishIdEdit] = useState<number | null>(null)
    const [openEditDish, setOpenEditDish] = useState(false)
    const [dishDelete, setDishDelete] = useState<DishItem | null>(null)


    const deleteDishMutation = useMutation({
        mutationFn: (id: number) => dishApiRequest.delete(id)
    })

    const handleDeleteDish = async () => {
        if (dishDelete) {
            try {
                const result = await deleteDishMutation.mutateAsync(dishDelete.id)
                toast.success(result.payload.message)
                refetch()
            } catch (error) {
                handleErrorApi({ error })
            } finally {
                setDishDelete(null)
            }
        }
    }

    return (
        <>
            <div className='overflow-x-auto'>
                <Table>
                    <TableHeader>
                        <TableRow className='hover:bg-transparent'>
                            <TableHead className='w-[80px]'>Ảnh</TableHead>
                            <TableHead>Tên món</TableHead>
                            <TableHead className='hidden md:table-cell'>Mô tả</TableHead>
                            <TableHead className='text-center'>Trạng thái</TableHead>
                            <TableHead className='text-right'>Giá</TableHead>
                            <TableHead className='w-[80px] text-right'>Thao tác</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {dishes.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className='h-32 text-center text-muted-foreground'>
                                    Không tìm thấy món ăn nào.
                                </TableCell>
                            </TableRow>
                        ) : (
                            dishes.map((dish) => (
                                <TableRow key={dish.id} className='group hover:bg-muted/20 transition-colors'>
                                    <TableCell>
                                        <div className='relative h-12 w-12 rounded-lg overflow-hidden border'>
                                            <Image
                                                src={dish.image}
                                                alt={dish.name}
                                                fill
                                                className='object-cover group-hover:scale-105 transition-transform duration-300'
                                            />
                                        </div>
                                    </TableCell>
                                    <TableCell className='font-medium'>{dish.name}</TableCell>
                                    <TableCell className='hidden md:table-cell max-w-[250px] truncate text-muted-foreground text-sm font-light'>
                                        {dish.description}
                                    </TableCell>
                                    <TableCell className='text-center'>
                                        <Badge
                                            variant='outline'
                                            className={`rounded-full px-3 py-0.5 text-[10px] font-medium uppercase
                        ${dish.status === 'Available'
                                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                                    : 'bg-rose-50 text-rose-700 border-rose-200'}`}
                                        >
                                            {dish.status === 'Available' ? 'Đang bán' : 'Tạm dừng'}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className='text-right font-medium text-primary'>
                                        {formatCurrency(dish.price)}
                                    </TableCell>
                                    <TableCell className='text-right'>
                                        <div className='flex justify-end gap-2'>
                                            <Button
                                                variant='ghost'
                                                size='icon'
                                                className='h-8 w-8 rounded-lg hover:bg-muted'
                                                onClick={() => {
                                                    setDishIdEdit(dish.id)
                                                    setOpenEditDish(true)
                                                }}
                                            >
                                                <Edit className='h-4 w-4' />
                                            </Button>
                                            <Button
                                                variant='ghost'
                                                size='icon'
                                                className='h-8 w-8 rounded-lg hover:text-rose-600 hover:bg-rose-50'
                                                onClick={() => setDishDelete(dish)}
                                            >
                                                <Trash2 className='h-4 w-4' />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>

            <EditDish
                id={dishIdEdit}
                open={openEditDish}
                setOpen={setOpenEditDish}
                onSubmitSuccess={() => refetch()}
            />

            <AlertDialog open={!!dishDelete} onOpenChange={() => setDishDelete(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Bạn có chắc chắn muốn xóa không?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Món ăn <span className='font-bold text-foreground'>{dishDelete?.name}</span> sẽ bị xóa vĩnh viễn khỏi thực đơn và không thể khôi phục.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={deleteDishMutation.isPending}>Hủy</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleDeleteDish}
                            disabled={deleteDishMutation.isPending}
                            className='bg-rose-600 hover:bg-rose-700'
                        >
                            {deleteDishMutation.isPending && <Loader2 className='mr-2 h-4 w-4 animate-spin' />}
                            Xác nhận xóa
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    )
}
