import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: {
    default: "ARTIS ACADEMY | Formations professionnelles pour artistes",
    template: "%s | ARTIS ACADEMY"
  },
  description:
    "Formations intensives de 35 jours pour artistes, créateurs et professionnels de l'audiovisuel. Certification RS6702, financements CPF, AFDAS et OPCO.",
  keywords: [
    "formation audiovisuelle",
    "certification RS6702",
    "formation artistes",
    "marketing de contenu",
    "réseaux sociaux",
    "CPF",
    "AFDAS"
  ],
  openGraph: {
    title: "ARTIS ACADEMY",
    description:
      "Développez votre carrière artistique grâce au contenu et aux réseaux sociaux.",
    type: "website",
    locale: "fr_FR"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        <LanguageProvider>
          <Navbar />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
