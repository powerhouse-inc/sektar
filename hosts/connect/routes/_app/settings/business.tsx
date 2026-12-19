import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import type { BusinessDetails } from "document-models/books-settings";
import {
  businessFieldError,
  businessFieldPatch,
  useBusiness,
} from "../../../../../editors/sektar/kit/business.js";
import {
  setBusiness,
  useSektarDrive,
} from "../../../../../editors/sektar/kit/data.js";
import { useBooksSettingsState } from "../../../../../editors/sektar/kit/use-books-settings.js";
import {
  Alert,
  Card,
  Field,
  Input,
} from "../../../../../editors/sektar/kit/ui.js";

// A tab of the settings page: your business details, which new invoices take.
export const Route = createFileRoute("/_app/settings/business")({
  staticData: { settings: { label: "Business", order: 5 } },
  component: BusinessSettings,
});

type Key = Exclude<keyof BusinessDetails, "__typename">;

const GROUPS: { title: string; fields: [Key, string][] }[] = [
  {
    title: "Business",
    fields: [
      ["name", "Name"],
      ["street", "Street"],
      ["additionalStreet", "Address line 2"],
      ["postalCode", "Postcode"],
      ["city", "City"],
      ["region", "Region"],
      ["country", "Country"],
      ["email", "Email"],
      ["phone", "Phone"],
    ],
  },
  {
    title: "Tax",
    fields: [
      ["vatId", "VAT number"],
      ["taxNumber", "Tax number"],
      ["registrationId", "Company number"],
    ],
  },
  {
    title: "Bank",
    fields: [
      ["iban", "IBAN"],
      ["bic", "BIC"],
      ["accountName", "Account holder"],
    ],
  },
];

function BusinessSettings() {
  const drive = useSektarDrive();
  const { business } = useBusiness();
  const { settingsId, loading } = useBooksSettingsState();
  // The form stays mounted once loaded, even while a new settings document opens.
  const [loaded, setLoaded] = useState(false);
  if (!loaded && drive && !loading) setLoaded(true);
  // The text being typed per field, until it is saved; then the stored value shows again.
  const [typed, setTyped] = useState<Partial<Record<Key, string>>>({});
  const [error, setError] = useState<{ key: Key; message: string } | null>(
    null,
  );

  if (!drive || !loaded)
    return <p className="sk-small sk-text-muted">Loading the books…</p>;

  // Forgets the typed text, unless it changed since it was saved.
  const forget = (key: Key, saved?: string) =>
    setTyped((t) => {
      if (saved !== undefined && t[key] !== saved) return t;
      const { [key]: _gone, ...rest } = t;
      return rest;
    });

  const save = (key: Key) => {
    const text = typed[key];
    if (text === undefined) return;
    setError(null);
    const invalid = businessFieldError(key, text);
    if (invalid) return setError({ key, message: invalid });
    const patch = businessFieldPatch(business, key, text);
    if (!patch) return forget(key);
    void setBusiness(drive, settingsId, patch)
      .then(() => forget(key, text))
      .catch((err: unknown) =>
        setError({
          key,
          message: err instanceof Error ? err.message : String(err),
        }),
      );
  };

  return (
    <div className="sk-stack sk-stack--6">
      {GROUPS.map((group) => (
        <Card key={group.title} title={group.title}>
          <form
            className="sk-stack sk-stack--4"
            onSubmit={(e) => {
              e.preventDefault();
              const active = document.activeElement;
              if (active instanceof HTMLElement) active.blur();
            }}
          >
            {error &&
              error.key !== "country" &&
              group.fields.some(([k]) => k === error.key) && (
                <Alert tone="danger">{error.message}</Alert>
              )}
            {group.fields.map(([key, label]) => (
              <Field
                key={key}
                label={label}
                error={
                  error?.key === key && key === "country"
                    ? error.message
                    : undefined
                }
                style={{ maxWidth: 360 }}
              >
                <Input
                  value={typed[key] ?? business?.[key] ?? ""}
                  onChange={(e) =>
                    setTyped((t) => ({ ...t, [key]: e.target.value }))
                  }
                  onBlur={() => save(key)}
                />
              </Field>
            ))}
          </form>
        </Card>
      ))}
    </div>
  );
}
