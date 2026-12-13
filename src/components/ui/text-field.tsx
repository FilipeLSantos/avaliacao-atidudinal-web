"use client";

import { useId, type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

export const textFieldVariants = cva(
  "w-full rounded-padrao border text-texto placeholder:text-texto-suave transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "border-borda-forte bg-superficie hover:border-destaque focus:border-destaque",
        filled:
          "border-borda bg-superficie-sutil hover:border-borda-forte focus:border-destaque focus:bg-superficie",
        error:
          "border-perigo bg-superficie focus:border-perigo focus-visible:outline-perigo",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-10 px-3.5 text-sm",
        lg: "h-12 px-4 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export type TextFieldProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size" | "onChange" | "value"
> &
  VariantProps<typeof textFieldVariants> & {
    label: string;
    value: string;
    onChange: (value: string) => void;
    error?: string;
    hint?: string;
    labelHidden?: boolean;
    startIcon?: ReactNode;
    endAdornment?: ReactNode;
    inputClassName?: string;
  };

export function TextField({
  label,
  value,
  onChange,
  error,
  hint,
  variant,
  size,
  labelHidden = false,
  startIcon,
  endAdornment,
  className,
  inputClassName,
  type = "text",
  id: idExterno,
  ...props
}: TextFieldProps) {
  const idGerado = useId();
  const id = idExterno ?? idGerado;
  const erroId = `${id}-error`;
  const dicaId = `${id}-hint`;

  const varianteFinal = error ? "error" : (variant ?? "default");
  const describedBy =
    [hint ? dicaId : null, error ? erroId : null].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div className={cn("w-full", className)}>
      <label
        htmlFor={id}
        className={cn(
          "mb-1.5 block text-sm font-medium text-texto",
          labelHidden && "sr-only",
        )}
      >
        {label}
      </label>

      <div className="relative flex items-center">
        {startIcon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 flex items-center text-texto-suave"
          >
            {startIcon}
          </span>
        )}

        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          className={cn(
            textFieldVariants({ variant: varianteFinal, size }),
            startIcon && "pl-10",
            endAdornment && "pr-10",
            inputClassName,
          )}
          {...props}
        />

        {endAdornment && (
          <span className="absolute right-2 flex items-center">
            {endAdornment}
          </span>
        )}
      </div>

      {hint && !error && (
        <p id={dicaId} className="mt-1.5 text-xs text-texto-suave">
          {hint}
        </p>
      )}

      {error && (
        <p id={erroId} role="alert" className="mt-1.5 text-sm text-perigo-texto">
          {error}
        </p>
      )}
    </div>
  );
}
