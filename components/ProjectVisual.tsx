import Image from "next/image";
import type { CSSProperties } from "react";
import { otherProjects } from "@/data/projects";

type ProjectVisualProps = {
  slug: string;
  title: string;
  className?: string;
  caption?: string;
  src?: string;
  sizes?: string;
};

function HorizSafeVisual() {
  const cameras = ["CAM 01", "CAM 02", "CAM 03"];
  return (
    <div className="absolute inset-0 bg-black text-paper">
      <div className="grid-paper absolute inset-0" />
      <svg viewBox="0 0 800 800" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <rect x="70" y="90" width="430" height="320" fill="#161616" stroke="#F5F4F0" strokeOpacity="0.35" strokeWidth="2" />
        <circle cx="92" cy="112" r="5" fill="#9E1B23" />
        <path d="M285 110v280M90 250h390" stroke="#F5F4F0" strokeOpacity="0.18" />
        <rect x="390" y="118" width="78" height="78" fill="none" stroke="#9E1B23" strokeWidth="2.5" />
        <rect x="148" y="188" width="118" height="150" fill="none" stroke="#F5F4F0" strokeOpacity="0.7" strokeWidth="2" />
        <circle cx="207" cy="236" r="28" fill="none" stroke="#F5F4F0" strokeOpacity="0.7" strokeWidth="2" />
        <path d="M168 338c8-36 70-36 78 0" fill="none" stroke="#F5F4F0" strokeOpacity="0.7" strokeWidth="2" />
        <rect x="132" y="176" width="150" height="176" fill="none" stroke="#9E1B23" strokeWidth="2.5" />
        <g fontFamily="ui-monospace, monospace" fontSize="12" fill="#F5F4F0">
          <rect x="132" y="154" width="92" height="20" fill="#9E1B23" />
          <text x="140" y="168">PPE 0.91</text>
          <text x="86" y="430" fillOpacity="0.7">CCTV / LIVE</text>
          <text x="86" y="454" fillOpacity="0.45">YUNET · SFACE · YOLO</text>
        </g>
        <g fontFamily="ui-monospace, monospace" fontSize="13" fill="#F5F4F0">
          {cameras.map((label, i) => (
            <g key={label} transform={`translate(530 ${120 + i * 78})`}>
              <rect width="200" height="62" fill={i === 0 ? "#9E1B23" : "none"} stroke="#F5F4F0" strokeOpacity="0.3" />
              <text x="16" y="36">{label}</text>
              <circle cx="172" cy="31" r="5" fill={i === 0 ? "#F5F4F0" : "#9E1B23"} />
            </g>
          ))}
        </g>
        <g fontFamily="ui-monospace, monospace" fontSize="12" fill="#F5F4F0" fillOpacity="0.7">
          <text x="70" y="560">HSSE MONITORING</text>
          <text x="70" y="590">PROOF OF CONCEPT</text>
        </g>
        <rect x="70" y="620" width="660" height="8" fill="#222" />
        <rect x="70" y="620" width="280" height="8" fill="#9E1B23" />
      </svg>
    </div>
  );
}

