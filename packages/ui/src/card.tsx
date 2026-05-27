import type { HTMLAttributes, ReactNode } from "react";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  actions?: ReactNode;
  eyebrow?: string;
  title?: string;
}

export function Card({ actions, children, className = "", eyebrow, title, ...props }: CardProps) {
  return (
    <section
      className={`rounded-lg border border-stone-200 bg-white p-4 shadow-sm ${className}`.trim()}
      {...props}
    >
      {eyebrow || title || actions ? (
        <header className="mb-4 flex items-start justify-between gap-4">
          <div>
            {eyebrow ? (
              <p className="mb-1 text-xs font-bold uppercase text-stone-500">{eyebrow}</p>
            ) : null}
            {title ? (
              <h2 className="text-lg font-bold leading-tight text-stone-950">{title}</h2>
            ) : null}
          </div>
          {actions ? <div className="flex flex-wrap justify-end gap-2">{actions}</div> : null}
        </header>
      ) : null}
      {children}
    </section>
  );
}
