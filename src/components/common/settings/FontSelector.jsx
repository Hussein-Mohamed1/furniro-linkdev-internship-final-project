export default function FontSelector({
  fontPairs,
  selectedFont,
  setSelectedFont,
}) {
  return (
    <section className="flex flex-col gap-3.5">
      <span className="border-b pb-1.5 text-sm font-bold tracking-[1px] text-text-secondary uppercase">
        Font Style
      </span>

      <div className="flex flex-col gap-2.5">
        {fontPairs.map((pair) => {
          const isActive = selectedFont === pair.id;
          return (
            <button
              key={pair.id}
              type="button"
              aria-label={`Select font pair ${pair.primary} and ${pair.secondary}`}
              onClick={() => setSelectedFont(pair.id)}
              className={`flex flex-col text-start gap-0.5 rounded-lg border-2 px-4 py-3 transition-all duration-200
                      ${
                        isActive
                          ? "border-primary bg-primary/5"
                          : "border-transparent bg-background hover:border-primary/40"
                      }`}
            >
              <span
                className="text-base font-semibold text-heading leading-tight"
                style={{ fontFamily: `"${pair.primary}", sans-serif` }}
              >
                {pair.primary}
              </span>
              <span
                className="text-xs text-text-gray"
                style={{ fontFamily: `"${pair.secondary}", sans-serif` }}
              >
                {pair.secondary}
              </span>
              <span
                className="mt-1 text-[10px] tracking-widest text-text-light-gray uppercase"
                style={{ fontFamily: `"${pair.primary}", sans-serif` }}
              >
                {pair.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
