import type { ShippingAddressDTO, ShippingAddressInsertDTO, ShippingAddressDeleteDTO } from "../types/shippingAddress.types";
import type { PaginatedResponse } from "./paginated-response.types";
import authAxios from "./authAxios";
import type { API_Response } from "../types/apiResponse.types";


const API_URL = 'https://localhost:7284/api/ShippingAddress';

export const getPaginatedShippingAddress = async(pageNumber = 1, pageSize = 10, token: string) => {
    const response = await authAxios(token).get<PaginatedResponse<ShippingAddressDTO>>(`${API_URL}?pageNumber=${pageNumber}&pageSize=${pageSize}`);
    return response.data;
}

export const getShippingAddressId = async(id: string, token : string) => {
    const response = await authAxios(token).get<API_Response<ShippingAddressDTO>>(`${API_URL}/${id}`);
    return response.data.data;
}

export const addShippingAddress = async(data: ShippingAddressInsertDTO, token : string ) =>{
    const response = await authAxios(token).post(`${API_URL}`, data);
    return response.data;
}

export const updateShippingAddress = async(data: ShippingAddressDTO, token : string) => {
    const response = await authAxios(token).put(`${API_URL}/${data.id}`, data);
    return response.data;
}

export const deleteShippingAddress = async(dto: ShippingAddressDeleteDTO, token: string) =>{
    const dataToSend = {
        id: dto.id,
        rowVersion: dto.rowVersion,
        isActive: dto.isActive
    }

    const response = await authAxios(token).delete(`${API_URL}/${dto.id}`, {data: dataToSend});
    return response.data;
}