import { Header } from "@/components/site/Header";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Hero } from "@/components/site/Hero";
import { Gallery } from "@/components/site/Gallery";
import { FilmStories } from "@/components/site/FilmStories";
import { StudioProfile } from "@/components/site/StudioProfile";
import { Testimonials } from "@/components/site/Testimonials";
import { Contact } from "@/components/site/Contact";
import { ClientAccess } from "@/components/site/ClientAccess";
import { Footer } from "@/components/site/Footer";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Header />
      <main>
        <Hero />
        <Gallery />
        <FilmStories />
        <StudioProfile />
        <Testimonials />
        <Contact />
        <ClientAccess />
      </main>
      <Footer />
    </>
  );
}
