import axios, { AxiosInstance } from 'axios';


<<<<<<< HEAD
const serverURL: string = 'http://10.0.0.192:2020';
=======
const serverURL: string = 'http://192.168.1.5:2020';
>>>>>>> 53a1e2005c99005a81f3cad41052d7f1dd1ee3f0

const api: AxiosInstance = axios.create({
  baseURL: serverURL
});

export default api;