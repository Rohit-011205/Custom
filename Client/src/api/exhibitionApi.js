import axiosInstance from './axiosInstance'

export const getExhibitionsApi        = (params) => axiosInstance.get('/exhibitions', { params })
export const getExhibitionByIdApi     = (id)     => axiosInstance.get(`/exhibitions/${id}`)
export const createExhibitionApi      = (data)   => axiosInstance.post('/exhibitions', data)
export const updateExhibitionApi      = (id, data) => axiosInstance.put(`/exhibitions/${id}`, data)
export const deleteExhibitionApi      = (id)     => axiosInstance.delete(`/exhibitions/${id}`)
export const updateExhibitionStatusApi = (id, status) => axiosInstance.patch(`/exhibitions/${id}/status`, { status })

export const getStallsByExhibitionApi = (id, params) => axiosInstance.get(`/exhibitions/${id}/stalls`, { params })
export const createStallApi           = (id, data)   => axiosInstance.post(`/exhibitions/${id}/stalls`, data)
export const createBulkStallsApi      = (id, stalls) => axiosInstance.post(`/exhibitions/${id}/stalls/bulk`, { stalls })