import { LEAF_PATH, LEAF_VIEWBOX } from "./leafPath";

/** The Arbo Organic leaf mark, traced from the official logo file. */
export function LeafMark({ className = "h-8 w-8", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox={LEAF_VIEWBOX} className={className} fill="currentColor" role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <path d={LEAF_PATH} />
    </svg>
  );
}

export function Logo({ className = "", stacked = false }: { className?: string; stacked?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${stacked ? "flex-col" : ""} ${className}`}>
      <LeafMark className={stacked ? "h-12 w-12" : "h-7 w-7"} />
      <span className="font-sans text-[1.05rem] font-medium uppercase leading-none tracking-[0.12em]">Arbo Organic</span>
    </span>
  );
}
