import { skills } from "@/lib/skills";
import { profile, siteUrl } from "@/lib/siteConfig";

interface PersonJsonLdProps {
  type?: "Person" | "WebSite" | "WebPage";
  pageName?: string;
  pageDescription?: string;
  pageUrl?: string;
}

export function JsonLd({
  type = "Person",
  pageName,
  pageDescription,
  pageUrl,
}: PersonJsonLdProps) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: profile.name,
    url: siteUrl,
    image: `${siteUrl}/ss-pictures/Steven%20Sousa.jpeg`,
    jobTitle: profile.role,
    description: profile.description,
    knowsAbout: skills.map((skill) => skill.name),
    sameAs: [profile.github, profile.linkedin],
    worksFor: { "@type": "Organization", name: "Symmons Industries, Inc." },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Bridgewater State University" },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "Steven Sousa — Software Engineer",
    url: siteUrl,
    description: profile.description,
    author: { "@id": `${siteUrl}/#person` },
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: pageName || profile.name,
    description: pageDescription || profile.description,
    url: pageUrl || siteUrl,
    isPartOf: { "@id": `${siteUrl}/#website` },
    author: { "@id": `${siteUrl}/#person` },
  };

  const schemas = type === "Person"
    ? [personSchema, websiteSchema]
    : [type === "WebPage" ? webPageSchema : websiteSchema];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}
