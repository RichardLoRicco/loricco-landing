import ServicePage, { buildServiceMetadata } from "@/app/components/ServicePage";
import { getServiceBySlug } from "@/app/lib/services";

const service = getServiceBySlug("law-firm-consulting");

export const metadata = buildServiceMetadata(service);

export default function LawFirmConsultingPage() {
  return <ServicePage service={service} />;
}
