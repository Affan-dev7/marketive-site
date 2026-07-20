import type { Metadata } from "next";
import ServicesPage from "./services/page";

export const metadata: Metadata = {
  title: "Northbeam",
  description: "From your website to your ads to your content, we handle it all so you don't have to juggle five different people.",
};

export default function Home() {
  return <ServicesPage />;
}
