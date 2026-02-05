'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { useState } from 'react'

export default function AppProvider({ children }: { children: React.ReactNode }) {
    // Khởi tạo QueryClient bên trong useState để tránh việc khởi tạo lại khi render
    const [queryClient] = useState(
        () =>
            new QueryClient({
                defaultOptions: {
                    queries: {
                        refetchOnWindowFocus: false, // Tắt tự động gọi lại khi tab được focus (tùy nhu cầu)
                        retry: 0 // Không tự động gọi lại khi lỗi (giúp dễ debug lúc mới làm)
                    }
                }
            })
    )

    return (
        <QueryClientProvider client={queryClient}>
            {children}
            <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
    )
}
