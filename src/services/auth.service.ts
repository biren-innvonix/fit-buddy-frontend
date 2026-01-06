import { ForgotPasswordValues, loginValues, VerifyOtpValues } from "@/interfaces/auth.interface";
import { api } from "@/lib/axios.interceptor";

export const register = async (payload: loginValues) => {
  const response = await api.post("/auth/register", payload);
  return response.data;
};

export const login = async (payload: loginValues) => {
  const response = await api.post("/auth/login", payload);
  return response.data;
};

export const forgotPassword = async (payload: ForgotPasswordValues) => {
  const response = await api.post("/auth/forgot-password", payload);
  return response.data;
};


export const verifyOtp = async (payload: VerifyOtpValues) => {
  const response = await api.post("/auth/verify-otp", payload);
  return response.data;
};