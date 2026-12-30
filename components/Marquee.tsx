export function Marquee({ items }: { items: readonly string[] }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="wide px-6 text-xl uppercase sm:text-2xl">{item}</span>
          <span className="h-2 w-2 bg-lime" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee overflow-hidden bg-black py-5 text-paper">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
