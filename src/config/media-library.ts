/**
 * Photography already approved and committed under public/media. Admin forms
 * offer these as suggestions; a URL may still be typed freely so the media
 * team can drop new files into public/media without a code change.
 */
export const mediaLibrary = [
  { value: "/media/church/hand-of-god-damas.jpg", label: "Hand of God branch — Damas" },
  { value: "/media/founders/apostle-ministering.jpg", label: "Apostle Westley Munyah ministering" },
  { value: "/media/founders/apostle-preaching.jpg", label: "Apostle Westley Munyah preaching" },
  { value: "/media/founders/founders-portrait.jpg", label: "Founders portrait" },
  { value: "/media/founders/founders-together.jpg", label: "Founders together" },
  { value: "/media/founders/pastor-carine.jpg", label: "Pastor Dr. Carine" },
  { value: "/media/founders/rev-ethel.jpg", label: "Pastor Ethel Wesley" },
  { value: "/media/services/candlelight-service-1.jpg", label: "Candlelight service (1)" },
  { value: "/media/services/candlelight-service-2.jpg", label: "Candlelight service (2)" },
  { value: "/media/services/candlelight-worship.jpg", label: "Candlelight worship" },
  { value: "/media/services/teaching-service.jpg", label: "Teaching service" },
] as const;

export const mediaPaths = mediaLibrary.map((m) => m.value);
