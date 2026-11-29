import axios, { AxiosError } from "axios";
import { CamperListResponse, CamperListItem } from "@/components/types/campers";

export type ApiError = AxiosError<{ error: string }>;

axios.defaults.baseURL = "https://campers-api.goit.study";

export const getCampers = async () => {
  const res = await axios.get<CamperListResponse>("/campers");
  return res.data;
};

export const getSingelCamper = async (id: string) => {
  const res = await axios.get<CamperListItem>(`/campers/${id}`);
  return res.data;
};
