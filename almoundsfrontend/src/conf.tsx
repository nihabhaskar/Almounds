import axios, { AxiosInstance } from 'axios';


const serverURL: string = 'http://192.168.86.144:2020';

const api: AxiosInstance = axios.create({
  baseURL: serverURL
});

export default api;