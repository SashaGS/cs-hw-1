import axios, { AxiosError } from "axios";
import { CamperListResponse } from "@/components/types/campers";

export type ApiError = AxiosError<{ error: string }>;

axios.defaults.baseURL = "https://campers-api.goit.study";

export const getCampers = async () => {
  const res = await axios.get<CamperListResponse>("/campers");
  return res.data;
};
