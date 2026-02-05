'use client'

import { LayoutDashboard, UtensilsCrossed, Table, ShoppingCart, Users, Settings } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Role } from '@/app/constants/type'

const menuItems = [
    {
        title: 'Dashboard',
        icon: LayoutDashboard,
        href: '/dashboard',
        roles: [Role.Owner, Role.Employee]
    },
    {
        title: 'Đơn hàng',
        icon: ShoppingCart,
        href: '/orders',
        roles: [Role.Owner, Role.Employee]
    },
    {
        title: 'Bàn ăn',
        icon: Table,
        href: '/tables',
        roles: [Role.Owner, Role.Employee]
    },
    {
        title: 'Món ăn',
        icon: UtensilsCrossed,
        href: '/dishes',
        roles: [Role.Owner, Role.Employee]
    },
    {
        title: 'Nhân viên',
        icon: Users,
        href: '/accounts',
        roles: [Role.Owner]
    },
    {
        title: 'Cài đặt',
        icon: Settings,
        href: '/setting',
        roles: [Role.Owner, Role.Employee]
    }
]

export default function NavItems({ className, role }: { className?: string; role?: (typeof Role)[keyof typeof Role] }) {
    const pathname = usePathname()

    return (
        <nav className={cn('grid items-start px-2 text-sm font-medium lg:px-4 gap-1', className)}>
            {menuItems.map((item) => {
                if (role && !item.roles.includes(role as any)) return null

                const Icon = item.icon
                const isActive = pathname === item.href
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            'flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all hover:text-primary',
                            isActive
                                ? 'bg-primary/10 text-primary font-bold'
                                : 'text-muted-foreground hover:bg-muted'
                        )}
                    >
                        <Icon className='h-4 w-4' />
                        {item.title}
                    </Link>
                )
            })}
        </nav>
    )
}
