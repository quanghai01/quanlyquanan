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
import { Edit3, Users, ShieldCheck, RefreshCcw } from 'lucide-react'
import { TableSchema, TableSchemaType, UpdateTableBody, UpdateTableBodyType } from '@/schemaValidations/table.schema'
import { Switch } from '@/components/ui/switch'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import tableApiRequest from '@/apiRequests/table'
import { toast } from 'sonner'

interface Props {
    table: TableSchemaType | null
    open: boolean
    setOpen: (open: boolean) => void
    onSubmitSuccess: () => void
}

export default function EditTable({ table, open, setOpen, onSubmitSuccess }: Props) {

    const { register, handleSubmit, control, reset } = useForm<UpdateTableBodyType>({
        resolver: zodResolver(UpdateTableBody) as any,
        defaultValues: {
            changeToken: false,
            capacity: table?.capacity,
            status: table?.status,


        }
    })
    if (!table) return null

    const editMutation = useMutation({
        mutationFn: (data: UpdateTableBodyType) => tableApiRequest.update(table.number, data),

    })
    const onSubmit = async (data: UpdateTableBodyType) => {
        try {
            await editMutation.mutateAsync(data)
            toast.success('Cập nhật bàn thành công')
            reset()
            setOpen(false)
            onSubmitSuccess()
        } catch (error) {
            toast.error('Cập nhật bàn thất bại')
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className='sm:max-w-[480px] rounded-[2.5rem] p-0 overflow-hidden border-none shadow-2xl'>
                <DialogHeader className='p-8 pb-4 bg-white'>
                    <div className='flex items-center gap-4 mb-2'>
                        <div className='h-12 w-12 rounded-[1.25rem] bg-amber-500/10 flex items-center justify-center'>
                            <Edit3 className='h-6 w-6 text-amber-600' />
                        </div>
                        <div>
                            <DialogTitle className='text-2xl font-black text-zinc-900'>Cập nhật bàn {table.number}</DialogTitle>
                            <DialogDescription className='font-medium text-zinc-500'>Chỉnh sửa thông tin và cấu hình cho bàn ăn.</DialogDescription>
                        </div>
                    </div>
                </DialogHeader>

                <div className='px-8 py-4 space-y-6'>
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
                                defaultValue={table.capacity}
                                className='h-14 rounded-2xl border-zinc-100 bg-zinc-50 pl-12 text-lg font-bold focus-visible:ring-amber-500/20 transition-all'
                            />
                            <Users className='absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400' />
                        </div>
                    </div>

                    {/* Trạng thái */}
                    <div className='space-y-3'>
                        <Label className='text-sm font-black text-zinc-900 uppercase tracking-widest ml-1'>
                            Trạng thái bàn
                        </Label>
                        <Controller
                            name='status'
                            control={control}
                            render={({ field }) => (
                                <Select defaultValue={table.status} onValueChange={field.onChange} value={field.value}>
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


                    <div className='flex items-center justify-between p-4 rounded-2xl bg-zinc-50 border border-zinc-100'>
                        <div className='flex items-center gap-3'>
                            <div className='h-10 w-10 rounded-xl bg-white flex items-center justify-center shadow-sm'>
                                <RefreshCcw className='h-5 w-5 text-zinc-400' />
                            </div>
                            <div className='flex flex-col'>
                                <span className='text-sm font-bold text-zinc-900'>Cấp lại mã Token</span>
                                <span className='text-[10px] text-zinc-500 font-medium'>Vô hiệu hóa mã QR cũ</span>
                            </div>
                        </div>
                        <Controller
                            name='changeToken'
                            control={control}
                            render={({ field }) => (
                                <Switch
                                    id='changeToken'
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                />
                            )}
                        />
                    </div>
                </div>

                <DialogFooter className='p-8 bg-zinc-50/50 mt-4 border-t border-zinc-100 sm:flex-row gap-3'>
                    <Button
                        variant='ghost'
                        onClick={() => setOpen(false)}
                        className='flex-1 h-14 rounded-2xl font-bold text-zinc-500 hover:bg-zinc-100'
                    >
                        Hủy bỏ
                    </Button>
                    <Button
                        onClick={handleSubmit(onSubmit)}
                        className='flex-[2] h-14 rounded-2xl font-black text-lg bg-amber-600 shadow-xl shadow-amber-600/20 hover:bg-amber-700 transition-all text-white'
                    >
                        Lưu thay đổi
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
