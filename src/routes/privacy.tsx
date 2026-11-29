import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/site/business-pages";
import { getPageHead } from "@/lib/business-site";

export const Route = createFileRoute("/privacy")({
  component: () => <PolicyPage policy="privacy" />,
  head: () => getPageHead("privacy", "/privacy"),
});