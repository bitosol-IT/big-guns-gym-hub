import { createFileRoute } from "@tanstack/react-router";
import { GalleryPage } from "@/components/site/business-pages";
import { getPageHead } from "@/lib/business-site";

export const Route = createFileRoute("/gallery")({
  component: GalleryPage,
  head: () => getPageHead("gallery", "/gallery"),
});