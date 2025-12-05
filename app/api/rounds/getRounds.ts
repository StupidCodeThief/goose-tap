import type { RoundsResponse } from "~/types/apiTypes";
import { instance } from "../axios-instance";

export const getRounds = async () => {
  const response = await instance.get<RoundsResponse>('http://v2991160.hosted-by-vdsina.ru/api/v1/rounds')

  return response.data;
}