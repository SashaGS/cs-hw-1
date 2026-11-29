// app/notes/[id]/page.tsx
import { getSingelCamper } from "@/app/lib/api/api";

type Props = {
  params: Promise<{ camperId: string }>;
};

export default async function CamperDetails({ params }: Props) {
  const { camperId } = await params;
  const camper = await getSingelCamper(camperId);
  console.log("camper id:", camperId);

  return <div>CamperDetails</div>;
}
