import { Reveal, TextReveal } from "@/components/Reveal";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  invert?: boolean;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  invert = false,
}: SectionHeadingProps) {
  return (
    <header>
      <div
        className={`flex items-center justify-between border-t pt-4 ${
          invert ? "border-paper/25" : "border-black/80"
        }`}
      >
        <p className="label flex items-center gap-3">
          <span className="inline-block h-2 w-2 bg-lime ring-1 ring-black/40" aria-hidden="true" />
          {eyebrow}
        </p>
        <p className={`label ${invert ? "text-paper/60" : "text-muted"}`} aria-hidden="true">
          ({index})
        </p>
      </div>
      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
        <TextReveal
          text={title}
          className="display text-[clamp(2.8rem,9vw,8.5rem)] lg:col-span-8"
        />
        {description ? (
          <Reveal delay={0.15} className="lg:col-span-4">
            <p
              className={`max-w-md text-base leading-7 ${
                invert ? "text-paper/70" : "text-muted"
              }`}
            >
              {description}
            </p>
          </Reveal>
        ) : null}
      </div>
    </header>
  );
}
