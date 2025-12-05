import type { LoginForm, LoginResponse } from "~/types/apiTypes";
import { instance } from "../axios-instance";

export const login = async (data: LoginForm) => {
  const response = await instance.post<LoginResponse>('http://v2991160.hosted-by-vdsina.ru/api/v1/auth/login', data)

  return response.data;
}