"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";
import Image from "next/image";

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
}

export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, src, alt, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "relative flex shrink-0 overflow-hidden rounded-full",
        className,
      )}
      {...props}
    >
      {src ? (
        <Image
          className="aspect-square object-cover h-full w-full"
          src={src}
          alt={alt || "avatar"}
          fill
          sizes="40px"
          loading="lazy"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center rounded-full border border-border bg-surface">
          <div className="text-muted-foreground text-sm font-medium">?</div>
        </div>
      )}
    </div>
  ),
);
Avatar.displayName = "Avatar";
