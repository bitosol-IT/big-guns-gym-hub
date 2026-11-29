import { createFileRoute } from "@tanstack/react-router";
import { MembershipPage } from "@/components/site/business-pages";
import { getPageHead } from "@/lib/business-site";

export const Route = createFileRoute("/membership")({
  component: MembershipPage,
  head: () => getPageHead("membership", "/membership"),
});