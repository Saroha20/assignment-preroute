import React from "react";
import { clsx } from "clsx";

interface Option {
  label: string;
  value: string;
}

interface RadioGroupProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  name: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  options,
  value,
  onChange,
  name,
}) => {
  return (
    <div className="flex items-center gap-8">
      {options.map((option) => {
        const isSelected = value === option.value;
        return (
          <label
            key={option.value}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={isSelected}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            <span
              className={clsx(
                "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                isSelected ? "border-indigo-500" : "border-gray-300"
              )}
            >
              {isSelected && (
                <span className="w-3 h-3 rounded-full bg-indigo-500 block" />
              )}
            </span>
            <span className="text-sm font-medium text-gray-700">
              {option.label}
            </span>
          </label>
        );
      })}
    </div>
  );
};
