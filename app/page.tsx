import { EngineeringMenu } from "@/components/engineering-menu";
import Hero from "@/components/hero-section";
import { KalibrasiMenu } from "@/components/kalibrasi-menu";

export default function Home() {
  return (
    <section>
      <Hero />
      <EngineeringMenu />
      <KalibrasiMenu />
    </section>
  );
}
