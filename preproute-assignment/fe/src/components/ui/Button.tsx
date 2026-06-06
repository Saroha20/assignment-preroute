import React from "react";
import { clsx } from "clsx";

type Variant = "primary" | "ghost";
type Size = "sm" | "md";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: React.ReactNode;
}

const variantMap: Record<Variant, string> = {
  primary: "bg-indigo-400 text-white hover:bg-indigo-500 active:bg-indigo-600",
  ghost: "bg-indigo-50 text-indigo-500 hover:bg-indigo-100",
};

const sizeMap: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
};

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}) => {
  return (
    <button
      className={clsx(
        "rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed",
        variantMap[variant],
        sizeMap[size],
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
};