function NutriScanVisual() {
  return (
    <div className="absolute inset-0 bg-charcoal text-paper">
      <div className="grid-paper absolute inset-0" />
      <svg viewBox="0 0 800 800" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx="400" cy="400" r="330" fill="none" stroke="#F5F4F0" strokeOpacity="0.12" />
        <circle cx="400" cy="400" r="260" fill="none" stroke="#F5F4F0" strokeOpacity="0.08" strokeDasharray="4 8" />
        <rect x="250" y="110" width="300" height="580" rx="42" fill="#111111" stroke="#F5F4F0" strokeOpacity="0.5" strokeWidth="2" />
        <rect x="364" y="128" width="72" height="14" rx="7" fill="#2c2c2c" />
        <rect x="272" y="168" width="256" height="300" rx="18" fill="#1c1c1c" />
        <circle cx="400" cy="318" r="104" fill="#E8E7E2" />
        <circle cx="400" cy="318" r="84" fill="#F5F4F0" stroke="#111" strokeOpacity="0.12" />
        <path d="M340 290c10-34 58-40 74-12 12 22-6 46-34 48-28 2-46-14-40-36z" fill="#929292" />
        <path d="M336 286c14-42 66-44 84-12 14 28-10 56-42 56-30 0-50-20-42-44z" fill="#9E1B23" fillOpacity="0.35" stroke="#9E1B23" strokeWidth="2.5" />
        <path d="M420 330c18-14 48-6 50 18 2 24-26 36-46 28-18-8-20-34-4-46z" fill="#55544f" />
        <path d="M416 326c22-18 58-6 60 22 2 28-32 42-56 32-22-10-24-40-4-54z" fill="none" stroke="#111" strokeWidth="2" strokeDasharray="6 4" />
        <ellipse cx="372" cy="364" rx="26" ry="18" fill="#b8b6ae" />
        <ellipse cx="372" cy="364" rx="31" ry="23" fill="none" stroke="#111" strokeWidth="2" />
        <g className="scanline" style={{ "--scan": "280px" } as CSSProperties}>
          <rect x="272" y="176" width="256" height="2" fill="#9E1B23" />
        </g>
        <g fontFamily="ui-monospace, monospace" fontSize="11" fill="#F5F4F0">
          <rect x="286" y="182" width="86" height="20" fill="#9E1B23" />
          <text x="294" y="196" fill="#F5F4F0">SEGMENT</text>
          <text x="276" y="504" fillOpacity="0.6">NUTRITION</text>
          {[0.72, 0.48, 0.6].map((w, i) => (
            <g key={i}>
              <rect x="276" y={522 + i * 34} width="248" height="10" fill="#2c2c2c" />
              <rect x="276" y={522 + i * 34} width={248 * w} height="10" fill={i === 0 ? "#9E1B23" : "#F5F4F0"} fillOpacity={i === 0 ? 1 : 0.7} />
            </g>
          ))}
          <rect x="276" y="632" width="248" height="32" rx="16" fill="#F5F4F0" />
          <text x="400" y="652" textAnchor="middle" fill="#111">LOG MEAL</text>
        </g>
        <g fontFamily="ui-monospace, monospace" fontSize="12" fill="#F5F4F0" fillOpacity="0.7">
          <path d="M120 250h110l30 30" fill="none" stroke="#F5F4F0" strokeOpacity="0.4" />
          <text x="80" y="240">YOLO11-SEG</text>
          <path d="M680 540h-110l-30-20" fill="none" stroke="#F5F4F0" strokeOpacity="0.4" />
          <text x="590" y="562">SWIFTUI</text>
          <path d="M110 600h120l30-20" fill="none" stroke="#F5F4F0" strokeOpacity="0.4" />
          <text x="80" y="622">SWIFTDATA</text>
        </g>
      </svg>
    </div>
  );
}

