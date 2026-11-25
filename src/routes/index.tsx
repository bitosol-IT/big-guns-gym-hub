import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/home-page";
import { getBusinessStructuredData, getPageHead } from "@/lib/business-site";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    ...getPageHead("home", "/"),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(getBusinessStructuredData()),
      },
    ],
  }),
});
