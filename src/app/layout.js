import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import SiteHeader from "../components/SiteHeader";
import Footer from "../components/Footer";
import PageEffects from "../components/PageEffects";
import { SITE_URL, SITE_NAME, DEFAULT_TITLE, DEFAULT_DESCRIPTION } from "../data/site";
import "./globals.css";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: `%s | ${SITE_NAME}` },
  description: DEFAULT_DESCRIPTION,
  alternates: { canonical: "/" },
  icons: { icon: "/logo.png" },
  verification: { google: "sNgXlMkFi6SSTSZVCc5g7M5mdvpnEvvzLvdPeaYshtg" },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: "Agnieszka Kozak – redakcja i korekta tekstów, książek, e-booków i artykułów. Słowa Doskonale.",
    url: "/",
    images: ["/logo.png"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1A2E35",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pl" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&family=Montserrat:wght@300;400;500;600;700&family=Alex+Brush&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="App" data-testid="app-root">
          <SiteHeader />
          <main>{children}</main>
          <Footer />
        </div>
        <PageEffects />
        <Analytics />
        <Script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="4876c8b3-8246-484f-a480-7a78971e84ba"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
