import axios, { AxiosError } from "axios";
import {
  CamperListResponse,
  CamperListItem,
  FiltersResponse,
  CamperReviews,
} from "@/components/types/campers";

export type ApiError = AxiosError<{ error: string }>;

axios.defaults.baseURL = "https://campers-api.goit.study";

export const getCampers = async (
  page = 1,
  filters: Record<string, string> = {}
) => {
  // 1. Убираем пустые поля и приводим имена ключей к формату бэкенда (forms -> form)
  const cleanParams = Object.fromEntries(
    Object.entries(filters)
      .filter(([, value]) => value && value.trim() !== "")
      .map(([key, value]) => [
        key === "location" ? key : key.replace(/s$/, ""),
        value.trim(),
      ])
  );

  const res = await axios.get<CamperListResponse>("/campers", {
    params: {
      page,
      perPage: 4,
      ...cleanParams,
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

export const getSingleCampersReviws = async (id: string) => {
  const res = await axios.get<CamperReviews[]>(`/campers/${id}/reviews`);
  return res.data;
};
