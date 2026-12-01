import type { Translations } from "../i18n/translations";

export type NavItem = {
  label: string;
  labelKey?: keyof Translations["nav"];
  to: string;
  /** "page" = real route (gets active state), "section" = hash anchor on the home page */
  kind: "page" | "section";
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", labelKey: "home", to: "/", kind: "page" },
  { label: "About Us", labelKey: "about", to: "/about", kind: "page" },
  { label: "Contact Us", labelKey: "contact", to: "/contact", kind: "page" },
];
