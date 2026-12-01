"use client";

import css from "./CamperClient.module.css";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { getSingelCamper } from "@/app/lib/api/api";

export default function CamperClient() {
  const { camperId } = useParams<{ camperId: string }>();

  const {
    data: camper,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["camper", camperId],
    queryFn: () => getSingelCamper(camperId),
    refetchOnMount: false,
    enabled: !!camperId,
  });
  // console.log(camper);
  return <pre>{JSON.stringify(camper, null, 2)}</pre>;
}
