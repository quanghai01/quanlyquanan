'use client'

import {
    Edit,
    Trash2,
    Users,
    QrCode,
    MoreHorizontal,
    Copy,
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
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { toast } from 'sonner'
import { useState } from 'react'
import { TableStatus } from '@/app/constants/type'
import { TableSchemaType } from '@/schemaValidations/table.schema'
import EditTable from './edit-table'
import DeleteTable from './delete-table'

export default function TableList({ tables, refetch }: { tables: TableSchemaType[], refetch: () => void }) {
    const [tableEdit, setTableEdit] = useState<TableSchemaType | null>(null)
    const [tableDelete, setTableDelete] = useState<TableSchemaType | null>(null)

    const copyQrUrl = (number: number, token: string) => {
        const url = `${window.location.origin}/tables/${number}?token=${token}`
        navigator.clipboard.writeText(url)
        toast.success(`Đã copy link bàn số ${number}`)
    }

    const getStatusStyle = (status: string) => {
        switch (status) {
            case TableStatus.Available:
                return 'bg-emerald-50 text-emerald-700 border-emerald-200'
            case TableStatus.Reserved:
                return 'bg-orange-50 text-orange-700 border-orange-200'
            case TableStatus.Hidden:
                return 'bg-zinc-50 text-zinc-400 border-zinc-200'
            default:
                return ''
        }
    }

    return (
        <div className='flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-1000'>
            <div className='bg-zinc-50/30 backdrop-blur-2xl rounded-[3.5rem] p-3 border border-white shadow-2xl shadow-zinc-200/40'>
                <div className='overflow-x-auto'>
                    <Table className='border-separate border-spacing-y-4 px-4 pb-4'>
                        <TableHeader>
                            <TableRow className='hover:bg-transparent border-none'>
                                <TableHead className='py-4 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 pl-8'>Danh sách bàn ăn</TableHead>
                                <TableHead className='py-4 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400'>Sức chứa</TableHead>
                                <TableHead className='py-4 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400'>Trạng thái</TableHead>
                                <TableHead className='py-4 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400'>QR Code Access</TableHead>
                                <TableHead className='py-4 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 text-right pr-12'>Quản trị</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {tables?.map((table) => (
                                <TableRow
                                    key={table.number}
                                    className='group border-none bg-white'
                                >
                                    <TableCell className='py-8 pl-8 first:rounded-l-[3rem]'>
                                        <div className='flex items-center gap-7'>
                                            <div className='relative'>
                                                <div className='h-20 w-20 rounded-[2rem] bg-zinc-900 flex items-center justify-center transition-all duration-700 relative z-10 border-4 border-white shadow-2xl'>
                                                    <span className='font-black text-4xl text-white transition-colors italic tracking-tighter'>
                                                        {table.number < 10 ? `0${table.number}` : table.number}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className='flex flex-col gap-1'>
                                                <span className='text-xl font-black text-zinc-900 transition-colors duration-500'>Bàn {table.number}</span>
                                                <div className='flex items-center gap-2'>
                                                    <div className='h-1.5 w-1.5 rounded-full bg-emerald-500' />
                                                    <span className='text-[10px] font-bold text-zinc-400 uppercase tracking-widest leading-none'>ID: {table.token.slice(0, 8)}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </TableCell>

                                    <TableCell className='py-8'>
                                        <div className='inline-flex items-center gap-4 bg-zinc-50 px-5 py-3 rounded-2xl transition-colors duration-500'>
                                            <Users className='h-5 w-5 text-zinc-400' />
                                            <span className='font-black text-lg text-zinc-800'>{table.capacity} <span className='text-[10px] text-zinc-400 font-bold uppercase ml-1 opacity-60'>Ghế</span></span>
                                        </div>
                                    </TableCell>

                                    <TableCell className='py-8'>
                                        <Badge variant='outline' className={`
                                            rounded-full px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] border-2 shadow-sm transition-all duration-700
                                            ${getStatusStyle(table.status)}
                                        `}>
                                            <span className='mr-3 w-2.5 h-2.5 rounded-full bg-current' />
                                            {table.status === TableStatus.Available ? 'Sẵn sàng' : table.status === TableStatus.Reserved ? 'Đang phục vụ' : 'Đang bảo trì'}
                                        </Badge>
                                    </TableCell>

                                    <TableCell className='py-8'>
                                        <div className='group/qr relative inline-block'>
                                            <Button
                                                variant='ghost'
                                                className='h-16 px-6 rounded-2xl bg-zinc-50 border-2 border-transparent  flex items-center gap-4 shadow-sm active:scale-95'
                                                onClick={() => copyQrUrl(table.number, table.token)}
                                            >
                                                <div className='h-10 w-10 rounded-xl bg-white flex items-center justify-center transition-colors shadow-sm'>
                                                    <QrCode className='h-5 w-5 text-zinc-400' />
                                                </div>
                                                <div className='flex flex-col items-start'>
                                                    <span className='text-[9px] font-black text-zinc-400 uppercase tracking-widest leading-tight'>Copy Access Link</span>
                                                    <span className='text-xs font-bold font-mono'>{table.token.slice(0, 10)}...</span>
                                                </div>
                                                <Copy className='h-4 w-4 text-zinc-300 opacity-0' />
                                            </Button>
                                        </div>
                                    </TableCell>

                                    <TableCell className='py-8 pr-12 text-right last:rounded-r-[3rem]'>
                                        <div className='flex items-center justify-end gap-3'>
                                            <Button
                                                variant='ghost'
                                                size='icon'
                                                className='h-14 w-14 rounded-2xl border-2 border-zinc-100 bg-white transition-all duration-500 shadow-sm active:scale-90'
                                                onClick={() => setTableEdit(table)}
                                            >
                                                <Edit className='h-6 w-6' />
                                            </Button>

                                            <Button
                                                variant='ghost'
                                                size='icon'
                                                className='h-14 w-14 rounded-2xl border-2 border-zinc-100 bg-white transition-all duration-500 shadow-sm active:scale-90 hover:bg-rose-50 hover:border-rose-100 hover:text-rose-600'
                                                onClick={() => setTableDelete(table)}
                                            >
                                                <Trash2 className='h-6 w-6' />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>

            <EditTable
                table={tableEdit}
                open={!!tableEdit}
                setOpen={(val) => !val && setTableEdit(null)}
                onSubmitSuccess={() => refetch()}
            />

            <DeleteTable
                table={tableDelete}
                open={!!tableDelete}
                setOpen={(val) => !val && setTableDelete(null)}
            />

            {/* Premium Footer */}
            <div className='flex items-center justify-center px-4 py-8 border-t border-zinc-100/50 mt-4'>
                <p className='text-[10px] font-black uppercase text-zinc-300 tracking-[0.5em]'>Linh Lang Restaurant Management System</p>
            </div>
        </div>
    )
}
