import guestApiRequest from '@/apiRequests/guest'
import { GuestLoginBodyType } from '@/schemaValidations/guest.schema'
import { cookies } from 'next/headers'
import { HttpError } from '@/lib/http'

export async function POST(request: Request) {
    const body = (await request.json()) as GuestLoginBodyType
    const cookieStore = await cookies()
    try {
        const { payload } = await guestApiRequest.sLogin(body)
        const { accessToken, refreshToken } = payload.data
        const decodedAccessToken = JSON.parse(Buffer.from(accessToken.split('.')[1], 'base64').toString())
        const decodedRefreshToken = JSON.parse(Buffer.from(refreshToken.split('.')[1], 'base64').toString())

        cookieStore.set('accessToken', accessToken, {
            path: '/',
            httpOnly: true,
            sameSite: 'lax',
            secure: true,
            expires: new Date(decodedAccessToken.exp * 1000)
        })
        cookieStore.set('refreshToken', refreshToken, {
            path: '/',
            httpOnly: true,
            sameSite: 'lax',
            secure: true,
            expires: new Date(decodedRefreshToken.exp * 1000)
        })
        return Response.json(payload)
    } catch (error) {
        if (error instanceof HttpError) {
            return Response.json(error.payload, {
                status: error.status
            })
        } else {
            return Response.json(
                {
                    message: 'Có lỗi xảy ra'
                },
                {
                    status: 500
                }
            )
        }
    }
}
