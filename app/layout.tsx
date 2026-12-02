import Script from "next/script";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import {
  BUSINESS_NAME,
  OG_IMAGE,
  SITE_URL,
  localBusinessJsonLd,
  toJsonLd,
  websiteJsonLd,
} from "@/app/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Metadados padrão. Cada página define o próprio título, descrição,
// canonical e Open Graph (ver app/page.tsx e app/lib/services.ts).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Auto Escola em Taboão da Serra | Auto Escola Cancun",
    template: `%s | ${BUSINESS_NAME}`,
  },
  description:
    "Auto escola em Taboão da Serra há 26 anos. Primeira habilitação de carro e moto, adição de categoria, reabilitação e aulas práticas. Fale pelo WhatsApp.",
  applicationName: BUSINESS_NAME,
  openGraph: {
    siteName: BUSINESS_NAME,
    locale: "pt_BR",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#14285a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[var(--foreground)]">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-16919657566"
          strategy="afterInteractive"
        />
        <Script id="google-ads-cancun" strategy="afterInteractive">
          {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'AW-16919657566');
  `}
        </Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: toJsonLd([localBusinessJsonLd, websiteJsonLd]),
          }}
        />
        {children}
      </body>
    </html>
  );
}
