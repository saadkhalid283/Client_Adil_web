"use client";

import { BadgeCheck, Clock, HandHeart, ReceiptText, Settings, ShieldCheck, Wrench } from "lucide-react";
import { RingingPhone } from "@/components/motion/RingingPhone";
import type { Translations } from "@/lib/types";
import { wa, PHONE_PRIMARY, RATING } from "@/lib/constants";
import { GoogleLogo } from "@/components/GoogleLogo";
import { RatingStars } from "@/components/RatingStars";
import { heroContent } from "@/lib/content/hero";
import { useOpenNow } from "@/lib/use-open-now";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Words } from "@/components/motion/Words";
import { SnowDrift } from "@/components/motion/SnowDrift";
import { SkylineDraw } from "@/components/motion/SkylineDraw";

export function Hero({ L }: { L: Translations }) {
  const isAr = L.dir === "rtl";
  const C = isAr ? heroContent.ar : heroContent.en;
  const open = useOpenNow();
  const statusText = open === null ? L.heroEyebrow : open ? C.open : C.closed;
  const statusState = open === null ? "pending" : open ? "open" : "closed";
  const icons = [Wrench, ReceiptText, Settings, ShieldCheck, Clock, HandHeart];

  return (
    <section id="home" className="hero-section">
      {/* Soft decorative blobs */}
      <div
        className="hero-blob"
        style={{ top: "-80px", insetInlineEnd: "-60px", width: "340px", height: "340px", background: "radial-gradient(circle, rgba(79,70,229,0.16), transparent 70%)" }}
      />
      <div
        className="hero-blob"
        style={{ bottom: "-60px", insetInlineStart: "-40px", width: "300px", height: "300px", background: "radial-gradient(circle, rgba(214, 64, 28,0.14), transparent 70%)" }}
      />
      <div className="hero-grid-lines" />
      <SnowDrift />
      <SkylineDraw trigger="load" />

      <div className="hero-inner">
        <div className="hero-grid">
          <div className="hero-copy hero-head">
            <div className="hero-eyebrow-row">
              <span className="verified-badge">
                <BadgeCheck size={14} />
                {L.verifiedBadge}
              </span>
              <div className="hero-eyebrow-wrap" data-state={statusState}>
                <span className="hero-eyebrow-dot" aria-hidden="true" />
                <span className="hero-eyebrow-text" role="status">{statusText}</span>
              </div>
            </div>

            <h1 className="hero-h1">
              <Words text={L.heroTitle1} trigger="load" />{" "}
              <br />
              <span className="hero-h1-accent"><Words text={L.heroTitle2} trigger="load" /></span>{" "}
              <span className="hero-h1-guarantee"><Words text={L.heroTitle3} trigger="load" /></span>
            </h1>
          </div>

          <figure className="hero-photo">
            <img src="/images/hero/team.webp" width={1774} height={887} alt={C.photoAlt} decoding="async" fetchPriority="high" />
          </figure>

          <div className="hero-copy hero-body">
            <ul className="hero-points">
              {C.points.map((p, i) => {
                const Icon = icons[i];
                return (
                  <li key={p}>
                    <span className="hero-points__icon" aria-hidden="true"><Icon size={15} strokeWidth={2.4} /></span>
                    {p}
                  </li>
                );
              })}
            </ul>

            <div className="hero-actions" data-call>
              <a href={`tel:${PHONE_PRIMARY}`} className="hero-call tap" onClick={(e) => { e.preventDefault(); window.trackPhoneConversion?.(e.currentTarget.href); }}>
                <RingingPhone size={24} />
                <span className="hero-call__text">
                  <span className="hero-call__label">{C.callLabel}</span>
                  <span className="hero-call__num" dir="ltr">{PHONE_PRIMARY}</span>
                </span>
              </a>
              <a href={wa(L.heroMsg)} className="hero-wa tap" onClick={(e) => { e.preventDefault(); window.trackWhatsappConversion?.(e.currentTarget.href); }}>
                <WhatsAppIcon size={20} />
                {C.waLabel}
              </a>
            </div>

            <div className="hero-proof">
              <div className="hero-proof__line">
                <GoogleLogo size={20} />
                <strong dir="ltr">{RATING}</strong>
                <span className="hero-proof__stars" data-reveal>
                  <RatingStars value={Number(RATING)} size={16} pop />
                </span>
                <span>· 18 {C.ratingLine}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
