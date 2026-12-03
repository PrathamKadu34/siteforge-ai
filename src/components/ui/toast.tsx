"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";
import { X, CheckCircle, AlertTriangle } from "lucide-react";

export type ToastVariant = "default" | "destructive" | "success";

export interface ToastProps {
  id: string;
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
}

const variantConfig: Record<ToastVariant, { icon: React.ElementType; bg: string; text: string }> = {
  default: { icon: AlertTriangle, bg: "bg-surface", text: "text-foreground" },
  destructive: { icon: AlertTriangle, bg: "bg-destructive/90", text: "text-destructive-foreground" },
  success: { icon: CheckCircle, bg: "bg-surface", text: "text-foreground" },
};

interface ToastContextValue {
  toasts: ToastProps[];
  add: (toast: Omit<ToastProps, "id">) => void;
  addToast: (toast: Omit<ToastProps, "id">) => void;
  remove: (id: string) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);
const DEFAULT_DURATION = 5000;

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastProps[]>([]);

  const add = React.useCallback((toast: Omit<ToastProps, "id">) => {
    const id = Math.random().toString(36).slice(2, 9);
    setToasts((prev) => [...prev, { id, ...toast, duration: toast.duration ?? DEFAULT_DURATION }]);
  }, []);

  const remove = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, add, addToast: add, remove }}>
      {children}
      <div className="fixed top-5 right-5 z-[100] flex flex-col gap-2 pointer-events-none">
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onRemove={remove} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

function ToastItem({ toast, onRemove }: { toast: ToastProps; onRemove: (id: string) => void }) {
  const [timer, setTimer] = React.useState<ReturnType<typeof setTimeout> | null>(null);
  const variant = toast.variant ?? "default";

  React.useEffect(() => {
    const t = setTimeout(() => onRemove(toast.id), toast.duration ?? DEFAULT_DURATION);
    setTimer(t);
    return () => clearTimeout(t);
  }, [toast.id, toast.duration, onRemove]);

  const { icon: Icon, bg, text } = variantConfig[variant];

  return (
    <div
      className={cn(
        "flex items-start gap-3 p-4 rounded-xl border border-input shadow-lg min-w-[300px]",
        bg,
      )}
      role="alert"
      pointer-events="auto"
    >
      <div className="flex shrink-0 items-center justify-center h-5 w-5 rounded-full bg-brand/10 text-brand">
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex flex-col gap-1">
        <h3 className={cn("text-sm font-semibold", text)}>{toast.title}</h3>
        {toast.description && (
          <p className={cn("text-xs text-muted-foreground line-clamp-2", text)}>
            {toast.description}
          </p>
        )}
      </div>
      <button
        onClick={() => {
          if (timer) clearTimeout(timer);
          onRemove(toast.id);
        }}
        className="absolute top-2 right-2 opacity-50 hover:opacity-100 transition-opacity"
        aria-label="Dismiss"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
