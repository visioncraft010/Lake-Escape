import { rooms } from "@/lib/data";

export function StructuredData() {
  const baseUrl = "https://lakeescape.in";

  const resortSchema = {
    "@context": "https://schema.org",
    "@type": ["Resort", "Hotel", "LodgingBusiness"],
    "@id": `${baseUrl}/#resort`,
    name: "Lake Escape",
    alternateName: "Lake Escape Tehri",
    description:
      "A bespoke floating luxury boutique hotel on Tehri Lake, Uttarakhand. Featuring four panoramic overwater staterooms, private 85ft vessel charters, wood-fired Himalayan deck dining, 360-degree stargazing skydeck, and complimentary speedboat transfers from Koti Colony Jetty.",
    url: baseUrl,
    logo: {
      "@type": "ImageObject",
      url: `${baseUrl}/icon-512.png`,
      width: 512,
      height: 512,
    },
    image: [
      `${baseUrl}/media/lake-escape-boat-1.webp`,
      `${baseUrl}/images/rooms/suite-room/Suite Room Interior - 1.webp`,
      `${baseUrl}/images/views/sunset-sailing.webp`,
      `${baseUrl}/images/rooftop/Rooftop - 1.webp`,
    ],
    telephone: "+91-9762985044",
    email: "info@lakeescape.in",
    priceRange: "₹18,999 - ₹80,000",
    currenciesAccepted: "INR",
    paymentAccepted: "UPI, Credit Card, Debit Card, Bank Transfer",
    checkinTime: "14:00",
    checkoutTime: "11:00",
    numberOfRooms: 4,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Koti Colony Jetty, Tehri Lake",
      addressLocality: "New Tehri",
      addressRegion: "Uttarakhand",
      postalCode: "249124",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 30.3782,
      longitude: 78.4803,
    },
    hasMap: "https://maps.google.com/?q=30.3782,78.4803",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "154",
      bestRating: "5",
      worstRating: "1",
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Overwater Luxury Staterooms", value: true },
      { "@type": "LocationFeatureSpecification", name: "360° Open-Air Stargazing Skydeck", value: true },
      { "@type": "LocationFeatureSpecification", name: "Complimentary Speedboat Jetty Transfer", value: true },
      { "@type": "LocationFeatureSpecification", name: "Private Chef & Wood-Fired Deck Dining", value: true },
      { "@type": "LocationFeatureSpecification", name: "Silent Solar Hybrid Cruising", value: true },
      { "@type": "LocationFeatureSpecification", name: "Whole Vessel Private Charter (Up to 12 Guests)", value: true },
    ],
    makesOffer: [
      ...rooms.map((room) => ({
        "@type": "Offer",
        name: room.name,
        description: room.description,
        price: room.price,
        priceCurrency: "INR",
        url: `${baseUrl}/rooms/${room.slug}`,
        availability: "https://schema.org/InStock",
      })),
      {
        "@type": "Offer",
        name: "Whole Boat Private Charter (85ft Vessel)",
        description: "Exclusive overnight buyout of all 4 staterooms for up to 12 guests with private crew and dining.",
        price: 80000,
        priceCurrency: "INR",
        url: `${baseUrl}/boat-experience`,
        availability: "https://schema.org/InStock",
      },
    ],
    sameAs: [
      "https://www.instagram.com/lakeescapetehri",
      "https://www.facebook.com/lakeescapetehri",
      "https://maps.google.com/?q=30.3782,78.4803",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    name: "Lake Escape",
    alternateName: "Lake Escape Tehri Lake",
    url: baseUrl,
    description:
      "Official booking & concierge website for Lake Escape — floating luxury hotel and private boat charter on Tehri Lake, Uttarakhand.",
    publisher: {
      "@id": `${baseUrl}/#resort`,
    },
    inLanguage: "en-IN",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(resortSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
