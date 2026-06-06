import React from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { Label } from "./Label";

interface NumberStepperProps {
  label: string;
  value: number;
  onChange: (val: number) => void;
  min?: number;
  max?: number;
  step?: number;
  formatDisplay?: (val: number) => string;
}

export const NumberStepper: React.FC<NumberStepperProps> = ({
  label,
  value,
  onChange,
  min = -Infinity,
  max = Infinity,
  step = 1,
  formatDisplay,
}) => {
  const increment = () => {
    if (value + step <= max) onChange(value + step);
  };

  const decrement = () => {
    if (value - step >= min) onChange(value - step);
  };

  const display = formatDisplay ? formatDisplay(value) : String(value);

  return (
    <div className="flex flex-col gap-2">
      <Label>{label}</Label>
      <div className="flex items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-3">
        <span className="text-sm font-medium text-gray-800">{display}</span>
        <div className="flex flex-col gap-0.5">
          <button
            type="button"
            onClick={increment}
            className="text-gray-400 hover:text-gray-700 transition-colors focus:outline-none"
            aria-label="Increase"
          >
            <ChevronUp size={14} />
          </button>
          <button
            type="button"
            onClick={decrement}
            className="text-gray-400 hover:text-gray-700 transition-colors focus:outline-none"
            aria-label="Decrease"
          >
            <ChevronDown size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
