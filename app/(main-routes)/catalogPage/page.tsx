import Catalog from "@/components/Catalog/Catalog";
import { getCampers } from "@/app/lib/api/api";
import CamperItem from "@/components/CamperItem/CamperItem";

// export const instant = false;

export default async function CatalogPage() {
  const dataCampers = await getCampers();

  return (
    <>
      <CamperItem />
      {/* <Catalog dataCampers={dataCampers} /> */}
    </>
  );
}
