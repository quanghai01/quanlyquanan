import TableForm from './table-form'

export default async function TablePage({
    params,
    searchParams
}: {
    params: Promise<{ tableNumber: string }>
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const { tableNumber } = await params
    const { token } = await searchParams

    return <TableForm tableNumber={Number(tableNumber)} token={token as string || null} />
}
