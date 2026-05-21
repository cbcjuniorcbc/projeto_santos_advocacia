import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { PracticeAreas } from "@/components/sections/PracticeAreas";
import { Differentials } from "@/components/sections/Differentials";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <PracticeAreas />
      <Differentials />
      <Contact />
    </>
  );
}
