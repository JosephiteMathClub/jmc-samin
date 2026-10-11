import Events from "@/views/Events";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "8th Josephite Math Mania 2026 | Competitions, Olympiads & Festivals",
  description: "8th Josephite Math Mania 2026 (Sept 24-26, 2026) hosted by St. Joseph Higher Secondary School & JMC in partnership with Bangladesh Math Olympiad (BdMO) & Ganit School.",
  keywords: [
    "8th Josephite Math Mania 2026",
    "Josephite Math Mania 2026",
    "Math Olympiad Bangladesh",
    "BdMO regional qualification",
    "Ganit School",
    "Josephite Math Club Events",
    "St. Joseph Higher Secondary School Math",
    "Let Infinity Be Your Limit",
    "Human Calculator",
    "Calculus Bee",
    "Escape Room Math",
    "Geometry Dash",
    "Find-based Math Olympiad",
    "Proof-based Math Olympiad",
    "5 Minute Professor",
    "Probability Pressure",
    "Treasure Hunt Math",
    "Wall Magazine Display",
  ],
  alternates: {
    canonical: "/events",
  },
  openGraph: {
    title: "8th Josephite Math Mania 2026 | Josephite Math Club",
    description: "From September 24 to 26, 2026, St. Joseph Higher Secondary School proudly hosted the 8th Josephite Math Mania 2026. Official BdMO & Ganit School partnership with 22 diverse segments.",
    url: "https://jmc-sjs.org/events",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "8th Josephite Math Mania 2026 - Festivals & Olympiads",
    description: "Explore the 22 segments of the 8th Josephite Math Mania 2026, featuring BdMO direct qualification, individual showdowns, and immersive team quests.",
  },
};

export default function Page() {
  const eventsJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://jmc-sjs.org/events#webpage",
        "url": "https://jmc-sjs.org/events",
        "name": "8th Josephite Math Mania 2026 - Events & Festivals Portal",
        "description": "Official events and registration portal for the 8th Josephite Math Mania 2026, organized by the Josephite Math Club (JMC) at St. Joseph Higher Secondary School.",
        "isPartOf": {
          "@id": "https://jmc-sjs.org/#website"
        },
        "breadcrumb": {
          "@id": "https://jmc-sjs.org/events#breadcrumb"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://jmc-sjs.org/events#breadcrumb",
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
            "name": "8th Josephite Math Mania 2026",
            "item": "https://jmc-sjs.org/events"
          }
        ]
      },
      {
        "@type": "Event",
        "@id": "https://jmc-sjs.org/events#mathmania2026",
        "name": "8th Josephite Math Mania 2026",
        "alternateName": "Josephite Math Mania 2026",
        "description": "From September 24 to September 26, 2026, St. Joseph Higher Secondary School proudly hosted one of the country's most anticipated academic festivals—the 8th Josephite Math Mania 2026. Organized by the Josephite Math Club (JMC), this landmark event featured an official academic partnership with the Bangladesh Math Olympiad (BdMO) and Ganit School, direct regional qualification for BdMO, and 22 diverse competitive segments. Motto: 'Let Infinity Be Your Limit'.",
        "startDate": "2026-09-24T08:00:00+06:00",
        "endDate": "2026-09-26T18:00:00+06:00",
        "eventStatus": "https://schema.org/EventScheduled",
        "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
        "organizer": {
          "@id": "https://jmc-sjs.org/#organization"
        },
        "location": {
          "@type": "Place",
          "name": "St. Joseph Higher Secondary School campus",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "97 Asad Avenue, Mohammadpur",
            "addressLocality": "Dhaka",
            "postalCode": "1207",
            "addressCountry": "Bangladesh"
          }
        },
        "sponsor": [
          {
            "@type": "Organization",
            "name": "Bangladesh Math Olympiad (BdMO)"
          },
          {
            "@type": "Organization",
            "name": "Ganit School"
          }
        ]
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventsJsonLd) }}
      />
      <Events />
    </>
  );
}

