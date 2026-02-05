import http from '@/lib/http'
import {
    TableListResType,
    CreateTableBodyType,
    TableResType,
    UpdateTableBodyType
} from '@/schemaValidations/table.schema'

const tableApiRequest = {
    getList: () => http.get<TableListResType>('/tables'),
    getDetail: (id: number) => http.get<TableResType>(`/tables/${id}`),
    create: (body: CreateTableBodyType) => http.post<TableResType>('/tables', body),
    update: (id: number, body: UpdateTableBodyType) => http.put<TableResType>(`/tables/${id}`, body),
    delete: (id: number) => http.delete<TableResType>(`/tables/${id}`)
}

export default tableApiRequest
