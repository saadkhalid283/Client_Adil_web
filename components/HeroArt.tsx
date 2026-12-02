/** Product art for the home appliance block and service-page banners. Decorative: the headline carries the meaning. */
export type ArtKind = "ac" | "washer" | "fridge";

export const ART: Record<ArtKind, { src: string; width: number; height: number }> = {
  ac: { src: "/images/hero/ac.webp", width: 1200, height: 614 },
  washer: { src: "/images/hero/washer.webp", width: 900, height: 844 },
  fridge: { src: "/images/hero/fridge.webp", width: 900, height: 822 },
};

/** Single appliance for service pages. */
export function PageArt({ kind }: { kind: ArtKind }) {
  const a = ART[kind];
  return (
    <div className={`page-art page-art--${kind}`} aria-hidden="true">
      <img src={a.src} width={a.width} height={a.height} alt="" decoding="async" />
    </div>
  );
}
