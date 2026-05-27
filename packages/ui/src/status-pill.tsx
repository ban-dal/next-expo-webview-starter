export interface StatusPillProps {
  children: string;
  tone?: "neutral" | "good" | "warning" | "bad";
}

export function StatusPill({ children, tone = "neutral" }: StatusPillProps) {
  const toneClass = {
    neutral: "bg-stone-100 text-stone-600",
    good: "bg-emerald-100 text-emerald-800",
    warning: "bg-amber-100 text-amber-800",
    bad: "bg-red-100 text-red-800",
  }[tone];

  return (
    <span
      className={`inline-flex min-h-6 items-center rounded-full px-2.5 text-xs font-bold ${toneClass}`}
    >
      {children}
    </span>
  );
}
