export interface CategoryDTO{
    id: string;
    name: string;
}

export interface CategoryInsertDTO{
    Name: string;
}

export interface CategoryDeleteDTO{
    Id: string;
    IsActive: boolean;
}
