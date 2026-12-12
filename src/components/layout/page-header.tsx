import { cn } from "@/lib/utils";

interface PageHeaderProps {
  label: string;
  title: string;
  description?: string;
  className?: string;
}

export function PageHeader({
  label,
  title,
  description,
  className,
}: PageHeaderProps) {
  return (
    <div className={cn("section-container", className)}>
      <div className="pb-16 pt-32 lg:pt-40">
        <span className="text-sm font-semibold uppercase tracking-wider text-emerald">
          {label}
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-secondary">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
