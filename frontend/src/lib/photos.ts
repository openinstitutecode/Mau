// Public-website photography. Every slot maps to one file in /public/images (see public/images/README.md and
// scripts/fetch_site_photos.py, which downloads real, open-licence photographs and writes credits.json).
// If a file is missing the page falls back to a plain brand-colour panel, so the site never shows a broken image.

export type PhotoSlot =
  | "hero" | "about" | "study-phone" | "trainer" | "group-study" | "cta" | "login"
  | "prog-business" | "prog-marketing" | "prog-accounting" | "prog-office"
  | "banner-admissions" | "banner-support";

export const PHOTO_SLOTS: Record<PhotoSlot, { src: string; alt: string; position?: string }> = {
  hero: { src: "/images/hero.jpg", alt: "Students studying in small groups on a lawn at a Kenyan campus", position: "center 30%" },
  about: { src: "/images/about.jpg", alt: "Students taking notes in a lecture hall" },
  "study-phone": { src: "/images/study-phone.jpg", alt: "Two students working together at a computer" },
  trainer: { src: "/images/trainer.jpg", alt: "A trainer helping a student with his work" },
  "group-study": { src: "/images/group-study.jpg", alt: "Students studying together outdoors" },
  cta: { src: "/images/cta.jpg", alt: "Graduates in caps and gowns at a graduation ceremony", position: "center 25%" },
  login: { src: "/images/login.jpg", alt: "Students listening and taking notes in class", position: "center 20%" },
  "prog-business": { src: "/images/prog-business.jpg", alt: "A shop owner smiling in her shop" },
  "prog-marketing": { src: "/images/prog-marketing.jpg", alt: "Students working with phones and notebooks outdoors" },
  "prog-accounting": { src: "/images/prog-accounting.jpg", alt: "Students writing notes in class" },
  "prog-office": { src: "/images/prog-office.jpg", alt: "A trainer helping a student in a computer lab" },
  "banner-admissions": { src: "/images/banner-admissions.jpg", alt: "Students studying together outdoors" },
  "banner-support": { src: "/images/banner-support.jpg", alt: "Two students working together at a computer" },
};

export const PROGRAMME_PHOTO: Record<string, PhotoSlot> = {
  "diploma-business-management": "prog-business",
  "certificate-digital-marketing": "prog-marketing",
  "diploma-accounting-finance": "prog-accounting",
  "certificate-office-digital-skills": "prog-office",
};

export type PhotoCredit = { slot: string; title?: string; author: string; licence: string; source: string; url: string };
let creditsPromise: Promise<PhotoCredit[]> | null = null;
/** credits.json is written by the download script; absent (404) means no photos installed yet. */
export function loadPhotoCredits(): Promise<PhotoCredit[]> {
  creditsPromise ??= fetch("/images/credits.json")
    .then((r) => (r.ok && (r.headers.get("content-type") ?? "").includes("json") ? r.json() : []))
    .catch(() => []);
  return creditsPromise;
}
