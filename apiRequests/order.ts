import http from '@/lib/http'
import {
    CreateOrdersBodyType,
    CreateOrdersResType,
    GetOrderDetailResType,
    GetOrdersQueryParamsType,
    GetOrdersResType,
    UpdateOrderBodyType,
    UpdateOrderResType,
    PayGuestOrdersBodyType,
    PayGuestOrdersResType
} from '@/schemaValidations/order.schema'

const orderApiRequest = {
    create: (body: CreateOrdersBodyType) => http.post<CreateOrdersResType>('/orders', body),
    getList: (queryParams: GetOrdersQueryParamsType) =>
        http.get<GetOrdersResType>('/orders', {
            params: {
                fromDate: queryParams.fromDate?.toISOString(),
                toDate: queryParams.toDate?.toISOString()
            }
        }),
    getDetail: (orderId: number) => http.get<GetOrderDetailResType>(`/orders/${orderId}`),
    updateOrder: (orderId: number, body: UpdateOrderBodyType) =>
        http.put<UpdateOrderResType>(`/orders/${orderId}`, body),
    pay: (body: PayGuestOrdersBodyType) => http.post<PayGuestOrdersResType>('/orders/pay', body)
}

export default orderApiRequest
