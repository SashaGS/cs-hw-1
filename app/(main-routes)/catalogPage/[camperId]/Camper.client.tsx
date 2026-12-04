"use client";

import css from "./CamperClient.module.css";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { getSingelCamper } from "@/app/lib/api/api";
// import {Details} from "../"
import Details from "@/components/Details/Details";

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
  // return <pre>{JSON.stringify(camper, null, 2)}</pre>;
  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading camper</p>;
  if (!camper) return null;
  return <Details camper={camper} />;
}
