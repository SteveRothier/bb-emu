/** Drapeaux SVG simples (style plat + bordure, comme le menu Langue). */

const FLAGS: Record<string, string> = {
  en: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect width="60" height="40" fill="#b22234"/>
  <path d="M0 4.6h60M0 9.2h60M0 13.8h60M0 18.5h60M0 23.1h60M0 27.7h60M0 32.3h60M0 36.9h60" stroke="#fff" stroke-width="2.3"/>
  <rect width="24" height="21.5" fill="#3c3b6e"/>
</svg>`,
  fr: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect width="20" height="40" fill="#002395"/>
  <rect x="20" width="20" height="40" fill="#fff"/>
  <rect x="40" width="20" height="40" fill="#ed2939"/>
</svg>`,
  it: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect width="20" height="40" fill="#009246"/>
  <rect x="20" width="20" height="40" fill="#fff"/>
  <rect x="40" width="20" height="40" fill="#ce2b37"/>
</svg>`,
  de: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect width="60" height="13.4" fill="#000"/>
  <rect y="13.3" width="60" height="13.4" fill="#d00"/>
  <rect y="26.6" width="60" height="13.4" fill="#ffce00"/>
</svg>`,
  es: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect width="60" height="40" fill="#c60b1e"/>
  <rect y="10" width="60" height="20" fill="#ffc400"/>
  <rect x="14" y="15" width="7" height="10" fill="#ad1519"/>
</svg>`,
  pt: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect width="60" height="40" fill="#009b3a"/>
  <polygon points="30,4 54,20 30,36 6,20" fill="#fedf00"/>
  <circle cx="30" cy="20" r="8" fill="#002776"/>
  <path d="M23 21c3 2 11 2 14 0" fill="none" stroke="#fff" stroke-width="1.6"/>
</svg>`,
  ja: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect width="60" height="40" fill="#fff"/>
  <circle cx="30" cy="20" r="9" fill="#bc002d"/>
</svg>`,
  zh: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect width="60" height="40" fill="#de2910"/>
  <polygon points="12,8 13.5,12.5 18,12.5 14.4,15.3 15.8,20 12,17.2 8.2,20 9.6,15.3 6,12.5 10.5,12.5" fill="#ffde00"/>
  <circle cx="22" cy="7" r="1.3" fill="#ffde00"/>
  <circle cx="26" cy="11" r="1.3" fill="#ffde00"/>
  <circle cx="26" cy="17" r="1.3" fill="#ffde00"/>
  <circle cx="22" cy="21" r="1.3" fill="#ffde00"/>
</svg>`,
  ko: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect width="60" height="40" fill="#fff"/>
  <circle cx="30" cy="20" r="8" fill="#cd2e3a"/>
  <path d="M22 20a8 8 0 0 0 16 0 4 4 0 0 1-8 0 4 4 0 0 0-8 0z" fill="#0047a0"/>
  <g fill="#000">
    <rect x="9" y="8" width="10" height="2" transform="rotate(35 14 9)"/>
    <rect x="9" y="12" width="10" height="2" transform="rotate(35 14 13)"/>
    <rect x="41" y="8" width="10" height="2" transform="rotate(-35 46 9)"/>
    <rect x="41" y="12" width="10" height="2" transform="rotate(-35 46 13)"/>
    <rect x="9" y="26" width="10" height="2" transform="rotate(-35 14 27)"/>
    <rect x="9" y="30" width="10" height="2" transform="rotate(-35 14 31)"/>
    <rect x="41" y="26" width="10" height="2" transform="rotate(35 46 27)"/>
    <rect x="41" y="30" width="10" height="2" transform="rotate(35 46 31)"/>
  </g>
</svg>`,
  ru: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect width="60" height="13.4" fill="#fff"/>
  <rect y="13.3" width="60" height="13.4" fill="#0039a6"/>
  <rect y="26.6" width="60" height="13.4" fill="#d52b1e"/>
</svg>`,
};

export function flagSvg(flag: string): string {
  return FLAGS[flag] ?? FLAGS.en;
}
