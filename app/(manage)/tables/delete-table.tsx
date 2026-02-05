'use client'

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
import { Button } from '@/components/ui/button'
import { Trash2, AlertTriangle } from 'lucide-react'
import { TableSchemaType } from '@/schemaValidations/table.schema'

interface Props {
    table: TableSchemaType | null
    open: boolean
    setOpen: (open: boolean) => void
    onConfirm?: () => void
}

export default function DeleteTable({ table, open, setOpen }: Props) {
    if (!table) return null

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogContent className='sm:max-w-[420px] rounded-[2.5rem] p-0 overflow-hidden border-none shadow-2xl'>
                <div className='p-8 pb-4 text-center'>
                    <div className='mx-auto h-20 w-20 rounded-[2rem] bg-rose-50 flex items-center justify-center mb-6'>
                        <div className='h-14 w-14 rounded-[1.25rem] bg-rose-500/10 flex items-center justify-center animate-pulse'>
                            <Trash2 className='h-8 w-8 text-rose-600' />
                        </div>
                    </div>

                    <AlertDialogHeader>
                        <AlertDialogTitle className='text-2xl font-black text-zinc-900 text-center'>
                            Xác nhận xóa bàn?
                        </AlertDialogTitle>
                        <AlertDialogDescription className='font-medium text-zinc-500 text-center px-4'>
                            Bạn đang chuẩn bị xóa <span className='font-black text-rose-600'>Bàn số {table.number}</span>.
                            Hành động này không thể hoàn tác và sẽ vô hiệu hóa mã QR của bàn này.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                </div>

                <div className='px-8 py-4'>
                    <div className='flex items-center gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-100'>
                        <AlertTriangle className='h-5 w-5 text-amber-600 shrink-0' />
                        <p className='text-[11px] font-bold text-amber-700 leading-tight italic'>
                            Chú ý: Tất cả lịch sử gọi món liên quan đến bàn này vẫn sẽ được lưu trữ trong hệ thống báo cáo.
                        </p>
                    </div>
                </div>

                <AlertDialogFooter className='p-8 bg-zinc-50/50 mt-2 border-t border-zinc-100 sm:flex-row gap-3'>
                    <AlertDialogCancel asChild>
                        <Button
                            variant='ghost'
                            className='flex-1 h-14 rounded-2xl font-bold text-zinc-500 hover:bg-zinc-100 border-none'
                        >
                            Quay lại
                        </Button>
                    </AlertDialogCancel>
                    <AlertDialogAction asChild>
                        <Button
                            className='flex-[2] h-14 rounded-2xl font-black text-lg bg-rose-600 shadow-xl shadow-rose-600/20 hover:bg-rose-700 transition-all text-white border-none'
                        >
                            Xác nhận xóa
                        </Button>
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
