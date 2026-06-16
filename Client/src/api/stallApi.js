import axiosInstance from './axiosInstance'

export const getStallByIdApi     = (id)        => axiosInstance.get(`/stalls/${id}`)
export const updateStallApi      = (id, data)  => axiosInstance.put(`/stalls/${id}`, data)
export const deleteStallApi      = (id)        => axiosInstance.delete(`/stalls/${id}`)
export const updateStallStatusApi = (id, status) => axiosInstance.patch(`/stalls/${id}/status`, { status })