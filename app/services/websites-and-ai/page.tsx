import ServicePage, { buildServiceMetadata } from "@/app/components/ServicePage";
import { getServiceBySlug } from "@/app/lib/services";

const service = getServiceBySlug("websites-and-ai");

export const metadata = buildServiceMetadata(service);

export default function WebsitesAndAiPage() {
  return <ServicePage service={service} />;
}
