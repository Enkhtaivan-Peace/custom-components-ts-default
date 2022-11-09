import Axios from "./http";

Axios.interceptors.request.use(async (config) => {
  const isAllowPath = ["/"];
});
