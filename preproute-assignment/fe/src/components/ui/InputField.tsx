import React, { forwardRef } from "react";
import { clsx } from "clsx";
import { Label } from "./Label";

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  id: string;
  labelMuted?: boolean;
}

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, error, id, className, labelMuted = false, ...rest }, ref) => {
    return (
      <div className="flex flex-col gap-2">
        <Label htmlFor={id} muted={labelMuted}>
          {label}
        </Label>
        <input
          ref={ref}
          id={id}
          className={clsx(
            "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 placeholder-gray-300",
            "focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400",
            "transition-colors",
            error && "border-red-400",
            className
          )}
          {...rest}
        />
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
    );
  }
);

InputField.displayName = "InputField";
