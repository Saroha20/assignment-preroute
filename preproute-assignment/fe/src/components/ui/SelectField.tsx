import React, { forwardRef } from "react";
import { ChevronDown } from "lucide-react";
import { clsx } from "clsx";
import { Label } from "./Label";

interface SelectFieldProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { label: string; value: string }[];
  placeholder?: string;
  error?: string;
  id: string;
}

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(
  ({ label, options, placeholder, error, id, className, ...rest }, ref) => {
    return (
      <div className="flex flex-col gap-2">
        <Label htmlFor={id}>{label}</Label>
        <div className="relative">
          <select
            ref={ref}
            id={id}
            className={clsx(
              "w-full appearance-none rounded-lg border border-gray-300 bg-white px-4 py-3 pr-10 text-sm text-gray-700 placeholder-gray-300 shadow-none",
              "focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400",
              "transition-colors",
              error && "border-red-400",
              className
            )}
            {...rest}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            size={18}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
          />
        </div>
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
    );
  }
);

SelectField.displayName = "SelectField";
