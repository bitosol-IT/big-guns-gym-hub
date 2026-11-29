import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/site/business-pages";
import { getPageHead } from "@/lib/business-site";

export const Route = createFileRoute("/terms")({
  component: () => <PolicyPage policy="terms" />,
  head: () => getPageHead("terms", "/terms"),
});