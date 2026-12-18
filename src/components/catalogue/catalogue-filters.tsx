"use client";

import { useRef, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "@/i18n/navigation";
import {
  catalogueHref,
  type CatalogueFilters,
  type CatalogueOption,
} from "@/lib/catalogue";

type CatalogueFiltersProps = {
  filters: CatalogueFilters;
  areas: CatalogueOption[];
  forms: CatalogueOption[];
  countries: CatalogueOption[];
  labels: {
    legend: string;
    search: string;
    searchPlaceholder: string;
    area: string;
    form: string;
    country: string;
    allAreas: string;
    allForms: string;
    allCountries: string;
    apply: string;
  };
};

export function CatalogueFilters({
  filters,
  areas,
  forms,
  countries,
  labels,
}: CatalogueFiltersProps) {
  const router = useRouter();
  const qRef = useRef<HTMLInputElement>(null);

  function apply(partial: Partial<CatalogueFilters>) {
    const next: CatalogueFilters = {
      q: (qRef.current?.value ?? filters.q).trim(),
      area: filters.area,
      form: filters.form,
      country: filters.country,
      ...partial,
    };

    router.replace(catalogueHref(next), { scroll: false });
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    apply({});
  }

  return (
    <form
      method="get"
      action="/products"
      onSubmit={onSubmit}
      aria-label={labels.legend}
      aria-controls="catalogue-results"
      className="mt-10 grid gap-4 rounded-card border border-line bg-white p-4 sm:grid-cols-2 sm:p-6 xl:grid-cols-4"
    >
      <label className="block text-sm font-semibold text-navy sm:col-span-2 xl:col-span-1">
        {labels.search}
        <input
          ref={qRef}
          key={filters.q}
          type="search"
          name="q"
          defaultValue={filters.q}
          maxLength={120}
          placeholder={labels.searchPlaceholder}
          className="mt-2 h-12 w-full rounded-full border border-line bg-white px-4 text-base font-normal text-navy outline-none placeholder:text-ink focus-visible:border-teal focus-visible:ring-2 focus-visible:ring-teal"
        />
      </label>
      <SelectField
        name="area"
        label={labels.area}
        value={filters.area}
        allLabel={labels.allAreas}
        options={areas}
        onChange={(area) => apply({ area })}
      />
      <SelectField
        name="form"
        label={labels.form}
        value={filters.form}
        allLabel={labels.allForms}
        options={forms}
        onChange={(form) => apply({ form })}
      />
      <SelectField
        name="country"
        label={labels.country}
        value={filters.country}
        allLabel={labels.allCountries}
        options={countries}
        onChange={(country) => apply({ country })}
      />
      <div className="flex items-end sm:col-span-2 xl:col-span-4">
        <Button type="submit" className="w-full sm:w-auto">
          {labels.apply}
        </Button>
      </div>
    </form>
  );
}

function SelectField({
  name,
  label,
  value,
  allLabel,
  options,
  onChange,
}: {
  name: string;
  label: string;
  value: string;
  allLabel: string;
  options: CatalogueOption[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="block text-sm font-semibold text-navy">
      {label}
      <select
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 h-12 w-full rounded-full border border-line bg-white px-4 text-base font-normal text-navy outline-none focus-visible:border-teal focus-visible:ring-2 focus-visible:ring-teal"
      >
        <option value="">{allLabel}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
