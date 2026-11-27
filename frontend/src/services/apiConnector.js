import axios from "axios";
import Cookies from "js-cookie";

export const axiosInstance = axios.create({
  withCredentials: true,
});

export const apiConnector = (method, url, bodyData, headers = {}, params) => {
  const token = Cookies.get("token");
  const authHeaders = token ? { Authorization: `Bearer ${token}` } : {};

  return axiosInstance({
    method: method,
    url: url,
    ...(bodyData && { data: bodyData }),
    headers: {
      "Content-Type": "application/json",
      ...authHeaders,
      ...headers,
    },
    ...(params && { params: { ...params } }),
  });
};

export const apiConnectorFormData = (method, url, bodyData, headers = {}, params) => {
  const token = Cookies.get("token");
  const authHeaders = token ? { Authorization: `Bearer ${token}` } : {};

  return axiosInstance({
    method: method,
    url: url,
    data: bodyData ? bodyData : null,
    headers: {
      "Content-Type": "multipart/form-data",
      ...authHeaders,
      ...headers,
    },
    params: params ? params : null,
  });
};
