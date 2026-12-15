import type { Metadata } from "next";
import AboutMe from "./AboutMe";
import MyJourney from "./MyJourney";
import { JsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { siteUrl } from "@/lib/siteConfig";

const pageUrl = `${siteUrl}/about`;

const description =
  "Steven Sousa's engineering experience: production mobile ownership, conversational and voice AI integrations, Java/Spring Boot services, and enterprise systems.";

export const metadata: Metadata = {
  title: "Experience & About",
  description,
  openGraph: {
    title: "Experience & About | Steven Sousa — Software Engineer",
    description,
    url: pageUrl,
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@stevensousa1776",
    title: "Experience & About | Steven Sousa",
    description,
    images: [{ url: `${pageUrl}/opengraph-image`, alt: "About Steven Sousa — Software Engineer" }],
  },
  alternates: { canonical: pageUrl },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        type="WebPage"
        pageName="Experience & About | Steven Sousa — Software Engineer"
        pageDescription={description}
        pageUrl={pageUrl}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteUrl },
          { name: "About", url: pageUrl },
        ]}
      />

      <div className="pb-24">
        {/* Page hero */}
        <div className="px-4 pt-14 pb-10 text-center">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight animate-fade-slide-down">
            About Me
          </h1>
          <p className="mt-3 text-muted-foreground text-base md:text-lg animate-fade-slide-down">
            Software Engineer · Full Stack, Mobile &amp; AI Integrations
          </p>
        </div>

        <AboutMe />
        <MyJourney />
      </div>
    </>
  );
}
