import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export function GlassCard({
  children,
  className,
  hover = true,
  glow = false,
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border-subtle bg-surface/80 backdrop-blur-xl transition-all duration-300",
        hover && "hover:border-border-hover hover:bg-surface-hover/80",
        glow && "card-glow",
        className
      )}
    >
      {children}
    </div>
  );
}
