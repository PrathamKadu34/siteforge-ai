"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

interface TabsContextValue {
  value: string;
  onValueChange: (value: string) => void;
}

const TabsContext = React.createContext<TabsContextValue | null>(null);

export interface TabsRootProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
}

export const TabsRoot = React.forwardRef<HTMLDivElement, TabsRootProps>(
  ({ defaultValue, value, onValueChange, children }, ref) => {
    const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue ?? "");
    const controlledValue = value ?? uncontrolledValue;
    const handleValueChange = React.useCallback(
      (v: string) => {
        if (!value) setUncontrolledValue(v);
        onValueChange?.(v);
      },
      [value, onValueChange],
    );
    const ctx = React.useMemo<TabsContextValue>(
      () => ({ value: controlledValue, onValueChange: handleValueChange }),
      [controlledValue, handleValueChange],
    );
    return (
      <TabsContext.Provider value={ctx}>
        <div ref={ref} className={cn("w-full", {})} {...{}}>
          {children}
        </div>
      </TabsContext.Provider>
    );
  },
);
TabsRoot.displayName = "TabsRoot";

export interface TabsListProps extends React.HTMLAttributes<HTMLDivElement> {}
export const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "inline-flex h-10 items-center justify-center rounded-lg border border-input bg-background p-1",
        className,
      )}
      {...props}
    />
  ),
);
TabsList.displayName = "TabsList";

export interface TabsTriggerProps extends React.HTMLAttributes<HTMLButtonElement> {
  value: string;
}

export const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ className, value, ...props }, ref) => {
    const ctx = React.useContext(TabsContext);
    if (!ctx) throw new Error("TabsTrigger must be used within TabsRoot");
    const active = ctx.value === value;
    return (
      <button
        ref={ref}
        onClick={() => ctx.onValueChange(value)}
        className={cn(
          "rounded-md px-3 py-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          active
            ? "bg-background shadow-sm"
            : "text-muted-foreground hover:text-muted-foreground",
          className,
        )}
        {...props}
      >
        {props.children}
      </button>
    );
  },
);
TabsTrigger.displayName = "TabsTrigger";

export interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

export const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  ({ className, value, ...props }, ref) => {
    const ctx = React.useContext(TabsContext);
    if (!ctx) throw new Error("TabsContent must be used within TabsRoot");
    const active = ctx.value === value;
    return (
      <div
        ref={ref}
        className={cn("mt-2", active ? "animate-in fade-in slide-in-from-top-2" : "hidden", className)}
        {...props}
      />
    );
  },
);
TabsContent.displayName = "TabsContent";
