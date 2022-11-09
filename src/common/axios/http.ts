import axios, { AxiosInstance } from "axios";
import { config } from "common/config/config";
const Axios: AxiosInstance = axios.create({
  baseURL: config.Url.BACKEND_URL,
  headers: {
    "Cache-Control": "no-cache",
    "Content-Type": "application/json",
    Accept: "application/hal+json",
  },
});
export default Axios;
