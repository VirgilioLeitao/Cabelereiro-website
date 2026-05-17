import { LandingPage } from "@/components/landing-page";
import { getTemplateData } from "@/lib/template-store";

export default async function Home() {
  const data = await getTemplateData();
  return <LandingPage data={data} />;
}
