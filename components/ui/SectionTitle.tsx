import { cn } from "@/lib/utils";

interface SectionTitleProps {
  tag?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionTitle({ tag, title, subtitle, centered = false, className }: SectionTitleProps) {
  return (
    <div className={cn("mb-12", centered && "text-center", className)}>
      {tag && (
        <p className="text-gold text-xs font-medium tracking-widest uppercase mb-3">
          {tag}
        </p>
      )}
      <h2 className="font-serif text-3xl md:text-4xl text-zinc-900 dark:text-zinc-50 mb-4">
        {title}
      </h2>
      <div className={cn("h-px w-16 bg-gold", centered && "mx-auto")} />
      {subtitle && (
        <p className="mt-4 text-zinc-600 dark:text-zinc-400 text-base leading-relaxed max-w-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
