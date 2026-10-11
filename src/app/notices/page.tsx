import Notices from "@/views/Notices";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Official Announcements & Club Notices | 8th Josephite Math Mania 2026",
  description: "Read official circulars, 8th Josephite Math Mania 2026 schedules, BdMO partnership guidelines, result publications, and notifications from Josephite Math Club (JMC).",
  keywords: [
    "8th Josephite Math Mania 2026 Notices",
    "Josephite Math Mania Announcements",
    "JMC Notices",
    "Math Club Circulars Dhaka",
    "BdMO Regional Selection Josephite",
    "Olympiad Syllabus BD",
    "Math Club Announcements",
    "Josephite Results Publications",
    "Let Infinity Be Your Limit",
  ],
  alternates: {
    canonical: "/notices",
  },
  openGraph: {
    title: "Official Announcements & Notices | 8th Josephite Math Mania 2026",
    description: "Stay informed with official circulars, event schedule updates, 8th Josephite Math Mania 2026 results, and math club notifications from St. Joseph Higher Secondary School.",
    url: "https://jmc-sjs.org/notices",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Official Notices - 8th Josephite Math Mania 2026",
    description: "Access official results, syllabus guidelines, and schedule announcements for the 8th Josephite Math Mania 2026.",
  },
};

export default function Page() {
  const noticesJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://jmc-sjs.org/notices#webpage",
        "url": "https://jmc-sjs.org/notices",
        "name": "Official Announcements & Club Notices",
        "description": "The central board for official circulars, schedules, results, and curriculum syllabi for Josephite Math Club activities.",
        "isPartOf": {
          "@id": "https://jmc-sjs.org/#website"
        },
        "breadcrumb": {
          "@id": "https://jmc-sjs.org/notices#breadcrumb"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://jmc-sjs.org/notices#breadcrumb",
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
            "name": "Notices",
            "item": "https://jmc-sjs.org/notices"
          }
        ]
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(noticesJsonLd) }}
      />
      <Notices />
    </>
  );
}

