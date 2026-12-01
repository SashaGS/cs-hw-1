// app/notes/[id]/page.tsx
import { getSingelCamper } from "@/app/lib/api/api";
import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";
import CamperClient from "./Camper.client";

type Props = {
  params: Promise<{ camperId: string }>;
};

export default async function CamperDetails({ params }: Props) {
  const { camperId } = await params;
  const queryClient = new QueryClient();

  // const camper = await getSingelCamper(camperId);
  // console.log("camper id:", camper);
  await queryClient.prefetchQuery({
    queryKey: ["camper", camperId],
    queryFn: () => getSingelCamper(camperId),
  });
  return (
    <div>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <CamperClient />
      </HydrationBoundary>
    </div>
  );
}
