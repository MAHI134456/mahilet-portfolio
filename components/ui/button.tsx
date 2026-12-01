import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonBaseProps = {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = ButtonBaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = ButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variants = {
  primary:
    "bg-[#B8955A] text-[#1a1208] border border-[#B8955A] hover:bg-transparent hover:text-[#B8955A] dark:hover:text-[#B8955A]",
  secondary:
    "bg-[#8B6B3A] text-[#F5F0E8] border border-[#8B6B3A] hover:bg-transparent hover:text-[#8B6B3A]",
  outline:
    "border border-[#1a1208]/25 bg-transparent text-[#1a1208] hover:border-[#B8955A] hover:text-[#B8955A] dark:border-[#F5F0E8]/25 dark:text-[#F5F0E8] dark:hover:border-[#B8955A] dark:hover:text-[#B8955A]",
  ghost:
    "bg-transparent text-[#1a1208]/70 hover:text-[#B8955A] dark:text-[#F5F0E8]/60 dark:hover:text-[#B8955A]",
};

const sizes = {
  sm: "h-9 px-4 text-xs",
  md: "h-11 px-6 text-xs",
  lg: "h-12 px-8 text-xs",
};

export function Button({ variant = "primary", size = "md", className, children, ...props }: ButtonProps) {
  const classes = cn(
    "focus-ring inline-flex items-center justify-center gap-2 font-mono font-semibold uppercase tracking-widest transition-all duration-200 active:scale-95",
    variants[variant],
    sizes[size],
    className
  );

  if ("href" in props && props.href) {
    const { href, ...rest } = props;
    const isExternal = href.startsWith("http");
    if (isExternal) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
