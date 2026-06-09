import axios from 'axios';

const API_URL = 'https://localhost:7284/api/Auth';

export interface RegisterDTO{
    fullName: string;
    email: string;
    password: string;
    passwordConfirm: string;
    phoneNumber: string;
}

export interface LoginDTO{
    email: string;
    password: string;
}

export const register = async (data: RegisterDTO) => {
    const response = await axios.post(`${API_URL}/register`, data);
    return response.data;
}

export const login = async (data: LoginDTO) => {
    const response = await axios.post(`${API_URL}/login`, data);
    return response.data;
}