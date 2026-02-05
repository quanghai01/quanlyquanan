'use client'

import { Plus, Table as TableIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import TableList from '@/app/(manage)/tables/table-list'
import { useState } from 'react'
import AddTable from '@/app/(manage)/tables/add-table'
import { useQuery } from '@tanstack/react-query'
import tableApiRequest from '@/apiRequests/table'

export default function TablesPage() {
    const [openAddTable, setOpenAddTable] = useState(false)
    const { data, refetch } = useQuery({
        queryKey: ['tables'],
        queryFn: () => tableApiRequest.getList()
    })
    const tables = data?.payload.data || []
    const onSubmitSuccess = () => {
        setOpenAddTable(false)
    }
    return (
        <div className='flex flex-col gap-10 animate-in fade-in duration-1000 max-w-[1400px] mx-auto w-full'>

            <div className='relative overflow-hidden rounded-[3rem] p-10 flex justify-end gap-8 group'>


                <Button
                    onClick={() => setOpenAddTable(true)}
                    size='lg'
                    className='rounded-3xl h-16 px-10 font-black shadow-2xl shadow-primary/40 bg-primary hover:bg-white hover:text-zinc-950 transition-all duration-500 flex items-center gap-3 text-lg group/add'
                >
                    <Plus className='h-6 w-6 group-hover:rotate-90 transition-transform duration-500' />
                    Thêm bàn mới
                </Button>

            </div>


            <TableList tables={tables} refetch={refetch} />


            <AddTable
                open={openAddTable}
                setOpen={setOpenAddTable}
                onSubmitSuccess={onSubmitSuccess}
                refetch={refetch}
            />
        </div>
    )
}
