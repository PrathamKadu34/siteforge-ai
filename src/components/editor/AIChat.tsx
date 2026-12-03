"use client";

import * as React from "react";
import { Send, MessageSquare, Bot, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

interface AIChatProps {
  definition: any;
  onDefinitionChange: (definition: any) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  className?: string;
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export const AIChat = React.forwardRef<HTMLDivElement, AIChatProps>(
  ({ definition, onDefinitionChange, onGenerate, isGenerating, className, ...props }, ref) => {
    const [messages, setMessages] = React.useState<Message[]>([
      { id: "1", role: "assistant", content: "Hi! I'm your SiteForge AI editor. Ask me to change colors, add sections, edit text, or restructure your site." },
    ]);
    const [input, setInput] = React.useState("");
    const [sending, setSending] = React.useState(false);

    const sendMessage = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!input.trim() || sending) return;
      const userMsg: Message = { id: Math.random().toString(36).slice(2, 9), role: "user", content: input };
      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setSending(true);

      try {
        const res = await fetch("/api/edit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ definition, instruction: input }),
        });
        if (!res.ok) throw new Error("Edit failed");
        const data = await res.json();
        if (data.definition) {
          onDefinitionChange(data.definition);
          setMessages((prev) => [
            ...prev,
            { id: Math.random().toString(36).slice(2, 9), role: "assistant", content: data.message || "Done. I've updated your website." },
          ]);
        } else {
          setMessages((prev) => [
            ...prev,
            { id: Math.random().toString(36).slice(2, 9), role: "assistant", content: data.error || "I couldn't make that change. Try again." },
          ]);
        }
      } catch (err) {
        setMessages((prev) => [
          ...prev,
          { id: Math.random().toString(36).slice(2, 9), role: "assistant", content: "Edit request failed. Please try again." },
        ]);
      } finally {
        setSending(false);
      }
    };

    const quickActions = [
      "Make the hero more modern",
      "Change background to dark blue",
      "Add a pricing section",
      "Change heading to Welcome",
      "Make it mobile friendly",
    ];

    return (
      <div
        ref={ref}
        className={cn("flex flex-col h-full bg-surface border border-input rounded-xl", className)}
        {...props}
      >
        <div className="p-4 border-b border-input">
          <div className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-brand" />
            <h3 className="font-semibold">AI Editor</h3>
            {isGenerating && <span className="ml-2 text-xs text-muted-foreground">Generating...</span>}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Describe changes in plain English.
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((m) => (
            <div key={m.id} className={cn("flex gap-3", m.role === "user" ? "flex-row-reverse" : "")}>
              <div className={cn(
                "rounded-2xl p-3 max-w-[80%] text-sm leading-relaxed",
                m.role === "user"
                  ? "bg-brand text-brand-foreground self-end"
                  : "bg-surface border border-input self-start text-foreground",
              )}>
                {m.content}
              </div>
              {m.role === "assistant" && (
                <div className="shrink-0">
                  <Bot className="h-4 w-4 text-muted-foreground" />
                </div>
              )}
            </div>
          ))}
          {sending && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-brand/10 flex items-center justify-center text-brand">
                <Loader2 className="h-4 w-4 animate-spin" />
              </div>
              <div className="bg-surface border border-input p-3 rounded-2xl text-sm text-muted-foreground">Thinking...</div>
            </div>
          )}
        </div>

        <div className="p-3 border-t border-input">
          <form onSubmit={sendMessage} className="flex gap-2">
            <Input
              placeholder="e.g. Change the hero heading to 'Welcome to our gym'"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={sending}
              className="flex-1"
            />
            <Button
              type="submit"
              variant="default"
              isLoading={sending}
              disabled={sending || !input.trim()}
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
          <div className="flex gap-2 mt-2">
            {quickActions.map((q) => (
              <button
                key={q}
                onClick={() => {
                  setInput(q);
                  sendMessage(new Event("submit") as unknown as React.FormEvent);
                }}
                className="text-xs text-muted-foreground hover:text-brand py-1 px-2 rounded-md border border-current/20 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  },
);
AIChat.displayName = "AIChat";
