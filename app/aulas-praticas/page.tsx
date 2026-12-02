import { ServicePage, buildServiceMetadata } from "@/app/components/ServicePage";

const SLUG = "aulas-praticas";

export const metadata = buildServiceMetadata(SLUG);

export default function Page() {
  return <ServicePage slug={SLUG} />;
}
