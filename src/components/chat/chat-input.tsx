"use client";

import * as React from "react";
import { SendHorizonalIcon, SquareIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export function ChatInput({
  value,
  onChange,
  onSend,
  disabled = false,
  busy = false,
  onStop,
  placeholder = "Ask about registration, exams, fees, campus services…",
}: {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  disabled?: boolean;
  busy?: boolean;
  onStop?: () => void;
  placeholder?: string;
}) {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (!busy && value.trim()) onSend();
    }
  };

  return (
    <div className="rounded-xl border bg-card p-2 shadow-[0_1px_2px_rgba(15,23,42,0.05)] transition-colors focus-within:border-brand/50">
      <Textarea
        rows={1}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        aria-label="Message the AI assistant"
        className={cn(
          "max-h-40 min-h-10 resize-none border-0 bg-transparent px-2 py-2 shadow-none focus-visible:ring-0 dark:bg-transparent",
        )}
      />
      <div className="flex items-center justify-between gap-3 px-1 pt-1">
        <p className="text-[0.65rem] text-muted-foreground">
          Enter to send · Shift + Enter for a new line
        </p>
        {busy ? (
          <Button
            variant="outline"
            size="sm"
            onClick={onStop}
            aria-label="Stop generating"
          >
            <SquareIcon /> Stop
          </Button>
        ) : (
          <Button
            size="sm"
            onClick={onSend}
            disabled={disabled || !value.trim()}
            aria-label="Send message"
          >
            Send <SendHorizonalIcon />
          </Button>
        )}
      </div>
    </div>
  );
}
