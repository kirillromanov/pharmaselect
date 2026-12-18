import type { AppLocale } from "./routing";
import type en from "../../messages/en.json";

declare module "use-intl" {
  interface AppConfig {
    Locale: AppLocale;
    Messages: typeof en;
  }
}
