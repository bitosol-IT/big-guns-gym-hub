import { createFileRoute } from "@tanstack/react-router";
import { TransformationsPage } from "@/components/site/business-pages";
import { getPageHead } from "@/lib/business-site";

export const Route = createFileRoute("/transformations")({
  component: TransformationsPage,
  head: () => getPageHead("transformations", "/transformations"),
});