type CigarVisualProps = {
  accent?: string;
  compact?: boolean;
};

export function CigarVisual({ accent = "#d8a13d", compact = false }: CigarVisualProps) {
  return (
    <div
      className={
        compact
          ? "relative h-52 w-full overflow-hidden rounded-lg"
          : "pointer-events-none absolute inset-y-20 right-[19%] hidden w-40 md:block"
      }
      aria-hidden="true"
    >
      <div
        className={
          compact
            ? "smoke-haze absolute left-1/2 top-4 h-40 w-40 -translate-x-1/2"
            : "smoke-haze absolute left-1/2 top-20 h-96 w-48 -translate-x-1/2"
        }
      />
      <div
        className={
          compact
            ? "cigar-body absolute left-1/2 top-4 h-44 w-8 -translate-x-1/2 rounded-full shadow-2xl"
            : "cigar-body absolute left-1/2 top-0 h-[29rem] w-12 -translate-x-1/2 rounded-full shadow-2xl"
        }
      >
        <div
          className="absolute left-0 right-0 top-[23%] border-y border-black/50 py-1 text-center text-[8px] font-black text-black"
          style={{ backgroundColor: accent }}
        >
          PRAGA
        </div>
      </div>
    </div>
  );
}
