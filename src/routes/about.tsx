import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site/business-pages";
import { getPageHead } from "@/lib/business-site";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => getPageHead("about", "/about"),
});