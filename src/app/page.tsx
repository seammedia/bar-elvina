import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Rooms } from "@/components/rooms";
import { Signatures } from "@/components/signatures";
import { WhatsOn } from "@/components/whats-on";
import { Together } from "@/components/together";
import { Visit } from "@/components/visit";
import { Footer } from "@/components/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Re-render hourly so dated What's On events drop off after their date.
export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <About />
      <Rooms />
      <Signatures />
      <WhatsOn />
      <Together />
      <Visit />
      <Footer />
    </>
  );
}
