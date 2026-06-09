import axios from "axios";
import type { CategoryDTO, CategoryInsertDTO, CategoryDeleteDTO } from "../types/category.types";
import type { PaginatedResponse } from "./paginated-response.types";
import authAxios from "./authAxios";

const API_URL = 'https://localhost:7284/api/Category';

export const getPaginatedCategories = async(pageNumber = 1, pageSize=10) => {
    const response = await axios.get<PaginatedResponse<CategoryDTO>>(`${API_URL}?pageNumber=${pageNumber}&pageSize=${pageSize}`);
    return response.data;
    
};

export const getCategoryById = async(dto: CategoryDTO) => {
    const response = await axios.get<CategoryDTO>(`${API_URL}/${dto.id}`);
    return response.data;
};

export const addCategory = async(dto: CategoryInsertDTO, token: string) => {
    const response = await authAxios(token).post(`${API_URL}`, dto);
    console.log(response.data);
    return response.data;
}

export const updateCategory = async(dto: CategoryDTO, token: string) => {
    const response = await authAxios(token).put(`${API_URL}/${dto.id}`, dto);
    return response.data;
}

export const deleteCategory = async(dto: CategoryDeleteDTO, token: string) => {
    const response = await authAxios(token).delete(`${API_URL}/${dto.Id}`, {data: dto});
    return response.data;
}