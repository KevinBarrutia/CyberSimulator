import type { Metadata } from "next";
import { PhishingModule } from "@/components/phishing-module";

export const metadata: Metadata = { title: "Phishing · CyberSim" };

export default function PhishingPage() {
  return <PhishingModule />;
}
