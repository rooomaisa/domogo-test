"use client";

import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { KLANT_OPTIONS } from "@/lib/meldingen/klanten";

interface KlantSelectorProps {
  value?: string;
  onChange: (value?: string) => void;
}

export function KlantSelector({ value, onChange }: KlantSelectorProps) {
  const [query, setQuery] = useState("");
  const selected = KLANT_OPTIONS.find((klant) => klant.id === value);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    if (!normalized) {
      return KLANT_OPTIONS;
    }

    return KLANT_OPTIONS.filter(
      (klant) =>
        klant.naam.toLowerCase().includes(normalized) ||
        klant.referentie.toLowerCase().includes(normalized) ||
        klant.plaats.toLowerCase().includes(normalized),
    );
  }, [query]);

  return (
    <div className="space-y-3">
      {selected ? (
        <div className="flex items-start justify-between gap-3 rounded-lg border border-[var(--domogo-green)] bg-[var(--domogo-green-soft)] px-3 py-3">
          <div>
            <p className="text-sm font-semibold text-black">{selected.naam}</p>
            <p className="mt-0.5 text-xs text-[var(--domogo-text-muted)]">
              {selected.referentie} · {selected.plaats}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onChange(undefined)}
            className="rounded-md p-1 text-[var(--domogo-text-muted)] transition-colors hover:bg-white hover:text-black"
            aria-label="Klant verwijderen"
          >
            <X className="size-4" />
          </button>
        </div>
      ) : (
        <>
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[var(--domogo-text-muted)]" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Zoek klant op naam, nummer of plaats"
              className="h-11 pl-9 text-base"
            />
          </div>
          <ul className="max-h-48 space-y-1 overflow-y-auto rounded-lg border border-[var(--domogo-border)] bg-white p-1">
            {filtered.length === 0 ? (
              <li className="px-3 py-2 text-sm text-[var(--domogo-text-muted)]">
                Geen klanten gevonden
              </li>
            ) : (
              filtered.map((klant) => (
                <li key={klant.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(klant.id);
                      setQuery("");
                    }}
                    className="flex w-full flex-col rounded-md px-3 py-2 text-left transition-colors hover:bg-[#fafafa]"
                  >
                    <span className="text-sm font-medium text-black">{klant.naam}</span>
                    <span className="text-xs text-[var(--domogo-text-muted)]">
                      {klant.referentie} · {klant.plaats}
                    </span>
                  </button>
                </li>
              ))
            )}
          </ul>
        </>
      )}
    </div>
  );
}

export function KlantSelectorField({
  value,
  onChange,
}: KlantSelectorProps) {
  return (
    <div className="space-y-3">
      <div>
        <Label className="text-black">Klant</Label>
        <p className="text-sm text-[var(--domogo-text-muted)]">
          Optioneel — koppel de melding aan een klantdossier
        </p>
      </div>
      <KlantSelector value={value} onChange={onChange} />
    </div>
  );
}
