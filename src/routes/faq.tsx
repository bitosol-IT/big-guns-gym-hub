import { createFileRoute } from "@tanstack/react-router";
import { FAQPage } from "@/components/site/business-pages";
import { getPageHead } from "@/lib/business-site";

export const Route = createFileRoute("/faq")({
  component: FAQPage,
  head: () => getPageHead("faq", "/faq"),
});