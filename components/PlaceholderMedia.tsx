type PlaceholderMediaProps = {
  label: string;
  title?: string;
  className?: string;
};

export function PlaceholderMedia({
  label,
  title,
  className = "",
}: PlaceholderMediaProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-line bg-[#eceae3] ${className}`}
      role="img"
      aria-label={label}
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(61,107,82,0.08),transparent_55%)]" />
      <div className="relative flex h-full min-h-40 flex-col items-center justify-center gap-2 px-4 text-center">
        {title ? (
          <p className="font-serif text-lg text-ink">{title}</p>
        ) : null}
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
          {label}
        </p>
      </div>
    </div>
  );
}
