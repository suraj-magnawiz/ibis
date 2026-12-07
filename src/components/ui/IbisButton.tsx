import Link from "next/link";
import type { ReactNode } from "react";

interface IbisButtonProps {
  href?: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "header";
  size?: "md" | "lg";
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  external?: boolean;
  target?: string;
  rel?: string;
}

export function IbisButton({
  href,
  children,
  variant = "solid",
  size = "lg",
  className = "",
  type = "button",
  onClick,
  external,
}: IbisButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-bold uppercase tracking-wide rounded-[3px] border-2 transition-all duration-300 cursor-pointer text-center no-underline";

  const variantClasses =
    variant === "outline"
      ? "bg-transparent text-[var(--yellow)] border-[var(--yellow)] hover:bg-[var(--yellow)] hover:text-black"
      : "bg-[var(--yellow)] text-black border-[var(--yellow)] hover:bg-black hover:text-[var(--yellow)]";

  const sizeClasses =
    variant === "header"
      ? "text-[12px] md:text-[14px] xl:text-[18px] px-3 py-2.5 leading-[1.3] w-full whitespace-nowrap"
      : size === "md"
        ? "text-sm sm:text-base px-6 py-3 leading-[1.4]"
        : "text-lg sm:text-2xl px-7 py-2.5 leading-[1.6]";

  const classes = `${base} ${variantClasses} ${sizeClasses} ${className}`.trim();

  if (href) {
    if (external || href.startsWith("tel:") || href.startsWith("mailto:") || href.endsWith(".pdf")) {
      return (
        <a
          href={href}
          className={classes}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
