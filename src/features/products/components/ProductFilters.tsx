"use client";

import { useState } from "react";
import { useProductFilters } from "@/features/products/hooks/useProductFilters";
import { cn } from "@/lib/utils/cn";

type FilterOption = {
  id: string;
  label: string;
};

type CheckboxTone = "gold" | "ink";

const CATEGORIES: FilterOption[] = [
  { id: "pure-extractions", label: "Pure Extractions" },
  { id: "private-reserve", label: "Private Reserve" },
  { id: "atelier-oils", label: "Atelier Oils" },
  { id: "discovery-vault", label: "Discovery Vault" },
];

const SCENT_FAMILIES: FilterOption[] = [
  { id: "floral", label: "Floral" },
  { id: "woody", label: "Woody" },
  { id: "oriental", label: "Oriental" },
  { id: "fresh", label: "Fresh" },
];

const OCCASIONS: FilterOption[] = [
  { id: "personal-use", label: "Personal Use" },
  { id: "wedding", label: "Wedding" },
  { id: "gift-sets", label: "Gift Sets" },
  { id: "birthday", label: "Birthday" },
];

function FilterCheckbox({
  option,
  checked,
  tone,
  onChange,
}: {
  option: FilterOption;
  checked: boolean;
  tone: CheckboxTone;
  onChange: () => void;
}) {
  return (
    <label className="flex w-full cursor-pointer items-center gap-2.5">
      <input
        type="checkbox"
        className="sr-only"
        checked={checked}
        onChange={onChange}
      />
      <span
        className={cn(
          "size-4 shrink-0 rounded-[2px] border border-solid border-[#ebe6de]",
          checked && tone === "gold" && "bg-[#c5a880]",
          checked && tone === "ink" && "bg-[#1a1a1a]",
          !checked && "bg-white",
        )}
      />
      <span className="text-[13px] font-normal whitespace-nowrap text-[#1a1a1a]">
        {option.label}
      </span>
    </label>
  );
}

function FilterBlock({
  title,
  options,
  selected,
  tone,
  onToggle,
}: {
  title: string;
  options: FilterOption[];
  selected: string[];
  tone: CheckboxTone;
  onToggle: (id: string) => void;
}) {
  return (
    <div className="flex w-full flex-col items-start gap-4">
      <p className="text-[12px] font-bold uppercase whitespace-nowrap text-[#1a1a1a]">
        {title}
      </p>
      <div className="flex w-full flex-col items-start gap-3">
        {options.map((option) => (
          <FilterCheckbox
            key={option.id}
            option={option}
            tone={tone}
            checked={selected.includes(option.id)}
            onChange={() => onToggle(option.id)}
          />
        ))}
      </div>
    </div>
  );
}

export function ProductFilters() {
  const [open, setOpen] = useState(false);
  const {
    query,
    setCategory,
    toggleOccasion,
    toggleScentFamily,
    setPriceRange,
  } = useProductFilters();

  const selectedCount =
    (query.category ? 1 : 0) +
    (query.scentFamilies?.length ?? 0) +
    (query.occasions?.length ?? 0);

  const selectedCategories = query.category ? [query.category] : [];
  const selectedScentFamilies = query.scentFamilies ?? [];
  const selectedOccasions = query.occasions ?? [];

  const minPrice = query.minPrice ?? 100;
  const maxPrice = query.maxPrice ?? 400;

  return (
    <aside className="w-full shrink-0 lg:w-[260px]">
      <button
        type="button"
        className="flex w-full items-center justify-between rounded border border-solid border-[#ebe6de] bg-white px-4 py-3 text-[12px] font-semibold uppercase text-[#1a1a1a] lg:hidden"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <span>
          Filters{selectedCount > 0 ? ` (${selectedCount})` : ""}
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/icons/chevron-down.svg"
          alt=""
          width={14}
          height={14}
          className={cn("transition-transform", open && "rotate-180")}
        />
      </button>
      <div
        className={cn(
          "flex-col items-start gap-8",
          open ? "mt-6 flex" : "hidden",
          "lg:mt-0 lg:flex",
        )}
      >
        <FilterBlock
          title="Category"
          options={CATEGORIES}
          selected={selectedCategories}
          tone="gold"
          onToggle={(id) => setCategory(id === query.category ? undefined : id)}
        />
        <div className="h-px w-full bg-[#ebe6de]" />
        <FilterBlock
          title="Scent Family"
          options={SCENT_FAMILIES}
          selected={selectedScentFamilies}
          tone="ink"
          onToggle={(id) => toggleScentFamily(id)}
        />
        <div className="h-px w-full bg-[#ebe6de]" />
        <FilterBlock
          title="Occasion"
          options={OCCASIONS}
          selected={selectedOccasions}
          tone="ink"
          onToggle={(id) => toggleOccasion(id)}
        />
        <div className="h-px w-full bg-[#ebe6de]" />
        <div className="flex w-full flex-col items-start gap-4">
          <p className="text-[12px] font-bold uppercase whitespace-nowrap text-[#1a1a1a]">
            Price Range
          </p>
          <div className="flex w-full max-w-[260px] flex-col items-start gap-3 lg:max-w-none">
            <div className="relative flex h-1 w-full items-center bg-[#ebe6de]">
              <div
                className="absolute top-0 h-1 bg-[#c5a880]"
                style={{
                  left: `${((minPrice - 100) / 300) * 100}%`,
                  width: `${((maxPrice - minPrice) / 300) * 100}%`,
                }}
              />
              <input
                type="range"
                min={100}
                max={400}
                value={minPrice}
                onChange={(event) =>
                  setPriceRange(
                    Math.min(Number(event.target.value), maxPrice - 10),
                    maxPrice,
                  )
                }
                className="absolute inset-x-0 top-0 h-1 w-full appearance-none bg-transparent accent-[#c5a880]"
                aria-label="Minimum price"
              />
              <input
                type="range"
                min={100}
                max={400}
                value={maxPrice}
                onChange={(event) =>
                  setPriceRange(
                    minPrice,
                    Math.max(Number(event.target.value), minPrice + 10),
                  )
                }
                className="absolute inset-x-0 top-0 h-1 w-full appearance-none bg-transparent accent-[#c5a880]"
                aria-label="Maximum price"
              />
            </div>
            <div className="flex w-full items-start justify-between text-[12px] font-normal whitespace-nowrap text-[#1a1a1a]">
              <input
                type="number"
                min={100}
                max={400}
                value={minPrice}
                onChange={(event) =>
                  setPriceRange(
                    Number(event.target.value) || 100,
                    maxPrice,
                  )
                }
                className="w-16 border border-[#ebe6de] bg-white px-2 py-1 text-[12px]"
                aria-label="Minimum price input"
              />
              <input
                type="number"
                min={100}
                max={400}
                value={maxPrice}
                onChange={(event) =>
                  setPriceRange(
                    minPrice,
                    Number(event.target.value) || 400,
                  )
                }
                className="w-16 border border-[#ebe6de] bg-white px-2 py-1 text-[12px]"
                aria-label="Maximum price input"
              />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
