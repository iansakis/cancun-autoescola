import { Header } from "@/app/components/Header";
import { Hero } from "@/app/components/Hero";
import { CnhBrasilProcess } from "@/app/components/CnhBrasilProcess";
import { Packages } from "@/app/components/Packages";
import { Services } from "@/app/components/Services";
import { StudentSuccess } from "@/app/components/StudentSuccess";
import { Reviews } from "@/app/components/Reviews";
import { Contact } from "@/app/components/Contact";
import { Footer } from "@/app/components/Footer";
import { WhatsappFloatingButton } from "@/app/components/WhatsappFloatingButton";
import { PromoPopup } from "@/app/components/PromoPopup";
import type { Metadata } from "next";
import { OG_IMAGE, getWhatsappUrl } from "@/app/lib/site";

const HOME_TITLE = "Auto Escola em Taboão da Serra | Auto Escola Cancun";
const HOME_DESCRIPTION =
  "Auto escola em Taboão da Serra há 26 anos, no Jardim Maria Rosa. Primeira habilitação de carro e moto, adição de categoria, reabilitação e aulas práticas.";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: "/",
    images: [OG_IMAGE],
  },
};

const NATAL_MESSAGE =
  "Olá! Vi a promoção de Natal no site da Autoescola Cancun e gostaria de saber mais sobre a oferta de R$ 599.";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <CnhBrasilProcess />
        <Packages />
        <Services />
        <StudentSuccess />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <WhatsappFloatingButton />
      <PromoPopup
        imageSrc="/images/promocoes/natal-2026.webp"
        imageAlt="Promoção de Natal da Auto Escola Cancun"
        href={getWhatsappUrl(NATAL_MESSAGE)}
        // Válida até 25/12/2026 às 23h59 no horário de Brasília (UTC-3)
        endsAt="2026-12-25T23:59:59-03:00"
      />
    </>
  );
}
