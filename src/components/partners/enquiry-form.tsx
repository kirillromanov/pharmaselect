"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

type FieldName = "name" | "organisation" | "email" | "country" | "interest" | "message" | "confirm";

type FormValues = Record<Exclude<FieldName, "confirm">, string> & {
  confirm: boolean;
};

const emptyValues: FormValues = {
  name: "",
  organisation: "",
  email: "",
  country: "",
  interest: "",
  message: "",
  confirm: false,
};

const interests = ["distribution", "regulatory", "other"] as const;

const fieldClass =
  "w-full rounded-2xl border border-line bg-white px-4 py-3 text-base text-navy";

export function EnquiryForm() {
  const t = useTranslations("partnersForm");
  const baseId = useId();
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [done, setDone] = useState(false);
  const successRef = useRef<HTMLHeadingElement>(null);

  function validate(next: FormValues) {
    const found: Partial<Record<FieldName, string>> = {};

    if (next.name.trim().length < 2) {
      found.name = t("errors.name");
    }

    if (next.organisation.trim().length < 2) {
      found.organisation = t("errors.organisation");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email.trim())) {
      found.email = t("errors.email");
    }

    if (next.country.trim().length < 2) {
      found.country = t("errors.country");
    }

    if (!interests.includes(next.interest as (typeof interests)[number])) {
      found.interest = t("errors.interest");
    }

    if (next.message.trim().length < 20) {
      found.message = t("errors.message");
    }

    if (!next.confirm) {
      found.confirm = t("errors.confirm");
    }

    return found;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);

    const first = (Object.keys(found) as FieldName[]).find((key) => found[key]);

    if (first) {
      document.getElementById(`${baseId}-${first}`)?.focus();
      return;
    }

    setDone(true);
    requestAnimationFrame(() => {
      successRef.current?.focus();
    });
  }

  if (done) {
    return (
      <div className="rounded-card border border-line bg-white px-6 py-8 sm:px-8" role="status">
        <h2
          ref={successRef}
          tabIndex={-1}
          className="text-[1.75rem] font-bold leading-headline text-navy outline-none"
        >
          {t("successTitle")}
        </h2>
        <p className="mt-4 text-body text-navy">{t("successBody")}</p>
        <div className="mt-8">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setValues(emptyValues);
              setErrors({});
              setDone(false);
            }}
          >
            {t("again")}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form className="rounded-card border border-line bg-white px-6 py-8 sm:px-8" onSubmit={onSubmit} noValidate>
      <h2 className="text-[1.75rem] font-bold leading-headline text-navy">{t("title")}</h2>
      <p className="mt-3 text-base leading-relaxed text-ink">{t("intro")}</p>
      <div className="mt-8 flex flex-col gap-5">
        <TextField
          id={`${baseId}-name`}
          name="name"
          label={t("name")}
          autoComplete="name"
          value={values.name}
          error={errors.name}
          onChange={(name) => setValues((current) => ({ ...current, name }))}
        />
        <TextField
          id={`${baseId}-organisation`}
          name="organisation"
          label={t("organisation")}
          autoComplete="organization"
          value={values.organisation}
          error={errors.organisation}
          onChange={(organisation) => setValues((current) => ({ ...current, organisation }))}
        />
        <TextField
          id={`${baseId}-email`}
          name="email"
          type="email"
          label={t("email")}
          autoComplete="email"
          value={values.email}
          error={errors.email}
          onChange={(email) => setValues((current) => ({ ...current, email }))}
        />
        <TextField
          id={`${baseId}-country`}
          name="country"
          label={t("country")}
          autoComplete="country-name"
          value={values.country}
          error={errors.country}
          onChange={(country) => setValues((current) => ({ ...current, country }))}
        />
        <div>
          <label htmlFor={`${baseId}-interest`} className="text-sm font-semibold text-navy">
            {t("interest")}
          </label>
          <select
            id={`${baseId}-interest`}
            name="interest"
            className={`${fieldClass} mt-2`}
            value={values.interest}
            aria-invalid={errors.interest ? true : undefined}
            aria-describedby={errors.interest ? `${baseId}-interest-error` : undefined}
            onChange={(event) =>
              setValues((current) => ({ ...current, interest: event.target.value }))
            }
          >
            <option value="">{t("interestPlaceholder")}</option>
            {interests.map((interest) => (
              <option key={interest} value={interest}>
                {t(`interests.${interest}`)}
              </option>
            ))}
          </select>
          {errors.interest ? <FieldError id={`${baseId}-interest-error`} message={errors.interest} /> : null}
        </div>
        <div>
          <label htmlFor={`${baseId}-message`} className="text-sm font-semibold text-navy">
            {t("message")}
          </label>
          <textarea
            id={`${baseId}-message`}
            name="message"
            rows={6}
            className={`${fieldClass} mt-2`}
            value={values.message}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? `${baseId}-message-error` : undefined}
            onChange={(event) =>
              setValues((current) => ({ ...current, message: event.target.value }))
            }
          />
          {errors.message ? <FieldError id={`${baseId}-message-error`} message={errors.message} /> : null}
        </div>
        <div>
          <label htmlFor={`${baseId}-confirm`} className="flex items-start gap-3 text-base leading-relaxed text-navy">
            <input
              id={`${baseId}-confirm`}
              name="confirm"
              type="checkbox"
              className="mt-1 size-4 accent-teal"
              checked={values.confirm}
              aria-invalid={errors.confirm ? true : undefined}
              aria-describedby={errors.confirm ? `${baseId}-confirm-error` : undefined}
              onChange={(event) =>
                setValues((current) => ({ ...current, confirm: event.target.checked }))
              }
            />
            <span>{t("confirm")}</span>
          </label>
          {errors.confirm ? <FieldError id={`${baseId}-confirm-error`} message={errors.confirm} /> : null}
        </div>
      </div>
      <div className="mt-8">
        <Button type="submit">{t("submit")}</Button>
      </div>
    </form>
  );
}

function TextField({
  id,
  name,
  label,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
}: {
  id: string;
  name: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: "text" | "email";
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-navy">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        className={`${fieldClass} mt-2`}
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? <FieldError id={`${id}-error`} message={error} /> : null}
    </div>
  );
}

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} className="mt-2 rounded-2xl bg-safety px-3 py-2 text-sm font-semibold text-navy">
      {message}
    </p>
  );
}
