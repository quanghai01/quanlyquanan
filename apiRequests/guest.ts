import http from '@/lib/http'
import {
    GuestLoginBodyType,
    GuestLoginResType,
    GuestCreateOrdersBodyType,
    GuestCreateOrdersResType,
    GuestGetOrdersResType
} from '@/schemaValidations/guest.schema'

const guestApiRequest = {
    sLogin: (body: GuestLoginBodyType) => http.post<GuestLoginResType>('/guest/auth/login', body),
    login: (body: GuestLoginBodyType) =>
        http.post<GuestLoginResType>('/api/guest/auth/login', body, {
            baseUrl: ''
        }),
    sLogout: (
        body: {
            refreshToken: string
        } & {
            accessToken: string
        }
    ) =>
        http.post(
            '/guest/auth/logout',
            {
                refreshToken: body.refreshToken
            },
            {
                headers: {
                    Authorization: `Bearer ${body.accessToken}`
                }
            }
        ),
    logout: () => http.post('/api/guest/auth/logout', null, { baseUrl: '' }),
    sRefreshToken: (body: { refreshToken: string }) =>
        http.post<GuestLoginResType>('/guest/auth/refresh-token', body),
    async refreshToken() {
        return http.post<GuestLoginResType>(
            '/api/guest/auth/refresh-token',
            null,
            {
                baseUrl: ''
            }
        )
    },
    order: (body: GuestCreateOrdersBodyType) => http.post<GuestCreateOrdersResType>('/guest/orders', body),
    getOrders: () => http.get<GuestGetOrdersResType>('/guest/orders')
}

export default guestApiRequest
