import businessData from "@/data/business.json";

export const business = businessData;

export type BusinessPageKey = keyof typeof business.seo.pages;

export function isUsable(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    !/^\[PLACEHOLDER:/i.test(value.trim())
  );
}

export function getVisibleGallery() {
  return business.gallery.filter((item) => isUsable(item.src) && isUsable(item.alt));
}

export function getVisibleAboutImages() {
  return business.about.images.filter((item) => isUsable(item.src) && isUsable(item.alt));
}

export function getVisiblePrograms() {
  return business.programs.filter((program) => isUsable(program.name));
}

export function isPageAvailable(page: BusinessPageKey): boolean {
  switch (page) {
    case "home":
    case "bmi":
      return true;
    case "about":
      return (
        isUsable(business.about.story) ||
        isUsable(business.about.mission) ||
        business.about.facilities.some((facility) => isUsable(facility.title)) ||
        business.about.reasonsToChooseUs.some((reason) => isUsable(reason.title)) ||
        getVisibleAboutImages().length > 0
      );
    case "programs":
      return getVisiblePrograms().length > 0;
    case "membership":
      return business.plans.some((plan) => isUsable(plan.name) && isUsable(plan.price));
    case "trainers":
      return business.trainers.some((trainer) => isUsable(trainer.name) && isUsable(trainer.specialty));
    case "gallery":
      return getVisibleGallery().length > 0;
    case "schedule":
      return business.hours.week.length > 0;
    case "transformations":
      return business.transformations.some(
        (story) => isUsable(story.name) && isUsable(story.beforeImage) && isUsable(story.afterImage),
      );
    case "faq":
      return business.faqs.some((item) => isUsable(item.question) && isUsable(item.answer));
    case "contact":
      return isUsable(business.contact.phone) || isUsable(business.contact.address.label);
    case "privacy":
      return business.policies.privacy.sections.some(isUsable);
    case "terms":
      return business.policies.terms.sections.some(isUsable);
  }
}

export function getWhatsAppNumber(): string {
  const localNumber = business.contact.phoneDigits.replace(/^0+/, "");
  return `${business.contact.countryCallingCode}${localNumber}`;
}

export function getDirectionsUrl(): string {
  const address = business.contact.address.label;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
}

export function getMapEmbedUrl(): string {
  const address = business.contact.address.label;
  return `https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}

export function getBusinessStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": ["HealthClub", "LocalBusiness"],
    name: business.name,
    telephone: business.contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.contact.address.streetAddress,
      addressLocality: business.contact.address.locality,
      addressRegion: business.contact.address.region,
      postalCode: business.contact.address.postalCode,
      addressCountry: business.contact.address.countryCode,
    },
    openingHoursSpecification: business.hours.week
      .filter((day) => !day.closed)
      .map((day) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${day.day}`,
        opens: day.open,
        closes: day.close,
      })),
    ...(business.socialLinks.length > 0
      ? { sameAs: business.socialLinks.map((link) => link.url).filter(isUsable) }
      : {}),
  };
}

export function getPageHead(page: BusinessPageKey, path: string) {
  const meta = business.seo.pages[page];
  return {
    meta: [
      { title: meta.title },
      { name: "description", content: meta.description },
      { property: "og:title", content: meta.title },
      { property: "og:description", content: meta.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: path },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: path }],
  };
}