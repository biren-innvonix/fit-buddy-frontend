import { loginValues } from "@/interfaces/auth.interface";
import { api } from "@/lib/axios.interceptor";

export const register = async (payload: loginValues) => {
  const response = await api.post("/auth/register", payload);
  return response.data;
};


export const login = async (payload: loginValues) => {
  const response = await api.post("/auth/login", payload);
  return response.data;
};
