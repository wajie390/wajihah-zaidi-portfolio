type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  invert?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  invert = false,
}: SectionHeadingProps) {
  return (
    <div className="max-w-4xl">
      <p
        className={`text-[11px] font-medium uppercase tracking-[0.22em] ${
          invert ? "text-white/55" : "text-mid"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`display mt-4 text-4xl leading-[0.95] sm:text-6xl lg:text-7xl ${
          invert ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 max-w-2xl text-base leading-7 ${
            invert ? "text-white/70" : "text-muted"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
