import axios from "axios";
import type { AxiosInstance } from "axios";



// const baseUrl = process.env.NEXT_PUBLIC_API_URL

const instance_api: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 5000,
});


export default instance_api