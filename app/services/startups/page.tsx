import ServicePage, { buildServiceMetadata } from "@/app/components/ServicePage";
import { getServiceBySlug } from "@/app/lib/services";

const service = getServiceBySlug("startups");

export const metadata = buildServiceMetadata(service);

export default function StartupsPage() {
  return <ServicePage service={service} />;
}
