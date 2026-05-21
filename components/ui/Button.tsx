import { cn } from "@/lib/utils";

interface ButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "secondary";
  href: string;
}

export function Button({ variant = "primary", href, className, children, ...props }: ButtonProps) {
  const isExternal = href.startsWith("http") || href.startsWith("https");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={cn(
        "inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
        variant === "primary" &&
          "bg-gold text-zinc-950 hover:bg-gold-hover",
        variant === "secondary" &&
          "border border-gold text-gold hover:bg-gold hover:text-zinc-950",
        className
      )}
      {...props}
    >
      {children}
    </a>
  );
}
