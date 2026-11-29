import { createFileRoute } from "@tanstack/react-router";
import { TrainersPage } from "@/components/site/business-pages";
import { getPageHead } from "@/lib/business-site";

export const Route = createFileRoute("/trainers")({
  component: TrainersPage,
  head: () => getPageHead("trainers", "/trainers"),
});