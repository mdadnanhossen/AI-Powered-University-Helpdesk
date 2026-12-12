"use client";

import * as React from "react";
import { CheckIcon, CopyIcon, SparklesIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import type { MessageDto } from "@/types/api";

function InlineText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={index} className="font-semibold text-foreground">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <React.Fragment key={index}>{part}</React.Fragment>
        ),
      )}
    </>
  );
}

function RichText({ content }: { content: string }) {
  const blocks = content.split(/\n{2,}/);

  return (
    <div className="space-y-3">
      {blocks.map((block, index) => {
        const trimmed = block.trim();
        if (trimmed.startsWith(">")) {
          return (
            <p
              key={index}
              className="rounded-lg border-l-2 border-brand bg-brand-soft/60 px-3 py-2 text-xs leading-relaxed text-muted-foreground"
            >
              <InlineText text={trimmed.replace(/^>\s?/, "")} />
            </p>
          );
        }

        const lines = trimmed.split("\n");
        const isList =
          lines.every((line) => /^[•-]\s/.test(line.trim())) ||
          lines.every((line) => /^\d+\.\s/.test(line.trim()));

        if (isList) {
          return (
            <ul key={index} className="ml-1 space-y-1.5">
              {lines.map((line, lineIndex) => (
                <li
                  key={lineIndex}
                  className="relative pl-4 text-sm leading-relaxed before:absolute before:top-2 before:left-0 before:size-1.5 before:rounded-full before:bg-brand/60"
                >
                  <InlineText text={line.replace(/^[•-]\s|^\d+\.\s/, "")} />
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={index} className="text-sm leading-relaxed whitespace-pre-line">
            <InlineText text={trimmed} />
          </p>
        );
      })}
    </div>
  );
}

export function ChatMessage({ message }: { message: MessageDto }) {
  const [copied, setCopied] = React.useState(false);

  const isUser = message.role === "user";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      toast.success("Message copied to clipboard");
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error("Could not access the clipboard");
    }
  };

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] space-y-1 sm:max-w-[75%]">
          <div className="rounded-2xl rounded-br-sm bg-primary px-4 py-3 text-sm leading-relaxed text-primary-foreground">
            {message.content}
          </div>
          <p className="text-right text-[0.65rem] text-muted-foreground">
            You · {new Date(message.createdAt).toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3">
      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand ring-1 ring-brand/20">
        <SparklesIcon className="size-4" />
      </span>

      <div className="min-w-0 flex-1 space-y-2.5">
        <div className="flex flex-wrap items-center gap-2 text-[0.68rem] text-muted-foreground">
          <span className="font-medium text-foreground">NUBT Assistant</span>
        </div>

        <div className="rounded-2xl rounded-tl-sm border bg-background px-4 py-3.5">
          <RichText content={message.content} />
        </div>

        <div className="flex flex-wrap items-center gap-1">
          <Button
            variant="ghost"
            size="xs"
            onClick={handleCopy}
            aria-label="Copy response"
          >
            {copied ? <CheckIcon /> : <CopyIcon />} {copied ? "Copied" : "Copy"}
          </Button>
        </div>
      </div>
    </div>
  );
}
