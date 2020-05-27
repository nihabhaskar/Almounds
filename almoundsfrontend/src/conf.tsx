import axios, { AxiosInstance } from 'axios';


const serverURL: string = 'http://192.168.1.48:2020';
//const serverURL: string = 'http://192.168.0.17:2020';

const api: AxiosInstance = axios.create({
  baseURL: serverURL
});

export default api;