"use client";

import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

export interface FilterOption {
  value: string;
  label: string;
}

export function FilterDropdown({
  value,
  onValueChange,
  options,
  ariaLabel,
  className,
}: {
  value: string;
  onValueChange: (value: string) => void;
  options: FilterOption[];
  ariaLabel: string;
  className?: string;
}) {
  return (
    <NativeSelect
      value={value}
      aria-label={ariaLabel}
      onChange={(event) => onValueChange(event.target.value)}
      className={className}
    >
      {options.map((option) => (
        <NativeSelectOption key={option.value} value={option.value}>
          {option.label}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  );
}
