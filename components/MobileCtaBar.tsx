"use client";

import { RingingPhone } from "@/components/motion/RingingPhone";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import type { Translations } from "@/lib/types";
import { wa, PHONE_PRIMARY } from "@/lib/constants";
import { heroContent } from "@/lib/content/hero";
import { useCtaOnScreen } from "@/lib/use-cta-on-screen";

/** Auto-hiding bottom dock. Tucks away while any `[data-call]` button group is on screen. */
export function MobileCtaBar({ L }: { L: Translations }) {
  const C = L.dir === "rtl" ? heroContent.ar : heroContent.en;
  const tucked = useCtaOnScreen();

  return (
    <div className="dock dock--v2" data-mobile data-tucked={tucked} aria-hidden={tucked} inert={tucked}>
      <a href={wa(L.floatMsg)} className="dock__btn dock__wa tap" onClick={(e) => { e.preventDefault(); window.trackWhatsappConversion?.(e.currentTarget.href); }}>
        <WhatsAppIcon size={20} />
        {C.dockWa}
      </a>
      <a href={`tel:${PHONE_PRIMARY}`} className="dock__btn dock__call tap" onClick={(e) => { e.preventDefault(); window.trackPhoneConversion?.(e.currentTarget.href); }}>
        <RingingPhone size={20} />
        {C.dockCall}
      </a>
    </div>
  );
}
