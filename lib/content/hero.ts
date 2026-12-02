export interface HeroContent {
  open: string;
  closed: string;
  callLabel: string;
  waLabel: string;
  microcopy: string;
  ratingLine: string;
  reviewLabel: string;
  photoAlt: string;
  /** Hero checklist: the first and last lines span the full width. */
  points: string[];
  dockWa: string;
  dockCall: string;
}

export const heroContent: { ar: HeroContent; en: HeroContent } = {
  ar: {
    open: "متاح الآن · طوارئ 24/7",
    closed: "متاح الآن · طوارئ 24/7",
    callLabel: "اتصل الآن",
    waLabel: "راسلنا على واتساب",
    microcopy: "اضغط للاتصال، ونحن نعتني براحتك.",
    ratingLine: "تقييماً على جوجل",
    reviewLabel: "رأي عميل",
    photoAlt: "فني عادل للتبريد بجانب مكيفات وثلاجة وغسالة",
    points: ["إصلاح مكيفات وثلاجات وغسالات في جدة", "سعر متفق عليه قبل البدء", "قطع غيار أصلية", "ضمان على كل إصلاح", "خدمة في نفس اليوم", "فنيون محترمون يحافظون على بيتك"],
    dockWa: "واتساب",
    dockCall: "اتصل الآن",
  },
  en: {
    open: "Available now · 24/7 emergency",
    closed: "Available now · 24/7 emergency",
    callLabel: "Call now",
    waLabel: "Message on WhatsApp",
    microcopy: "Tap to call and we will take care of your comfort.",
    ratingLine: "Google ratings",
    reviewLabel: "Customer review",
    photoAlt: "Adel Cooling technician beside air conditioners, a fridge and a washing machine",
    points: ["AC, fridge and washer repair in Jeddah", "Price agreed first", "Genuine spare parts", "Guaranteed repairs", "Same day service", "Respectful technicians who care for your home"],
    dockWa: "WhatsApp",
    dockCall: "Call now",
  },
};
