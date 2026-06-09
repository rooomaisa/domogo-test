"use client";

import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";

import { KlantSelectorField } from "@/components/meldingen/klant-selector";
import {
  ScreenshotUpload,
  type ScreenshotValue,
} from "@/components/meldingen/screenshot-upload";
import { TypeSelector } from "@/components/meldingen/type-selector";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { TITLE_MAX_LENGTH, type MeldingType } from "@/lib/meldingen/constants";

interface FieldErrors {
  title?: string;
  description?: string;
  form?: string;
}

export function NieuweMeldingForm() {
  const router = useRouter();
  const titleRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [klantId, setKlantId] = useState<string | undefined>();
  const [meldingType, setMeldingType] = useState<MeldingType | undefined>();
  const [screenshot, setScreenshot] = useState<ScreenshotValue | undefined>();
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const canSubmit = useMemo(
    () => title.trim().length > 0 && description.trim().length > 0 && !isSubmitting,
    [title, description, isSubmitting],
  );

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: FieldErrors = {};

    if (!title.trim()) {
      nextErrors.title = "Titel is verplicht";
    }

    if (!description.trim()) {
      nextErrors.description = "Beschrijving is verplicht";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      titleRef.current?.focus();
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/operations/meldingen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          klantId,
          meldingType,
          screenshot,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setFieldErrors({
          title: data.fieldErrors?.title,
          description: data.fieldErrors?.description,
          form: data.error ?? "Melding kon niet worden aangemaakt",
        });
        return;
      }

      router.push(`/taken/meldingen/${data.id}?created=${encodeURIComponent(data.code)}`);
    } catch {
      setFieldErrors({ form: "Er ging iets mis. Probeer het opnieuw." });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="domogo-panel p-6 md:p-8">
        <div className="space-y-8">
          <KlantSelectorField value={klantId} onChange={setKlantId} />

          <div className="space-y-2">
            <Label htmlFor="title" className="text-black">
              Wat is er mis?
            </Label>
            <Input
              ref={titleRef}
              id="title"
              name="title"
              autoFocus
              maxLength={TITLE_MAX_LENGTH}
              placeholder="Bijv. Klant heeft verkeerde meter ontvangen"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              aria-invalid={Boolean(fieldErrors.title)}
              className={cn(
                "h-12 text-base",
                fieldErrors.title && "border-destructive focus-visible:ring-destructive/30",
              )}
            />
            {fieldErrors.title ? (
              <p className="text-sm text-destructive">{fieldErrors.title}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Beschrijving</Label>
            <Textarea
              id="description"
              name="description"
              rows={4}
              placeholder="Wat is er precies gebeurd? Wanneer? Wat is de impact?"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              aria-invalid={Boolean(fieldErrors.description)}
              className={cn(
                "min-h-28 resize-y text-base",
                fieldErrors.description &&
                  "border-destructive focus-visible:ring-destructive/30",
              )}
            />
            {fieldErrors.description ? (
              <p className="text-sm text-destructive">{fieldErrors.description}</p>
            ) : null}
          </div>

          <ScreenshotUpload value={screenshot} onChange={setScreenshot} />

          <div className="space-y-3">
            <div>
              <Label>Type melding</Label>
              <p className="text-sm text-[var(--domogo-text-muted)]">Optioneel</p>
            </div>
            <TypeSelector value={meldingType} onChange={setMeldingType} />
          </div>

          {fieldErrors.form ? (
            <p className="text-sm text-destructive">{fieldErrors.form}</p>
          ) : null}

          <div className="flex justify-stretch lg:justify-end">
            <button
              type="submit"
              disabled={!canSubmit}
              className="domogo-btn-primary h-11 w-full min-w-[220px] px-8 text-base disabled:pointer-events-none disabled:opacity-50 lg:w-auto"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Bezig met indienen...
                </>
              ) : (
                "Melding indienen"
              )}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
