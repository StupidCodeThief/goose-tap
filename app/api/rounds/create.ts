import type { Round } from "~/types/apiTypes";
import { instance } from "../axios-instance";

export const create = async () => {
  const response = await instance.post<Round>(`http://v2991160.hosted-by-vdsina.ru/api/v1/rounds`)

  return response.data;
}