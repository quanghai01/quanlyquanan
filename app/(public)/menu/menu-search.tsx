import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'

interface Props {
    search: string
    setSearch: (val: string) => void
}

export default function MenuSearch({ search, setSearch }: Props) {
    return (
        <Card className='rounded-3xl shadow-xl shadow-zinc-200 border-none bg-white/80 backdrop-blur-xl p-2 mb-10'>
            <div className='flex flex-col md:flex-row items-center gap-2'>
                <div className='relative flex-1 w-full'>
                    <Search className='absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400' />
                    <Input
                        placeholder='Search for your favorite dish...'
                        className='pl-12 h-14 bg-transparent border-none text-lg focus-visible:ring-0 placeholder:text-zinc-400'
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <Button size='lg' className='h-14 px-8 rounded-2xl w-full md:w-auto shadow-lg shadow-primary/20'>
                    Search
                </Button>
            </div>
        </Card>
    )
}
