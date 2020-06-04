import axios, { AxiosInstance } from 'axios';


const serverURL: string = 'http://54.185.44.145:443';

const api: AxiosInstance = axios.create({
  baseURL: serverURL
});

export default api;
