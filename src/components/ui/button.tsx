"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "size"> {
  variant?: "default" | "destructive" | "outline" | "ghost" | "link";
  size?: "default" | "sm" | "lg";
  isLoading?: boolean;
  asChild?: boolean;
}

const variants = {
  default: "bg-brand text-primary-foreground shadow-glow hover:brightness-110 transition-all active:scale-[0.98]",
  destructive:
    "bg-destructive text-destructive-foreground hover:bg-destructive/90 transition-all",
  outline:
    "border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-all",
  ghost: "hover:bg-accent hover:text-accent-foreground transition-all",
  link: "text-primary underline-offset-4 hover:underline transition-all",
};

const sizes = {
  default: "h-10 px-4 py-2 text-sm font-medium",
  sm: "h-8 px-3 text-xs font-medium",
  lg: "h-11 px-8 text-lg font-medium",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", isLoading, children, disabled, asChild, ...props }, ref) => {
    const base = cn(
      "inline-flex items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
      variants[variant],
      sizes[size],
      className,
    );

    if (asChild) {
      const childrenArray = React.Children.toArray(children);
      const child = childrenArray.find((c) => React.isValidElement(c)) as
        | React.ReactElement<any>
        | undefined;
      if (!child) return null;
      return React.cloneElement(child, {
        ref: ref as unknown as React.Ref<HTMLAnchorElement>,
        className: cn(child.props.className as string | undefined, base),
        disabled: disabled || undefined,
        ...props,
      } as any);
    }

    return (
      <button
        ref={ref}
        className={base}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <svg
              className="mr-2 h-4 w-4 animate-spin"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="text-current opacity-75"
                cx="12"
                cy="12"
                r="4"
                stroke="currentColor"
                strokeWidth="4"
              />
            </svg>
            Loading...
          </>
        ) : (
          children
        )}
      </button>
    );
  },
);

Button.displayName = "Button";
