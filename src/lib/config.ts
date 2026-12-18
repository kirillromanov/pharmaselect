/**
 * Demo visitor country until the site has a country picker.
 * Keys match `markets[].country` in `/content/products`.
 */
export const defaultMarketCountry = "Austria";

/**
 * Per-country switch for the professional page.
 * `true` shows the healthcare professional gate before the dossier.
 * A missing country or `false` skips the gate.
 */
export const hcpGateEnabledByCountry: Readonly<Record<string, boolean>> = {
  Austria: true,
  Czechia: true,
  Hungary: true,
  Poland: true,
  Romania: true,
  Slovakia: true,
};

export function isHcpGateEnabled(country: string) {
  return hcpGateEnabledByCountry[country] === true;
}