function DobotVisual() {
  const bins = [
    { x: 150, label: "PLASTIC" },
    { x: 330, label: "ALUMINIUM" },
    { x: 510, label: "PAPER" },
  ];
  return (
    <div className="absolute inset-0 bg-paper text-black">
      <div className="grid-paper absolute inset-0" />
      <svg viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <g fontFamily="ui-monospace, monospace" fontSize="14" fill="#111">
          <rect x="90" y="520" width="1020" height="14" fill="#111" />
          {bins.map((bin, i) => (
            <g key={bin.label}>
              <path d={`M${bin.x} 420h130l-12 100h-106z`} fill={i === 1 ? "#9E1B23" : "#E8E7E2"} stroke="#111" strokeWidth="2" />
              <text x={bin.x + 65} y="568" textAnchor="middle">{bin.label}</text>
            </g>
          ))}
          <rect x="760" y="440" width="150" height="80" fill="#222" />
          <rect x="790" y="420" width="90" height="20" fill="#111" />
          <g className="arm" style={{ transformOrigin: "835px 420px" }}>
            <path d="M835 420 L760 230 L560 190" fill="none" stroke="#111" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M835 420 L760 230 L560 190" fill="none" stroke="#55544f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="835" cy="420" r="20" fill="#F5F4F0" stroke="#111" strokeWidth="4" />
            <circle cx="760" cy="230" r="18" fill="#9E1B23" stroke="#111" strokeWidth="4" />
            <circle cx="560" cy="190" r="14" fill="#F5F4F0" stroke="#111" strokeWidth="4" />
            <path d="M560 190v70M540 260h40M544 260v28M576 260v28" stroke="#111" strokeWidth="6" fill="none" />
            <rect x="548" y="276" width="24" height="30" fill="#9E1B23" stroke="#111" strokeWidth="2" />
          </g>
          <g>
            <rect x="960" y="450" width="60" height="70" fill="#929292" />
            <rect x="948" y="438" width="84" height="82" fill="none" stroke="#111" strokeWidth="2" strokeDasharray="6 4" />
            <rect x="948" y="414" width="84" height="22" fill="#111" />
            <text x="990" y="430" textAnchor="middle" fill="#F5F4F0" fontSize="12">DETECT</text>
          </g>
          <path d="M990 120v60M960 180h60" stroke="#111" strokeWidth="3" />
          <rect x="966" y="180" width="48" height="30" fill="#111" />
          <path d="M990 210 L940 410 M990 210 L1040 410" stroke="#111" strokeOpacity="0.35" strokeDasharray="4 6" />
          <text x="1030" y="200">YOLOv8</text>
          <path d="M200 160 C 320 80, 440 90, 520 150" fill="none" stroke="#111" strokeOpacity="0.4" strokeDasharray="2 8" strokeWidth="3" />
          <text x="150" y="190">SORT PATH</text>
        </g>
      </svg>
    </div>
  );
}

