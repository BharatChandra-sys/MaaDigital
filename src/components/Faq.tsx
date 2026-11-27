/** Native <details> accordion: accessible and works without JavaScript. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-rule border-y border-rule">
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex items-start justify-between gap-6 py-4 font-display text-base font-semibold tracking-tight sm:text-lg">
            {f.q}
            <span
              aria-hidden
              className="relative mt-2 block size-3 shrink-0 before:absolute before:top-1/2 before:left-0 before:h-px before:w-3 before:bg-vermilion after:absolute after:top-0 after:left-1/2 after:h-3 after:w-px after:bg-vermilion after:transition-transform group-open:after:scale-y-0"
            />
          </summary>
          <p className="max-w-[65ch] pb-4 leading-relaxed text-grey">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
