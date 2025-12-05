import type { RoundResponse } from "~/types/apiTypes";
import { instance } from "../axios-instance";

interface IParams {
  id?: string;
}

export const getRound = async (params: IParams) => {
  const response = await instance.get<RoundResponse>(`http://v2991160.hosted-by-vdsina.ru/api/v1/rounds/${params.id}`)

  return response.data;
}