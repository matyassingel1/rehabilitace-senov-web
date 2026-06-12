import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href: string;
  variant?: "med" | "aqua" | "outline" | "outlineLight";
  size?: "md" | "lg";
  icon?: boolean;
  className?: string;
}

const variants = {
  med: "bg-med text-white hover:bg-med-2",
  aqua: "bg-aqua text-white hover:bg-[#279387]",
  outline: "border-2 border-med text-med hover:bg-med hover:text-white",
  outlineLight: "border-2 border-white/35 text-white hover:bg-white hover:text-med",
};

const sizes = {
  md: "px-6 py-3",
  lg: "px-8 py-4",
};

export function Button({
  children,
  href,
  variant = "med",
  size = "md",
  icon = true,
  className,
}: ButtonProps) {
  const external = /^(https?:|tel:|mailto:)/.test(href);
  const cls = cn(
    "group inline-flex items-center gap-2.5 rounded-xl font-body text-sm font-bold transition-colors duration-300",
    variants[variant],
    sizes[size],
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  );

  return external ? (
    <a
      href={href}
      className={cls}
      {...(href.startsWith("http")
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
