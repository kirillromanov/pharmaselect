/**
 * Product shape for `/content/products/*.json`.
 * Clinical strings must start with `[Placeholder:` so the demo never
 * presents invented medical facts as real. `getProducts` enforces that.
 * No product records are included in this phase.
 */
export type ProductMarket = {
  country: string;
  status: string;
  validUntil: string | null;
};

export type ProductFaq = {
  question: string;
  answer: string;
};

export type ProductStudy = {
  title: string;
  summary: string;
  citation: string;
  doi: string | null;
};

export type ProductReference = {
  title: string;
  citation: string;
  doi: string | null;
};

export type ProductDocument = {
  title: string;
  href: string;
  kind: string;
};

export type Product = {
  name: string;
  slug: string;
  activeIngredient: string;
  atc: string;
  category: string;
  form: string;
  route: string;
  strengths: string[];
  packSizes: string[];
  therapeuticArea: string;
  indications: string;
  posology: string;
  contraindications: string;
  warnings: string;
  excipients: string;
  shelfLifeMonths: number | null;
  storage: string;
  retestPeriod: string;
  approvalType: string;
  markets: ProductMarket[];
  patient: {
    summary: string;
    howToTake: string;
    safety: string;
    faq: ProductFaq[];
    leaflet: string | null;
  };
  professional: {
    mechanism: string;
    studies: ProductStudy[];
    references: ProductReference[];
    documents: ProductDocument[];
    medInfoContact: string;
  };
  revisionDate: string;
  version: string;
};
