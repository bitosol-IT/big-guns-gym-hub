import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/site/business-pages";
import { getPageHead } from "@/lib/business-site";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => getPageHead("contact", "/contact"),
});