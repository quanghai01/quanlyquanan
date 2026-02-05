import Image from 'next/image'
import { Star } from 'lucide-react'

export default function MenuHero() {
    return (
        <section className='relative h-[60vh] min-h-[500px] w-full overflow-hidden flex items-center justify-center pt-16'>
            <div className='absolute inset-0 z-0'>
                <Image
                    src='/images/hero.png'
                    alt='Menu Header'
                    fill
                    className='object-cover brightness-[0.35] scale-105'
                    priority
                />
                <div className='absolute inset-0 bg-gradient-to-t from-[#fafaf9] via-transparent to-black/20' />
            </div>

            <div className='container relative z-10 mx-auto px-4 text-center'>
                <div className='inline-flex items-center gap-2 mb-6 bg-primary/20 text-primary border border-primary/20 backdrop-blur-xl px-5 py-2 rounded-full text-xs font-black uppercase tracking-[0.2em]'>
                    <Star className='h-3 w-3 fill-primary' /> Premium Selection
                </div>
                <h1 className='text-6xl md:text-8xl font-black tracking-tighter text-white mb-6 drop-shadow-2xl'>
                    Signature <span className='text-primary decoration-primary/30 underline underline-offset-8'>Dishes</span>
                </h1>
                <p className='text-zinc-300 max-w-2xl mx-auto text-xl font-medium leading-relaxed opacity-90'>
                    Embark on a culinary journey where every plate tells a story of flavor, tradition, and artistry.
                </p>
            </div>
        </section>
    )
}
