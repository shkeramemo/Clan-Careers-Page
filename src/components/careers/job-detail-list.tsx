type JobDetailListProps = {
  title: string;
  items: string[];
};

export function JobDetailList({ title, items }: JobDetailListProps) {
  return (
    <section>
      <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#d8b46a]">
        {title}
      </h3>
      <ul className="mt-3 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-stone-300">
            <span
              aria-hidden="true"
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d8b46a]"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
