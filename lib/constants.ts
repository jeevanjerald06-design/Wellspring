export const SITE_CONFIG = {
  name: "Wellspring",
  shortName: "Wellspring",
  tagline: "Discover the Living Word.",
  nameTamil: "உயிரூற்று",
  taglineTamil: "ஜீவனுள்ள வார்த்தையைக் கண்டடையுங்கள்.",
  description:
    "Wellspring — Discover the Living Word. A reverent Scripture study platform featuring the World English Bible (WEB) and Tamil Bible across all 66 canonical books.",
  descriptionTamil:
    "உயிரூற்று — ஜீவனுள்ள வார்த்தையைக் கண்டடையுங்கள். 66 நியமன புத்தகங்களை உள்ளடக்கிய பரிசுத்த வேதாகம ஆய்வு தளம்.",
  navLinks: [
    { label: "Home", labelTamil: "முகப்பு", href: "/" },
    { label: "Bible", labelTamil: "வேதாகமம்", href: "/bible/GEN/1" },
    { label: "Search", labelTamil: "தேடல்", href: "/search" },
    { label: "AI Bible Assistant", labelTamil: "AI வேத உதவியாளர்", href: "/assistant" },
    { label: "Study", labelTamil: "படிப்பு", href: "/study" },
    { label: "About", labelTamil: "பற்றி", href: "/about" },
  ],
  translations: {
    tamil: {
      name: "Tamil Bible (பரிசுத்த வேதாகமம்)",
      format: "USFM",
      booksCount: 66,
      license: "CC-BY-SA",
    },
    english: {
      name: "World English Bible (WEB)",
      format: "HTML",
      booksCount: 66,
      chaptersCount: 1189,
      license: "Public Domain",
    },
  },
} as const;
