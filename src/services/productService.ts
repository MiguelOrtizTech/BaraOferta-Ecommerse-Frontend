import axios from "axios";
import type { ProductDTO, ProductInsertDTO, ProductDeleteDTO } from "../types/product.types";
import type { PaginatedResponse } from "./paginated-response.types";
import authAxios from "./authAxios";
import { toast } from "react-toastify";

const API_URL = 'https://localhost:7284/api/Product';


export const getProductsPaginated = async(pageNumber= 1, pageSize = 10) => {
    const response = await axios.get<PaginatedResponse<ProductDTO>>(`${API_URL}?pageNumber=${pageNumber}&pageSize=${pageSize}`);
    return response.data;
}

export const getProductsPaginatedWithCategory = async (
  pageNumber = 1, 
  pageSize = 10, 
  generalFilter = ''
) => {
  const filterQuery = generalFilter ? `&generalFilter=${encodeURIComponent(generalFilter)}` : '';
  const response = await axios.get<PaginatedResponse<ProductDTO>>(
    `${API_URL}/with-categories?pageNumber=${pageNumber}&pageSize=${pageSize}${filterQuery}`
  );
  return response.data;
}


export const getProductById = async (data: ProductDTO) => {
    const response = await axios.get<ProductDTO>(`${API_URL}/${data.id}`);
    return response.data;
}

export const addProduct = async (data: ProductInsertDTO, token: string) => {
    const response = await authAxios(token).post(`${API_URL}`, data);

    return response.data;
}

export const updateProduct = async (data: ProductDTO, token: string, logout: () => void, navigate: () => void) => {
  try {
    const response = await authAxios(token).put(`${API_URL}/${data.id}`, data);

    toast.success("Producto actualizado exitosamente");
    return response.data;

  } catch (error: any) {
    if (error.response?.status === 401) {
      toast.error("Tu sesión ha caducado, vuelve a iniciar sesión");
      logout();
      navigate();
    } else {
      toast.error("Error al actualizar el producto");
    }
    throw error;
  }
};


export const deleteProduct = async (dto: ProductDeleteDTO, token: string) => {
    const dataToSend = {
        id: dto.id,
        rowVersion: dto.rowVersion,
        isActive: dto.isActive,
    };
    const response = await authAxios(token).delete(`${API_URL}/${dto.id}`, {data: dataToSend});
    return response.data;
}
