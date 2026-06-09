"use client";

import { ImagePlus, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import {
  ALLOWED_SCREENSHOT_TYPES,
  MAX_SCREENSHOT_SIZE_BYTES,
} from "@/lib/meldingen/klanten";

export interface ScreenshotValue {
  dataUrl: string;
  name: string;
}

interface ScreenshotUploadProps {
  value?: ScreenshotValue;
  onChange: (value?: ScreenshotValue) => void;
  error?: string;
}

export function ScreenshotUpload({ value, onChange, error }: ScreenshotUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [localError, setLocalError] = useState<string>();

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) {
      return;
    }

    if (!ALLOWED_SCREENSHOT_TYPES.includes(file.type as (typeof ALLOWED_SCREENSHOT_TYPES)[number])) {
      setLocalError("Alleen PNG, JPG, WEBP of GIF is toegestaan");
      return;
    }

    if (file.size > MAX_SCREENSHOT_SIZE_BYTES) {
      setLocalError("Screenshot mag maximaal 5 MB zijn");
      return;
    }

    setLocalError(undefined);

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChange({ dataUrl: reader.result, name: file.name });
      }
    };
    reader.readAsDataURL(file);
  }

  const displayError = error ?? localError;

  return (
    <div className="space-y-3">
      <div>
        <Label className="text-black">Screenshot</Label>
        <p className="text-sm text-[var(--domogo-text-muted)]">
          Optioneel — voeg een schermafbeelding toe ter ondersteuning
        </p>
      </div>

      {value ? (
        <div className="overflow-hidden rounded-lg border border-[var(--domogo-border)] bg-white">
          <div className="relative aspect-video w-full bg-[#fafafa]">
            <Image
              src={value.dataUrl}
              alt={value.name}
              fill
              unoptimized
              className="object-contain p-2"
            />
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-[var(--domogo-border)] px-3 py-2">
            <span className="truncate text-xs text-[var(--domogo-text-muted)]">
              {value.name}
            </span>
            <button
              type="button"
              onClick={() => onChange(undefined)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--domogo-text-muted)] transition-colors hover:text-black"
            >
              <X className="size-3.5" />
              Verwijderen
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={cn(
            "flex min-h-28 w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed bg-[#fafafa] px-4 py-6 text-center transition-colors hover:border-[var(--domogo-green)] hover:bg-white",
            displayError && "border-destructive",
          )}
        >
          <span className="flex size-10 items-center justify-center rounded-full bg-[var(--domogo-green-soft)] text-[var(--domogo-green-icon)]">
            <ImagePlus className="size-5" />
          </span>
          <span className="text-sm font-medium text-black">Screenshot toevoegen</span>
          <span className="text-xs text-[var(--domogo-text-muted)]">
            PNG, JPG, WEBP of GIF · max. 5 MB
          </span>
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={ALLOWED_SCREENSHOT_TYPES.join(",")}
        className="hidden"
        onChange={handleFileChange}
      />

      {displayError ? <p className="text-sm text-destructive">{displayError}</p> : null}
    </div>
  );
}
