/**
 * The professional gate flag lives in `src/lib/config.ts`.
 * These re-exports keep the existing content-layer import working.
 */
export {
  defaultMarketCountry,
  hcpGateEnabledByCountry,
  isHcpGateEnabled,
} from "@/lib/config";
