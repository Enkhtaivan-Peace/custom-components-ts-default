import { LocalName } from "common/cookie/_enums";
import { getLocal } from "common/storage/storageHook";
import Axios from "./http";

Axios.interceptors.request.use(
  async (config) => {
    const token = getLocal(LocalName.TOKEN);
    if (config.headers && !!token) {
      config.headers.Authorization = token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

Axios.interceptors.response.use(async (response) => {
  const isAllowPath = ["/"].includes(location.pathname);
  if (response.data.code === 401 && !isAllowPath) {
    throw Error;
  }
  return response;
});
