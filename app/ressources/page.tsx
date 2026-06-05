import ResourcesClient from "@/components/ResourcesClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ressources",
  description: "Articles et guides pour developper son audience, son portfolio et son projet certifiant."
};

export default function RessourcesPage() {
  return <ResourcesClient />;
}
