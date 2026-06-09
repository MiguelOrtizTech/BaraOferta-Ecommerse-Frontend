import axios from 'axios';

const authAxios = (token: string) =>
  axios.create({
    baseURL: 'https://localhost:7284/api',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

export default authAxios;
