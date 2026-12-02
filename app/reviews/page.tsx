import type { Metadata } from "next";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { ReviewsView } from "@/components/views/ReviewsView";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://adelcooling.com";

export const metadata: Metadata = {
  title: "Customer reviews",
  description:
    "اقرأ آراء عملاء عادل للتبريد والتكييف في جدة. تقييم 4.8 من 18 تقييماً من العملاء، من عملاء أصلحنا لهم المكيفات والثلاجات والغسالات.",
  alternates: { canonical: "/reviews" },
  openGraph: { url: "/reviews" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd(SITE_URL, [
          { name: "Home", path: "/" },
          { name: "Reviews", path: "/reviews" },
        ])}
      />
      <ReviewsView />
    </>
  );
}
