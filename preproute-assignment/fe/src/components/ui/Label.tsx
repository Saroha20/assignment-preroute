import React from "react";
import { clsx } from "clsx";

interface LabelProps {
  children: React.ReactNode;
  htmlFor?: string;
  className?: string;
  muted?: boolean;
}

export const Label: React.FC<LabelProps> = ({
  children,
  htmlFor,
  className,
  muted = false,
}) => {
  return (
    <label
      htmlFor={htmlFor}
      className={clsx(
        "text-sm font-medium leading-none",
        muted ? "text-gray-400" : "text-gray-700",
        className
      )}
    >
      {children}
    </label>
  );
};
