type ProjectVisualProps = {
  slug: string;
  title: string;
  className?: string;
  caption?: string;
};

function Caption({
  caption,
  light = false,
}: {
  caption?: string;
  light?: boolean;
}) {
  if (!caption) return null;
  return (
    <p
      className={`absolute bottom-4 left-4 text-[10px] font-medium uppercase tracking-[0.18em] ${
        light ? "text-[#202020]/55" : "text-white/70"
      }`}
    >
      {caption}
    </p>
  );
}

function HorizSafeVisual() {
  return (
    <div className="absolute inset-0 bg-[#161616] text-white">
      <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:48px_48px]" />
      <div className="absolute left-[8%] top-[14%] h-[46%] w-[54%] border border-white/25">
        <div className="absolute left-3 top-3 h-2 w-2 rounded-full bg-white/80" />
        <div className="absolute inset-x-8 top-1/2 h-px bg-white/30" />
        <div className="absolute left-1/2 top-8 bottom-8 w-px bg-white/20" />
        <div className="absolute right-6 top-8 h-16 w-16 border border-white/50" />
      </div>
      <div className="absolute bottom-[16%] right-[8%] grid w-[34%] gap-2">
        {["CAM 01", "CAM 02", "CAM 03"].map((label) => (
          <div
            key={label}
            className="flex items-center justify-between border border-white/15 bg-white/5 px-3 py-2 text-[10px] tracking-[0.16em]"
          >
            <span>{label}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
          </div>
        ))}
      </div>
    </div>
  );
}

function NutriScanVisual() {
  return (
    <div className="absolute inset-0 bg-[#eceae4]">
      <div className="absolute left-1/2 top-1/2 h-[78%] w-[38%] -translate-x-1/2 -translate-y-1/2 rounded-[2rem] border border-[#202020]/15 bg-[#f7f6f2] shadow-[0_20px_50px_rgba(17,17,17,0.08)]">
        <div className="mx-auto mt-4 h-1.5 w-16 rounded-full bg-[#202020]/15" />
        <div className="mx-4 mt-6 aspect-square rounded-2xl border border-dashed border-[#202020]/25 bg-[#e7e4dc]">
          <div className="relative h-full">
            <span className="absolute left-3 top-3 h-5 w-5 border-l border-t border-[#202020]" />
            <span className="absolute right-3 top-3 h-5 w-5 border-r border-t border-[#202020]" />
            <span className="absolute bottom-3 left-3 h-5 w-5 border-b border-l border-[#202020]" />
            <span className="absolute bottom-3 right-3 h-5 w-5 border-b border-r border-[#202020]" />
            <span className="absolute left-[28%] top-[34%] h-10 w-10 rounded-full border border-[#202020]/40" />
            <span className="absolute right-[24%] top-[48%] h-8 w-12 rounded-full border border-[#202020]/30" />
          </div>
        </div>
        <div className="mx-4 mt-4 space-y-2">
          <div className="h-2 w-3/4 rounded-full bg-[#202020]/10" />
          <div className="h-2 w-1/2 rounded-full bg-[#202020]/10" />
        </div>
      </div>
    </div>
  );
}

function DobotVisual() {
  return (
    <div className="absolute inset-0 bg-[#1b1b1b]">
      <svg viewBox="0 0 800 500" className="h-full w-full" aria-hidden="true">
        <rect x="70" y="360" width="660" height="18" fill="#2a2a2a" />
        <rect x="120" y="300" width="70" height="60" fill="none" stroke="#d8d8d8" />
        <rect x="250" y="300" width="70" height="60" fill="none" stroke="#d8d8d8" />
        <rect x="380" y="300" width="70" height="60" fill="none" stroke="#d8d8d8" />
        <circle cx="560" cy="318" r="18" fill="none" stroke="#f5f4f0" />
        <path
          d="M560 300 V210 L470 150 L390 190"
          fill="none"
          stroke="#f5f4f0"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle cx="470" cy="150" r="10" fill="#f5f4f0" />
        <circle cx="390" cy="190" r="8" fill="#f5f4f0" />
        <rect x="368" y="188" width="18" height="28" fill="#f5f4f0" />
      </svg>
    </div>
  );
}

function CnnVisual() {
  const cells = Array.from({ length: 24 }, (_, index) => index);
  return (
    <div className="absolute inset-0 bg-[#f0eee8] p-8">
      <div className="grid h-full grid-cols-6 gap-2">
        {cells.map((cell) => (
          <div
            key={cell}
            className={`border border-[#202020]/10 ${
              cell % 5 === 0
                ? "bg-[#202020]"
                : cell % 3 === 0
                  ? "bg-[#cfcbc2]"
                  : "bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function OtherVisual({ title }: { title: string }) {
  return (
    <div className="absolute inset-0 bg-[#eceae4]">
      <div className="absolute inset-8 border border-[#202020]/10" />
      <p className="display absolute left-10 top-10 max-w-[70%] text-4xl text-[#202020] sm:text-5xl">
        {title}
      </p>
    </div>
  );
}

export function ProjectVisual({
  slug,
  title,
  className = "",
  caption = "Visual placeholder — screenshot not yet added",
}: ProjectVisualProps) {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      role="img"
      aria-label={`${title}. ${caption}`}
    >
      {slug === "horizsafe" ? <HorizSafeVisual /> : null}
      {slug === "nutriscan" ? <NutriScanVisual /> : null}
      {slug === "waste-sorting-dobot" ? <DobotVisual /> : null}
      {slug === "waste-classification-cnn" ? <CnnVisual /> : null}
      {![
        "horizsafe",
        "nutriscan",
        "waste-sorting-dobot",
        "waste-classification-cnn",
      ].includes(slug) ? (
        <OtherVisual title={title} />
      ) : null}
      <Caption
        light={
          slug === "nutriscan" ||
          slug === "waste-classification-cnn" ||
          ![
            "horizsafe",
            "nutriscan",
            "waste-sorting-dobot",
            "waste-classification-cnn",
          ].includes(slug)
        }
        caption={caption}
      />
    </div>
  );
}
