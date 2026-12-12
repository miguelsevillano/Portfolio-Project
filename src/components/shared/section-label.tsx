import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <span
      className={cn(
        "text-sm font-semibold uppercase tracking-wider text-emerald",
        className
      )}
    >
      {children}
    </span>
  );
}
