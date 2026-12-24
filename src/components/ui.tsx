import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[84rem] px-5 sm:px-8 ${className}`}>{children}</div>;
}

type ButtonProps = { href: string; children: ReactNode; variant?: "solid" | "outline" };

export function Button({ href, children, variant = "solid" }: ButtonProps) {
  const styles =
    variant === "solid"
      ? "bg-accent text-white hover:bg-accent-strong"
      : "border border-ink/30 text-ink hover:border-ink";
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center rounded-full px-6 font-medium transition duration-200 active:scale-[0.98] ${styles}`}
    >
      {children}
    </Link>
  );
}

export function Tag({ children, onColor = false }: { children: ReactNode; onColor?: boolean }) {
  return (
    <span
      className={`inline-block rounded-full border px-3 py-1 text-sm ${
        onColor ? "border-white/40 text-white" : "border-line bg-surface text-ink"
      }`}
    >
      {children}
    </span>
  );
}

export function Swatch({ name, value }: { name: string; value: string }) {
  return (
    <div className="min-w-0">
      <div className="h-20 rounded-panel border border-ink/10" style={{ background: value }} />
      <p className="mt-2 text-sm font-medium break-words">{name}</p>
      <p className="text-sm text-muted">{value}</p>
    </div>
  );
}
