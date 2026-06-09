import authAxios from "./authAxios";
import type { ApplicationUserDTO } from "../types/applicationUser.types";

const API_URL = "https://localhost:7284/api/ApplicationUser/profile";
const API_SECURE = "https://localhost:7284/api/Auth/request-change-email";

export const getProfile = async (token: string) => {
  const response = await authAxios(token).get<{
    data: ApplicationUserDTO;
    message: string;
    statusCode: number;
    success: boolean;
  }>(API_URL);
  return response.data.data;
};

export const updateProfile = async (
  data: Partial<ApplicationUserDTO>,
  token: string
) => {
  const response = await authAxios(token).put<ApplicationUserDTO>(
    `${API_URL}`,
    data
  );
  console.log(response);
  return response.data;
};

export const updateEmail = async (
  newEmail: string,
  Id: string,
  token: string
) => {
  const response = await authAxios(token).post(`${API_SECURE}`, {
    Id,
    newEmail,
  });
  return response.data;
};
