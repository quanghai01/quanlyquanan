'use client'

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { TableStatus } from '@/app/constants/type'
import { Table as TableIcon, Users, ShieldCheck } from 'lucide-react'
import { CreateTableBody, CreateTableBodyType } from '@/schemaValidations/table.schema'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import tableApiRequest from '@/apiRequests/table'
import { toast } from 'sonner'

interface Props {
    open: boolean
    setOpen: (open: boolean) => void
    onSubmitSuccess: () => void
    refetch: () => void
}



export default function AddTable({ open, setOpen, onSubmitSuccess, refetch }: Props) {

    const addTableMutation = useMutation({
        mutationFn: (body: CreateTableBodyType) => tableApiRequest.create(body)
    })
    const { register, control, handleSubmit, formState: { errors }, reset } = useForm<CreateTableBodyType>({
        resolver: zodResolver(CreateTableBody) as any,
        defaultValues: {
            number: 0,
            capacity: 0,
            status: TableStatus.Available
        }
    })
    const onSubmit = async (data: CreateTableBodyType) => {
        if (addTableMutation.isPending) return
        try {
            const result = await addTableMutation.mutateAsync(data)
            toast.success(result.payload.message)
            reset()
            setOpen(false)
            onSubmitSuccess()
            refetch()
        } catch (error) {
            console.error(error)
        }
    }
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className='sm:max-w-[480px] rounded-[2.5rem] p-0 overflow-hidden border-none shadow-2xl'>
                <DialogHeader className='p-8 pb-4 bg-white'>
                    <div className='flex items-center gap-4 mb-2'>
                        <div className='h-12 w-12 rounded-[1.25rem] bg-primary/10 flex items-center justify-center'>
                            <TableIcon className='h-6 w-6 text-primary' />
                        </div>
                        <div>
                            <DialogTitle className='text-2xl font-black text-zinc-900'>Thêm bàn mới</DialogTitle>
                            <DialogDescription className='font-medium text-zinc-500'>Tạo bàn ăn mới và cấp mã định danh duy nhất.</DialogDescription>
                        </div>
                    </div>
                </DialogHeader>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className='px-8 py-4 space-y-6'>
                        {/* Số bàn */}
                        <div className='space-y-3'>
                            <Label htmlFor='number' className='text-sm font-black text-zinc-900 uppercase tracking-widest ml-1'>
                                Số thứ tự bàn
                            </Label>
                            <div className='relative'>
                                <Input
                                    {...register('number')}
                                    id='number'
                                    type='number'
                                    placeholder='Ví dụ: 10'
                                    className='h-14 rounded-2xl border-zinc-100 bg-zinc-50 pl-12 text-lg font-bold focus-visible:ring-primary/20 transition-all'
                                />
                                <TableIcon className='absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400' />
                            </div>
                        </div>

                        {/* Sức chứa */}
                        <div className='space-y-3'>
                            <Label htmlFor='capacity' className='text-sm font-black text-zinc-900 uppercase tracking-widest ml-1'>
                                Sức chứa (người)
                            </Label>
                            <div className='relative'>
                                <Input
                                    {...register('capacity')}
                                    id='capacity'
                                    type='number'
                                    placeholder='Ví dụ: 4'
                                    className='h-14 rounded-2xl border-zinc-100 bg-zinc-50 pl-12 text-lg font-bold focus-visible:ring-primary/20 transition-all'
                                />
                                <Users className='absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400' />
                            </div>
                        </div>

                        {/* Trạng thái */}
                        <div className='space-y-3'>
                            <Label className='text-sm font-black text-zinc-900 uppercase tracking-widest ml-1'>
                                Trạng thái khởi tạo
                            </Label>
                            <Controller
                                control={control}
                                name='status'
                                render={({ field }) => (
                                    <Select
                                        value={field.value}
                                        onValueChange={field.onChange}
                                    >
                                        <SelectTrigger className='h-14 rounded-2xl border-zinc-100 bg-zinc-50 pl-12 text-base font-bold transition-all'>
                                            <ShieldCheck className='absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400' />
                                            <SelectValue placeholder="Chọn trạng thái" />
                                        </SelectTrigger>
                                        <SelectContent className='rounded-2xl border-zinc-100 shadow-2xl p-2'>
                                            <SelectItem value={TableStatus.Available} className='rounded-xl font-bold py-3'>Trống (Sẵn sàng)</SelectItem>
                                            <SelectItem value={TableStatus.Reserved} className='rounded-xl font-bold py-3'>Đã đặt trước</SelectItem>
                                            <SelectItem value={TableStatus.Hidden} className='rounded-xl font-bold py-3'>Ẩn (Không sử dụng)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                        </div>
                    </div>

                    <DialogFooter className='p-8 bg-zinc-50/50 mt-4 border-t border-zinc-100 sm:flex-row gap-3'>
                        <Button
                            type='button'
                            variant='ghost'
                            onClick={() => setOpen(false)}
                            className='flex-1 h-14 rounded-2xl font-bold text-zinc-500 hover:bg-zinc-100'
                        >
                            Hủy bỏ
                        </Button>
                        <Button
                            type='submit'
                            disabled={addTableMutation.isPending}
                            className='flex-[2] h-14 rounded-2xl font-black text-lg bg-primary shadow-xl shadow-primary/20 hover:bg-primary/95 transition-all'
                        >
                            Xác nhận thêm bàn
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
