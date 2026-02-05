'use client'

import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, Controller } from 'react-hook-form'
import { UpdateDishBody, UpdateDishBodyType } from '@/schemaValidations/dish.schema'
import { useEffect, useRef, useState } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Upload, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import dishApiRequest from '@/apiRequests/dish'
import mediaApiRequest from '@/apiRequests/media'
import { handleErrorApi } from '@/lib/utils'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from '@/components/ui/select'
import { DishStatus, DishStatusValues } from '@/app/constants/type'
import { Textarea } from '@/components/ui/textarea'
import { Field, FieldLabel, FieldError, FieldContent } from '@/components/ui/field'
import { useMutation, useQuery } from '@tanstack/react-query'

export default function EditDish({
    id,
    open,
    setOpen,
    onSubmitSuccess
}: {
    id?: number | null
    open: boolean
    setOpen: (value: boolean) => void
    onSubmitSuccess?: () => void
}) {
    const [file, setFile] = useState<File | null>(null)
    const imageInputRef = useRef<HTMLInputElement>(null)

    const {
        handleSubmit,
        control,
        reset,
        setError,
        setValue,
        watch,
        formState: { errors }
    } = useForm<UpdateDishBodyType>({
        resolver: zodResolver(UpdateDishBody) as any,
        defaultValues: {
            name: '',
            price: 0,
            description: '',
            image: '',
            status: DishStatus.Available
        }
    })


    const { data, isLoading: isFetching } = useQuery({
        queryKey: ['dishes', id],
        queryFn: () => dishApiRequest.getDish(id as number),
        enabled: !!id && open
    })


    useEffect(() => {
        if (data) {
            const { name, price, description, image, status } = data.payload.data
            reset({ name, price, description, image, status })
        }
    }, [data, reset])


    const uploadImageMutation = useMutation({
        mutationFn: (formData: FormData) => mediaApiRequest.upload(formData)
    })


    const updateDishMutation = useMutation({
        mutationFn: (body: UpdateDishBodyType) => dishApiRequest.update(id as number, body)
    })

    const onSubmit = async (values: UpdateDishBodyType) => {
        if (updateDishMutation.isPending || uploadImageMutation.isPending) return
        try {
            let body = { ...values }
            if (file) {
                const formData = new FormData()
                formData.append('file', file)
                const uploadRes = await uploadImageMutation.mutateAsync(formData)
                body.image = uploadRes.payload.data
            }
            const result = await updateDishMutation.mutateAsync(body)
            toast.success(result.payload.message)
            setOpen(false)
            setFile(null)
            if (onSubmitSuccess) onSubmitSuccess()
        } catch (error: any) {
            handleErrorApi({
                error,
                setError
            })
        }
    }

    const previewImage = file ? URL.createObjectURL(file) : watch('image')
    const isLoading = isFetching || updateDishMutation.isPending || uploadImageMutation.isPending

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className='sm:max-w-[600px] overflow-y-auto max-h-[90vh]'>
                <DialogHeader>
                    <DialogTitle>Chỉnh sửa món ăn</DialogTitle>
                    <DialogDescription>
                        Cập nhật thông tin chi tiết cho món ăn của bạn.
                    </DialogDescription>
                </DialogHeader>
                <form
                    noValidate
                    onSubmit={handleSubmit(onSubmit)}
                    className='space-y-4'
                >
                    <div className='relative flex flex-col items-center justify-center gap-4'>
                        {isFetching && (
                            <div className='absolute inset-0 z-10 flex items-center justify-center bg-background/50 backdrop-blur-[1px]'>
                                <Loader2 className='h-8 w-8 animate-spin text-primary' />
                            </div>
                        )}
                        <input
                            type='file'
                            accept='image/*'
                            className='hidden'
                            ref={imageInputRef}
                            onChange={(e) => {
                                const file = e.target.files?.[0]
                                if (file) {
                                    setFile(file)
                                    setValue('image', file.name)
                                }
                            }}
                        />
                        <Avatar
                            className='h-32 w-32 cursor-pointer rounded-xl border-2 border-dashed border-primary/20 hover:border-primary/50 transition-colors'
                            onClick={() => imageInputRef.current?.click()}
                        >
                            <AvatarImage src={previewImage} className='object-cover' />
                            <AvatarFallback className='rounded-none'>
                                <Upload className='h-8 w-8 text-muted-foreground' />
                            </AvatarFallback>
                        </Avatar>
                        <Button
                            type='button'
                            variant='outline'
                            size='sm'
                            onClick={() => imageInputRef.current?.click()}
                            className='gap-2'
                            disabled={isLoading}
                        >
                            <Upload className='h-4 w-4' />
                            Thay đổi ảnh
                        </Button>
                        {errors.image && <FieldError errors={[errors.image]} />}
                    </div>

                    <Field>
                        <FieldLabel htmlFor='name'>Tên món ăn</FieldLabel>
                        <FieldContent>
                            <Controller
                                control={control}
                                name='name'
                                render={({ field }) => (
                                    <Input id='name' placeholder='Nhập tên món ăn' {...field} disabled={isLoading} />
                                )}
                            />
                            <FieldError errors={[errors.name]} />
                        </FieldContent>
                    </Field>

                    <Field>
                        <FieldLabel htmlFor='price'>Giá (VNĐ)</FieldLabel>
                        <FieldContent>
                            <Controller
                                control={control}
                                name='price'
                                render={({ field }) => (
                                    <Input id='price' placeholder='Nhập giá món ăn' type='number' {...field} disabled={isLoading} />
                                )}
                            />
                            <FieldError errors={[errors.price]} />
                        </FieldContent>
                    </Field>

                    <Field>
                        <FieldLabel htmlFor='description'>Mô tả</FieldLabel>
                        <FieldContent>
                            <Controller
                                control={control}
                                name='description'
                                render={({ field }) => (
                                    <Textarea
                                        id='description'
                                        placeholder='Mô tả ngắn gọn về món ăn'
                                        className='min-h-[100px]'
                                        {...field}
                                        disabled={isLoading}
                                    />
                                )}
                            />
                            <FieldError errors={[errors.description]} />
                        </FieldContent>
                    </Field>

                    <Field>
                        <FieldLabel htmlFor='status'>Trạng thái</FieldLabel>
                        <FieldContent>
                            <Controller
                                control={control}
                                name='status'
                                render={({ field }) => (
                                    <Select
                                        onValueChange={field.onChange}
                                        value={field.value}
                                        disabled={isLoading}
                                    >
                                        <SelectTrigger id='status'>
                                            <SelectValue placeholder='Chọn trạng thái' />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {DishStatusValues.map((status) => (
                                                <SelectItem key={status} value={status}>
                                                    {status === 'Available' ? 'Đang bán' : 'Tạm dừng'}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                            <FieldError errors={[errors.status]} />
                        </FieldContent>
                    </Field>

                    <DialogFooter>
                        <Button type='submit' className='w-full' disabled={isLoading}>
                            {updateDishMutation.isPending && <Loader2 className='mr-2 h-4 w-4 animate-spin' />}
                            Lưu thay đổi
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
