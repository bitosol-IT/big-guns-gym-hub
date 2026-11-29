import { createFileRoute } from "@tanstack/react-router";
import { BMIPage } from "@/components/site/business-pages";
import { getPageHead } from "@/lib/business-site";

export const Route = createFileRoute("/bmi")({
  component: BMIPage,
  head: () => getPageHead("bmi", "/bmi"),
});