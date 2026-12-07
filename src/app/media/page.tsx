import type { Metadata } from "next";
import { MediaGalleryClient } from "@/components/media/MediaGalleryClient";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Media & Machine Galleries",
  description:
    "View photographs of IBIS International process air filtration equipment, rotary drum filters, dust collectors, and shop assemblies.",
};

export default function MediaPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery & Resources"
        title="Media / Galleries"
        subtitle="Below you’ll find images showing what our process air filtration, collection, and material-handling machines look like and how they operate—plus upcoming system videos."
        waveTo="charcoal"
      />
      <MediaGalleryClient />
    </>
  );
}
