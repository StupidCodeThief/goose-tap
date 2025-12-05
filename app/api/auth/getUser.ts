import type { UserResponse } from "~/types/apiTypes";
import { instance } from "../axios-instance";

export const getUser = async () => {
  const response = await instance.get<UserResponse>('http://v2991160.hosted-by-vdsina.ru/api/v1/auth/me')

  return response.data;
}