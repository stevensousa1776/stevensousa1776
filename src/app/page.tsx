import type { Metadata } from "next";
import { profile, siteUrl } from "@/lib/siteConfig";
import About from "@/components/sections/about/About";
import Projects from "@/components/sections/projects/Projects";
import Skills from "@/components/sections/skills/Skills";
import Contact from "@/components/sections/contact/Contact";

export const metadata: Metadata = {
  title: { absolute: profile.title },
  description: profile.description,
  alternates: { canonical: siteUrl },
};

export default function Home() {
  return (
    <>
      <About />
      <Projects />
      <Skills />
      <Contact />
    </>
  );
}
