import { ServicePage, buildServiceMetadata } from "@/app/components/ServicePage";

const SLUG = "adicao-de-categoria";

export const metadata = buildServiceMetadata(SLUG);

export default function Page() {
  return <ServicePage slug={SLUG} />;
}
