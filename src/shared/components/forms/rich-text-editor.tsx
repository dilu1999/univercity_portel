"use client";

import * as React from "react";
import {
  Bold,
  Eye,
  Heading2,
  Italic,
  Link2,
  List,
  ListOrdered,
  Pencil,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface RichTextEditorProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function RichTextEditor({
  id,
  value,
  onChange,
  placeholder = "Write job description...",
  className,
}: RichTextEditorProps) {
  const textareaRef = React.useRef<HTMLTextAreaElement | null>(null);
  const [preview, setPreview] = React.useState(false);

  const applyWrap = (prefix: string, suffix = prefix, fallback = "text") => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = value.slice(start, end) || fallback;
    const next = `${value.slice(0, start)}${prefix}${selected}${suffix}${value.slice(end)}`;
    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(
        start + prefix.length,
        start + prefix.length + selected.length,
      );
    });
  };

  const applyLinePrefix = (prefix: string, fallback = "List item") => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = value.slice(start, end) || fallback;
    const formatted = selected
      .split("\n")
      .map((line) => (line.trim() ? `${prefix}${line}` : line))
      .join("\n");
    const next = `${value.slice(0, start)}${formatted}${value.slice(end)}`;
    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start, start + formatted.length);
    });
  };

  const renderPreview = () => {
    if (!value.trim()) {
      return (
        <p className="text-xs italic text-muted-foreground">
          Nothing to preview yet.
        </p>
      );
    }

    const lines = value.split("\n");
    return (
      <div className="space-y-1.5 text-[13px] leading-relaxed text-foreground">
        {lines.map((line, index) => {
          if (line.startsWith("## ")) {
            return (
              <h4 key={index} className="pt-1 text-sm font-semibold text-foreground">
                {line.slice(3)}
              </h4>
            );
          }
          if (line.startsWith("- ")) {
            return (
              <div key={index} className="flex gap-2 pl-2">
                <span className="text-muted-foreground">•</span>
                <span>{renderInline(line.slice(2))}</span>
              </div>
            );
          }
          const orderedMatch = line.match(/^(\d+)\.\s+(.*)$/);
          if (orderedMatch) {
            return (
              <div key={index} className="flex gap-2 pl-2">
                <span className="text-muted-foreground">{orderedMatch[1]}.</span>
                <span>{renderInline(orderedMatch[2])}</span>
              </div>
            );
          }
          if (!line.trim()) {
            return <div key={index} className="h-2" />;
          }
          return <p key={index}>{renderInline(line)}</p>;
        })}
      </div>
    );
  };

  return (
    <div
      className={cn(
        "overflow-hidden rounded-md border border-input bg-card transition-colors focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/20",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/40 px-2 py-1.5">
        <div className="flex flex-wrap items-center gap-0.5">
          <ToolbarButton
            label="Heading"
            disabled={preview}
            onClick={() => applyLinePrefix("## ", "Section heading")}
          >
            <Heading2 className="h-3.5 w-3.5" />
          </ToolbarButton>
          <ToolbarButton
            label="Bold"
            disabled={preview}
            onClick={() => applyWrap("**", "**", "bold text")}
          >
            <Bold className="h-3.5 w-3.5" />
          </ToolbarButton>
          <ToolbarButton
            label="Italic"
            disabled={preview}
            onClick={() => applyWrap("*", "*", "italic text")}
          >
            <Italic className="h-3.5 w-3.5" />
          </ToolbarButton>
          <span className="mx-1 h-4 w-px bg-border" />
          <ToolbarButton
            label="Bullet list"
            disabled={preview}
            onClick={() => applyLinePrefix("- ", "Responsibility")}
          >
            <List className="h-3.5 w-3.5" />
          </ToolbarButton>
          <ToolbarButton
            label="Numbered list"
            disabled={preview}
            onClick={() => applyLinePrefix("1. ", "Step or requirement")}
          >
            <ListOrdered className="h-3.5 w-3.5" />
          </ToolbarButton>
          <ToolbarButton
            label="Insert link"
            disabled={preview}
            onClick={() => applyWrap("[", "](https://)", "link text")}
          >
            <Link2 className="h-3.5 w-3.5" />
          </ToolbarButton>
        </div>

        <div className="inline-flex items-center rounded border border-border bg-card p-0.5 text-[11px]">
          <button
            type="button"
            onClick={() => setPreview(false)}
            className={cn(
              "inline-flex items-center gap-1 rounded px-2 py-0.5 font-medium transition-colors",
              !preview
                ? "bg-muted text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Pencil className="h-3 w-3" />
            Write
          </button>
          <button
            type="button"
            onClick={() => setPreview(true)}
            className={cn(
              "inline-flex items-center gap-1 rounded px-2 py-0.5 font-medium transition-colors",
              preview
                ? "bg-muted text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Eye className="h-3 w-3" />
            Preview
          </button>
        </div>
      </div>

      {preview ? (
        <div className="min-h-[140px] max-h-[260px] overflow-y-auto px-3 py-2.5">
          {renderPreview()}
        </div>
      ) : (
        <textarea
          ref={textareaRef}
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={6}
          className="min-h-[140px] w-full resize-y bg-transparent px-3 py-2.5 text-[13px] leading-relaxed text-foreground outline-none placeholder:text-muted-foreground"
        />
      )}

      <div className="flex items-center justify-between border-t border-border bg-muted/20 px-3 py-1 text-[11px] text-muted-foreground">
        <span>Supports headings, bold, italic, lists, and links</span>
        <span>{value.length} chars</span>
      </div>
    </div>
  );
}

function ToolbarButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="inline-flex h-7 w-7 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
    >
      {children}
    </button>
  );
}

function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\(https?:\/\/[^)]+\))/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={i}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          {linkMatch[1]}
        </a>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}
