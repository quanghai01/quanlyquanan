import authApiRequest from '@/apiRequests/auth'
import { cookies } from 'next/headers'

export async function POST() {
    const cookieStore = await cookies()
    const accessToken = cookieStore.get('accessToken')?.value
    const refreshToken = cookieStore.get('refreshToken')?.value

    // Xóa cookie dù cho gọi API backend có thành công hay không
    cookieStore.delete('accessToken')
    cookieStore.delete('refreshToken')

    if (!accessToken || !refreshToken) {
        return Response.json(
            { message: 'Không tìm thấy token, đã xóa cookie' },
            { status: 200 }
        )
    }

    try {
        // Gọi API logout đến Backend chính (port 4000)
        await authApiRequest.sLogout({
            accessToken,
            refreshToken
        })
        return Response.json({ message: 'Đăng xuất thành công' })
    } catch (error) {
        // Nếu lỗi (ví dụ token hết hạn) thì vẫn coi như đã logout ở phía Client/NextServer xong
        return Response.json(
            { message: 'Lỗi khi gọi Backend Logout, nhưng đã xóa cookie' },
            { status: 200 }
        )
    }
}
