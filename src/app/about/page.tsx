import About from "@/views/About";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About JMC - History, Executive Committee & Legacy",
  description: "Learn about the mission, founding history, Executive Committee (EC), Moderators, and Alumni of Josephite Math Club (EST. 2015). Driven by 'Let Infinity Be Your Limit'.",
  keywords: [
    "About Josephite Math Club",
    "Josephite Math Mania legacy",
    "8th Josephite Math Mania 2026",
    "Let Infinity Be Your Limit",
    "JMC Executive Committee",
    "JMC SJS Dhaka History",
    "JMC Moderators and Alumni",
    "St. Joseph Higher Secondary School Clubs",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About JMC - History & Executive Panel | Josephite Math Club",
    description: "Discover the founding history, constitution, active moderators, alumni legacy, and executive committee of the Josephite Math Club since 2015. Organizers of the 8th Josephite Math Mania 2026.",
    url: "https://jmc-sjs.org/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Josephite Math Club (JMC)",
    description: "Learn about our founding history, constitution, executive committee, and our landmark 8th Josephite Math Mania 2026 festival.",
  },
};

export default function Page() {
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://jmc-sjs.org/about#webpage",
        "url": "https://jmc-sjs.org/about",
        "name": "About Josephite Math Club - History & Panel",
        "description": "Learn about the mission, founding history, constitution, and executive committee of the Josephite Math Club (EST. 2015).",
        "isPartOf": {
          "@id": "https://jmc-sjs.org/#website"
        },
        "breadcrumb": {
          "@id": "https://jmc-sjs.org/about#breadcrumb"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://jmc-sjs.org/about#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://jmc-sjs.org"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "About Us",
            "item": "https://jmc-sjs.org/about"
          }
        ]
      },
      {
        "@type": "EducationalOrganization",
        "name": "Josephite Math Club",
        "parentOrganization": {
          "@type": "HighSchool",
          "name": "St. Joseph Higher Secondary School",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Dhaka",
            "addressCountry": "Bangladesh"
          }
        },
        "slogan": "Let Infinity Be Your Limit",
        "description": "Premier cradle of critical thinking and intellectual growth. Organizers of the 8th Josephite Math Mania 2026, guided by dedicated Executive Committee members, faculty moderators, and an active alumni network."
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <About />
    </>
  );
}

