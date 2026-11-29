import { createFileRoute } from "@tanstack/react-router";
import { SchedulePage } from "@/components/site/business-pages";
import { getPageHead } from "@/lib/business-site";

export const Route = createFileRoute("/schedule")({
  component: SchedulePage,
  head: () => getPageHead("schedule", "/schedule"),
});