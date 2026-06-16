import axiosInstance from './axiosInstance'

export const createBookingApi        = (data)          => axiosInstance.post('/bookings', data)
export const getMyBookingsApi        = ()              => axiosInstance.get('/bookings/my')
export const getAllBookingsApi        = (params)        => axiosInstance.get('/bookings', { params })
export const getBookingByIdApi       = (id)            => axiosInstance.get(`/bookings/${id}`)
export const updateBookingStatusApi  = (id, status, notes) => axiosInstance.patch(`/bookings/${id}/status`, { status, notes })
export const cancelBookingApi        = (id)            => axiosInstance.delete(`/bookings/${id}`)
export const getTicketApi            = (id)            => axiosInstance.get(`/bookings/${id}/ticket`)