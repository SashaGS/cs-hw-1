
// import { Redirect } from "next";
import { redirect } from "next/navigation";


export default function HomeP() {
  redirect("/homePage");
  return null;
}
