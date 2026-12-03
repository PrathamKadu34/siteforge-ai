"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface SeparatorProps extends React.HTMLAttributes<HTMLHRElement> {}

export const Separator = React.forwardRef<HTMLHRElement, SeparatorProps>(
  ({ className, ...props }, ref) => (
    <hr
      ref={ref}
      className={cn(
        "border-border mx-auto [&>hr]:bg-border [&>hr]:border-none [&>hr]:h-[1px] [&>hr]:w-full",
        className,
      )}
      {...props}
    />
  ),
);
Separator.displayName = "Separator";
