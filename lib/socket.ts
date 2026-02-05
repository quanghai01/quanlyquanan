import envConfig from '@/lib/config'
import { io } from 'socket.io-client'

const socket = io(envConfig.NEXT_PUBLIC_API_ENDPOINT, {
    auth: {
        Authorization: typeof window !== 'undefined' ? `Bearer ${localStorage.getItem('accessToken')}` : ''
    }
})

export default socket
