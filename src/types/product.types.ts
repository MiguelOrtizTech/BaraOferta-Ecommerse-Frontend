import type { CategoryDTO } from "./category.types";

export interface ProductDTO{
    id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    imageUrl: string;
    categoryId: string;
    categoryDTO: CategoryDTO;
    rowVersion: string;
}

export interface ProductInsertDTO{
    name: string;
    description: string;
    price: number;
    stock: number;
    imageUrl: string;
    categoryId: string;
}

export interface ProductDeleteDTO{
    id: string;
    rowVersion: string;
    isActive: boolean
}