function CnnVisual() {
  const cells = Array.from({ length: 64 }, (_, i) => i);
  return (
    <div className="absolute inset-0 bg-black text-paper">
      <svg viewBox="0 0 800 800" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <g transform="translate(90 120)">
          {cells.map((cell) => {
            const x = (cell % 8) * 40;
            const y = Math.floor(cell / 8) * 40;
            const v = (Math.sin(cell * 12.9898) * 43758.5453) % 1;
            const o = 0.08 + Math.abs(v) * 0.5;
            return <rect key={cell} x={x} y={y} width="36" height="36" fill="#F5F4F0" fillOpacity={o.toFixed(2)} />;
          })}
          <rect className="kernel" x="-4" y="-4" width="124" height="124" fill="#9E1B23" fillOpacity="0.18" stroke="#9E1B23" strokeWidth="3" />
        </g>
        <g fontFamily="ui-monospace, monospace" fontSize="13" fill="#F5F4F0">
          <text x="90" y="100" fillOpacity="0.7">INPUT IMAGE</text>
          {[0, 1, 2, 3].map((layer) => {
            const s = 150 - layer * 28;
            const x = 470 + layer * 62;
            return (
              <g key={layer}>
                <rect x={x} y={280 - s / 2} width="34" height={s} fill={layer === 3 ? "#9E1B23" : "#222"} stroke="#F5F4F0" strokeOpacity="0.5" />
                <path d={`M${x - 26} 280h26`} stroke="#F5F4F0" strokeOpacity="0.4" />
              </g>
            );
          })}
          <text x="470" y="400" fillOpacity="0.7">CONVOLUTION LAYERS</text>
          <path d="M250 460v70h420" fill="none" stroke="#F5F4F0" strokeOpacity="0.3" strokeDasharray="4 6" />
          {["CLASS A", "CLASS B", "CLASS C", "CLASS D"].map((name, i) => (
            <g key={name} transform={`translate(${90 + i * 160} 580)`}>
              <rect width="140" height="90" fill={i === 1 ? "#9E1B23" : "none"} stroke="#F5F4F0" strokeOpacity="0.4" />
              <text x="14" y="30" fill="#F5F4F0">{name}</text>
              <rect x="14" y="62" width={[40, 108, 62, 28][i]} height="8" fill={i === 1 ? "#F5F4F0" : "#929292"} />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

function hash(value: string) {
  let h = 0;
  for (let i = 0; i < value.length; i++) h = (h * 31 + value.charCodeAt(i)) >>> 0;
  return h;
}

function OtherVisual({ slug, title }: { slug: string; title: string }) {
  const seed = hash(slug);
  const order = otherProjects.findIndex((project) => project.slug === slug);
  const variant = (order >= 0 ? order : seed) % 3;
  const tones = [
    "bg-charcoal text-paper",
    "bg-white text-black",
    "bg-paper text-black",
  ];
  const shapes = Array.from({ length: 7 }, (_, i) => ((seed >> (i * 3)) & 7) / 7);

  return (
    <div className={`absolute inset-0 ${tones[variant]}`}>
      <div className="grid-paper absolute inset-0" />
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {variant === 0
          ? shapes.map((s, i) => (
              <circle key={i} cx={200} cy={150} r={20 + i * 18 + s * 6} fill="none" stroke={i === 3 ? "#9E1B23" : "currentColor"} strokeOpacity={i === 3 ? 1 : 0.25} />
            ))
          : null}
        {variant === 1
          ? shapes.map((s, i) => (
              <rect key={i} x={60 + i * 42} y={240 - (30 + s * 110)} width="26" height={30 + s * 110} fill={i === 4 ? "#9E1B23" : "currentColor"} fillOpacity={i === 4 ? 1 : 0.85} />
            ))
          : null}
        {variant === 2
          ? shapes.map((s, i) => (
              <path key={i} d={`M0 ${60 + i * 30} C 120 ${20 + s * 120}, 260 ${200 - s * 120}, 400 ${60 + i * 30}`} fill="none" stroke={i === 2 ? "#111" : "currentColor"} strokeWidth={i === 2 ? 3 : 1} strokeOpacity={i === 2 ? 1 : 0.3} />
            ))
          : null}
      </svg>
      <span className="display absolute left-4 top-4 text-5xl opacity-90">{title.slice(0, 2)}</span>
    </div>
  );
}

export function ProjectVisual({
  slug,
  title,
  className = "",
  caption,
  src,
  sizes = "(min-width: 1024px) 60vw, 100vw",
}: ProjectVisualProps) {
  if (src) {
    return (
      <div className={`relative overflow-hidden bg-charcoal ${className}`}>
        <Image src={src} alt={caption ?? `${title} screenshot`} fill sizes={sizes} className="visual-zoom object-cover" />
      </div>
    );
  }

  const label = caption ?? "Concept illustration · screenshot not yet added";

  return (
    <div className={`relative overflow-hidden ${className}`} role="img" aria-label={`${title}. ${label}`}>
      <div className="visual-zoom absolute inset-0">
        {slug === "horizsafe" ? <HorizSafeVisual /> : null}
        {slug === "nutriscan" ? <NutriScanVisual /> : null}
        {slug === "waste-sorting-dobot" ? <DobotVisual /> : null}
        {slug === "waste-classification-cnn" ? <CnnVisual /> : null}
        {["horizsafe", "nutriscan", "waste-sorting-dobot", "waste-classification-cnn"].includes(slug) ? null : (
          <OtherVisual slug={slug} title={title} />
        )}
      </div>
      <span className="label absolute bottom-0 left-0 bg-black px-3 py-2 text-[0.625rem] text-paper/85">
        {label}
      </span>
    </div>
  );
}
