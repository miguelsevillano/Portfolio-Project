import { cn } from "@/lib/utils";

interface TerminalCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function TerminalCard({
  title,
  children,
  className,
}: TerminalCardProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border-subtle bg-surface/90 backdrop-blur-xl",
        className
      )}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-border-subtle px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span
            className="terminal-dot"
            style={{ backgroundColor: "var(--terminal-red)" }}
            aria-hidden="true"
          />
          <span
            className="terminal-dot"
            style={{ backgroundColor: "var(--terminal-yellow)" }}
            aria-hidden="true"
          />
          <span
            className="terminal-dot"
            style={{ backgroundColor: "var(--terminal-green)" }}
            aria-hidden="true"
          />
        </div>
        <span className="ml-2 flex-1 text-center text-xs font-medium text-text-muted font-mono">
          {title}
        </span>
      </div>
      {/* Content */}
      <div className="p-5 font-mono text-sm leading-relaxed">{children}</div>
    </div>
  );
}
