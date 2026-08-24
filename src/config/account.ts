/**
 * Studio Calanque — account configuration.
 *
 * Everything that identifies this instance of the app (branding, the account
 * holder, locale and currency preferences) lives here so it can be changed in
 * one place instead of being scattered across components.
 */

export const brand = {
  name: "Studio Calanque",
  shortName: "Calanque",
  product: "Studio Calanque Finance",
  tagline: "Studio finances, from the creeks of Marseille",
  description:
    "Personal finance workspace for Studio Calanque — budget, bills, reports, debt, investments and net worth in one place.",
  repository: "https://github.com/gaelnap/fintrack",
} as const;

export const preferences = {
  /** BCP 47 tag used for every number, currency and date we format. */
  locale: "fr-FR",
  language: "Français (France)",
  currency: "EUR",
  currencySymbol: "€",
  dateFormat: "D/M/Y",
  timezone: "Europe/Paris (UTC+1)",
} as const;

export const profile = {
  displayName: "Studio Calanque",
  firstName: "Studio",
  lastName: "Calanque",
  role: "Independent design studio",
  email: "contact@studiocalanque.fr",
  phone: "+33 4 91 22 08 40",
  /** Date the studio was registered, shown in place of a birthday. */
  founded: "12.05.2019",
  location: "Marseille, France",
  address: {
    country: "France",
    city: "Marseille",
    postalCode: "13007",
    taxId: "FR42881530974",
  },
} as const;

/** Initials used by the monogram avatar and other compact brand spots. */
export const initials = `${profile.firstName[0]}${profile.lastName[0]}`;

/**
 * Formats an amount in the account currency, e.g. 220350 -> "220 350 €".
 * Pass Intl options to override, e.g. { maximumFractionDigits: 2 }.
 */
export const formatCurrency = (
  value: number,
  options: Intl.NumberFormatOptions = {}
) =>
  new Intl.NumberFormat(preferences.locale, {
    style: "currency",
    currency: preferences.currency,
    maximumFractionDigits: 0,
    ...options,
  }).format(value);

/** Formats a plain number in the account locale, e.g. 1234.5 -> "1 234,5". */
export const formatNumber = (
  value: number,
  options: Intl.NumberFormatOptions = {}
) => new Intl.NumberFormat(preferences.locale, options).format(value);
