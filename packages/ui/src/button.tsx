import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode;
  tone?: "primary" | "secondary" | "danger";
}

export function Button({
  children,
  className = "",
  icon,
  tone = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  const toneClass = {
    primary: "border-transparent bg-emerald-800 text-white hover:bg-emerald-900",
    secondary: "border-stone-300 bg-stone-100 text-stone-900 hover:bg-stone-200",
    danger: "border-red-200 bg-red-50 text-red-800 hover:bg-red-100",
  }[tone];

  return (
    <button
      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border px-3.5 font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${toneClass} ${className}`.trim()}
      type={type}
      {...props}
    >
      {icon ? <span className="inline-flex">{icon}</span> : null}
      <span>{children}</span>
    </button>
  );
}
