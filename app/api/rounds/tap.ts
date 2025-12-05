import type { TapResponse } from "~/types/apiTypes";
import { instance } from "../axios-instance";

interface IParams {
  id?: string;
}

export const tap = async (params: IParams) => {
  const response = await instance.post<TapResponse>(`http://v2991160.hosted-by-vdsina.ru/api/v1/rounds/${params.id}/tap`)

  return response.data;
}