import axios, { AxiosError } from "axios";
import {
  CamperListResponse,
  CamperListItem,
  FiltersResponse,
} from "@/components/types/campers";

export type ApiError = AxiosError<{ error: string }>;

axios.defaults.baseURL = "https://campers-api.goit.study";

export const getCampers = async (page = 1) => {
  const res = await axios.get<CamperListResponse>("/campers", {
    params: {
      page,
      perPage: 4,
    },
  });
  return res.data;
};

export const getSingelCamper = async (id: string) => {
  const res = await axios.get<CamperListItem>(`/campers/${id}`);
  return res.data;
};

export const getFilters = async () => {
  const res = await axios.get<FiltersResponse>("/campers/filters");
  return res.data;
};
