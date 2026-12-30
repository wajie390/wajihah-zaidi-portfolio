import type { ReactNode } from "react";

export function Monogram({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" fill="#111111" />
      <path
        d="M9 18 L15 46 L21 28 L27 46 L33 18"
        fill="none"
        stroke="#F5F4F0"
        strokeWidth="5"
      />
      <path d="M38 20 H55 L38 44 H55" fill="none" stroke="#9E1B23" strokeWidth="5" />
    </svg>
  );
}

export function ArrowUpRight({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 18 18 6M8 6h10v10" />
    </svg>
  );
}

export function ArrowDown({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  );
}

export function Tags({ items, className = "" }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="tag">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function NumberedList({
  items,
  className = "",
}: {
  items: readonly string[];
  className?: string;
}) {
  return (
    <ol className={`border-t border-current/15 ${className}`}>
      {items.map((item, index) => (
        <li
          key={item}
          className="grid grid-cols-[2.5rem_1fr] gap-2 border-b border-current/15 py-3.5 text-[0.95rem] leading-6"
        >
          <span className="label pt-1 opacity-60">{pad(index + 1)}</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`label ${className}`}>{children}</p>;
}

export function pad(value: number) {
  return String(value).padStart(2, "0");
}
