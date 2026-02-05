import Image from 'next/image'
import Link from 'next/link'
import { cookies } from 'next/headers'
import { Utensils, QrCode, Star, ChevronRight, LogIn } from 'lucide-react'
import LogoutButton from '@/components/auth/logout-button'

export default async function Home() {
  const cookieStore = await cookies()
  const accessToken = cookieStore.get('accessToken')?.value

  return (
    <div className='flex min-h-screen flex-col bg-background'>

      <header className='sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md'>
        <div className='container mx-auto flex h-16 items-center justify-between px-4 lg:px-8'>
          <Link href='/' className='flex items-center gap-2 hover:opacity-80 transition-opacity'>
            <div className='flex h-9 w-9 items-center justify-center rounded-lg bg-primary'>
              <Utensils className='h-5 w-5 text-primary-foreground' />
            </div>
            <span className='text-lg font-semibold'>Quán Ăn Pro</span>
          </Link>

          <nav className='flex items-center gap-3'>
            {accessToken ? (
              <div className='flex items-center gap-3'>
                <Link
                  href='/dashboard'
                  className='text-sm font-medium text-muted-foreground hover:text-foreground transition-colors'
                >
                  Dashboard
                </Link>
                <LogoutButton />
              </div>
            ) : (
              <Link
                href='/login'
                className='inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity'
              >
                <LogIn className='h-4 w-4' />
                Đăng nhập
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main className='flex-1'>
        {/* Hero Section */}
        <section className='relative flex min-h-[85vh] items-center justify-center overflow-hidden'>
          <div className='absolute inset-0 z-0'>
            <Image
              src='/images/hero.png'
              alt='Restaurant Hero'
              fill
              className='object-cover brightness-[0.35]'
              priority
            />
          </div>
          <div className='container relative z-10 mx-auto px-4 text-center'>
            <div className='inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-md border border-white/20 mb-6'>
              <Star className='h-4 w-4 text-yellow-400 fill-yellow-400' />
              <span>Hương vị thượng hạng - Trải nghiệm hiện đại</span>
            </div>
            <h1 className='max-w-4xl mx-auto text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-white mb-6'>
              Thưởng thức tinh hoa <br />
              <span className='bg-gradient-to-r from-primary to-orange-400 bg-clip-text text-transparent'>Ẩm Thực Pro</span>
            </h1>
            <p className='max-w-2xl mx-auto text-lg text-zinc-300 mb-10'>
              Hệ thống quản lý và đặt món thông minh giúp bạn tận hưởng bữa ăn trọn vẹn
            </p>
            <div className='flex flex-col sm:flex-row items-center justify-center gap-3'>
              <Link
                href='/menu'
                className='w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground shadow-lg hover:opacity-90 transition-opacity'
              >
                Xem Thực Đơn
                <ChevronRight className='h-4 w-4' />
              </Link>
              <Link
                href='/how-it-works'
                className='w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-6 py-3 text-base font-medium text-white backdrop-blur-md border border-white/20 hover:bg-white/20 transition-colors'
              >
                Tìm hiểu thêm
              </Link>
            </div>
          </div>
        </section>

        {/* Instructions Section */}
        <section className='bg-muted/30 py-20 px-4'>
          <div className='container mx-auto max-w-6xl'>
            <div className='text-center mb-14'>
              <h2 className='text-3xl md:text-4xl font-semibold tracking-tight mb-3'>
                Đặt món dễ dàng chỉ với 3 bước
              </h2>
              <p className='text-muted-foreground text-lg'>
                Quy trình hiện đại giúp tiết kiệm thời gian
              </p>
            </div>
            <div className='grid gap-6 md:grid-cols-3'>
              {[
                {
                  step: '01',
                  title: 'Quét mã QR',
                  desc: 'Mỗi bàn đều có mã QR riêng. Chỉ cần dùng điện thoại quét để bắt đầu.',
                  icon: QrCode
                },
                {
                  step: '02',
                  title: 'Chọn món ngon',
                  desc: 'Duyệt qua danh sách thực đơn với hình ảnh hấp dẫn và thông tin chi tiết.',
                  icon: Utensils
                },
                {
                  step: '03',
                  title: 'Gửi Order',
                  desc: 'Xác nhận đơn hàng và bếp sẽ bắt đầu thực hiện ngay lập tức.',
                  icon: Star
                }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className='group relative rounded-2xl bg-background p-6 shadow-sm border hover:shadow-md transition-all duration-300'
                >
                  <div className='absolute right-6 top-6 text-5xl font-bold text-muted/10 group-hover:text-primary/10 transition-colors'>
                    {item.step}
                  </div>
                  <div className='mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary'>
                    <item.icon className='h-6 w-6' />
                  </div>
                  <h3 className='text-xl font-semibold mb-2'>{item.title}</h3>
                  <p className='text-muted-foreground leading-relaxed'>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className='border-t bg-background py-10 px-4'>
        <div className='container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-6'>
          <div className='flex items-center gap-2'>
            <Utensils className='h-5 w-5 text-primary' />
            <span className='text-lg font-semibold'>Quán Ăn Pro</span>
          </div>
          <div className='text-sm text-muted-foreground'>
            © 2026 Quán Ăn Pro System. All rights reserved.
          </div>
          <div className='flex items-center gap-6'>
            <Link href='#' className='text-sm text-muted-foreground hover:text-foreground transition-colors'>
              Chính sách
            </Link>
            <Link href='#' className='text-sm text-muted-foreground hover:text-foreground transition-colors'>
              Điều khoản
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
