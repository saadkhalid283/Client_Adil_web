"use client";

import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import type { Translations } from "@/lib/types";
import { wa } from "@/lib/constants";
import { useCtaOnScreen } from "@/lib/use-cta-on-screen";

export function FloatingWhatsApp({ L }: { L: Translations }) {
  const tucked = useCtaOnScreen();

  return (
    <a
      href={wa(L.floatMsg)}
      className="float-wa"
      data-desktop
      data-tucked={tucked}
      aria-hidden={tucked}
      inert={tucked}
      aria-label="WhatsApp"
      title={L.waBtn}
      onClick={(e) => { e.preventDefault(); window.trackWhatsappConversion?.(e.currentTarget.href); }}
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}
