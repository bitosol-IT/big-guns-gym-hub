import { createFileRoute } from "@tanstack/react-router";
import { ProgramsPage } from "@/components/site/business-pages";
import { getPageHead } from "@/lib/business-site";

export const Route = createFileRoute("/programs")({
  component: ProgramsPage,
  head: () => getPageHead("programs", "/programs"),
});