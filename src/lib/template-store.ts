import { gallery, services, site, testimonials } from "./data";

export async function getTemplateData() {
  return {
    site,
    services,
    gallery,
    testimonials
  };
}

export type LandingData = Awaited<ReturnType<typeof getTemplateData>>;
