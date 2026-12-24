import { CONTACT_EMAIL, GITHUB_URL, site, SITE_URL } from "@/content/site";

const url = new URL("/", SITE_URL).href;

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${url}#organization`,
      name: site.name,
      url,
      logo: new URL("/apple-icon", SITE_URL).href,
      description: site.description,
      email: CONTACT_EMAIL,
      areaServed: "Metro Vancouver",
      sameAs: [GITHUB_URL],
    },
    {
      "@type": "WebSite",
      "@id": `${url}#website`,
      name: site.name,
      url,
      inLanguage: "en-CA",
      publisher: { "@id": `${url}#organization` },
    },
  ],
};

/** JSON-LD that tells search engines who runs the site. */
export function StructuredData() {
  // Escape "<" so no string can close the script tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />;
}
