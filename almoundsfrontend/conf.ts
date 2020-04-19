import axios, { AxiosInstance } from 'axios';

// this gets changed for production, but this works for local dev
const serverURL: string = 'http://localhost:2020';

// create the axios object used to interact with the API
const api: AxiosInstance = axios.create({
  baseURL: serverURL
});

export default api;
