import { cn } from "@/lib/utils";

interface StatusIndicatorProps {
  status: "active" | "learning" | "planned";
  className?: string;
  showLabel?: boolean;
}

const statusConfig = {
  active: {
    dotClass: "bg-emerald",
    label: "Active",
  },
  learning: {
    dotClass: "border-2 border-amber-400 bg-transparent",
    label: "Learning",
  },
  planned: {
    dotClass: "border-2 border-text-muted bg-transparent",
    label: "Planned",
  },
};

export function StatusIndicator({
  status,
  className,
  showLabel = false,
}: StatusIndicatorProps) {
  const config = statusConfig[status];

  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        className={cn("h-2.5 w-2.5 rounded-full shrink-0", config.dotClass)}
        aria-label={config.label}
      />
      {showLabel && (
        <span className="text-xs font-medium text-text-muted">
          {config.label}
        </span>
      )}
    </span>
  );
}
