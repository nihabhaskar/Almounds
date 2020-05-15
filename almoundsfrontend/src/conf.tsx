import axios, { AxiosInstance } from 'axios';


const serverURL: string = 'http://10.0.0.192:2020';

const api: AxiosInstance = axios.create({
  baseURL: serverURL
});

export default api;