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
  { value: "/media/founders/Pastor Bishi Cyril.jpg", label: "Pastor Bishi Cyril" },
  { value: "/media/founders/Pastor Rose Resident Pastor Damas.jpg", label: "Pastor Rose (Resident Pastor, Damas)" },
  { value: "/media/founders/Pastor Shalom.jpg", label: "Pastor Shalom" },
  { value: "/media/founders/Pst Mama Eyongo.jpg", label: "Pastor Mama Eyongo" },
  { value: "/media/founders/Pst Mama Eyoum.jpg", label: "Pastor Mama Eyoum" },
  { value: "/media/founders/Pst Mama Jeanne.jpg", label: "Pastor Mama Jeanne" },
  { value: "/media/founders/resident Pastor Acacia.jpg", label: "Resident Pastor, Acacia" },
  { value: "/media/founders/charity 1.jpg", label: "Charity and outreach (1)" },
  { value: "/media/founders/charity 2.jpg", label: "Charity and outreach (2)" },
  { value: "/media/founders/choir ministrationj.jpg", label: "Choir ministration" },
  { value: "/media/founders/christian gathering Acacia.jpg", label: "Christian gathering, Acacia" },
  { value: "/media/founders/christain gathering at Damas.jpg", label: "Christian gathering, Damas" },
  { value: "/media/founders/christian gathering.jpg", label: "Christian gathering" },
  { value: "/media/founders/gathering acacia.jpg", label: "Gathering, Acacia" },
  { value: "/media/founders/school of ministry.jpg", label: "School of Ministry" },
  { value: "/media/services/candlelight-service-1.jpg", label: "Candlelight service (1)" },
  { value: "/media/services/candlelight-service-2.jpg", label: "Candlelight service (2)" },
  { value: "/media/services/candlelight-worship.jpg", label: "Candlelight worship" },
  { value: "/media/services/teaching-service.jpg", label: "Teaching service" },
] as const;

export const mediaPaths = mediaLibrary.map((m) => m.value);
