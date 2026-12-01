"use client";

import { KeyboardEvent, useId, useRef, useState } from "react";

export type PriceItem = {
  name: string;
  description?: string;
  // Small detail next to the name, e.g. "60 min" or "Specijalitet"
  meta?: string;
  price: string;
};

export type PriceCategory = {
  title: string;
  items: PriceItem[];
};

type PriceTabsProps = {
  categories: PriceCategory[];
  label: string;
  theme?: "light" | "dark";
};

const themes = {
  light: {
    tab: "text-neutral-600 ring-neutral-900/10 hover:text-neutral-900 hover:ring-neutral-900/30",
    active: "bg-brand text-on-brand ring-brand",
    leader: "border-neutral-900/20",
    description: "text-neutral-500",
    meta: "bg-brand/10 text-brand",
  },
  dark: {
    tab: "text-white/60 ring-white/15 hover:text-white hover:ring-white/40",
    active: "bg-brand text-on-brand ring-brand",
    leader: "border-white/20",
    description: "text-white/50",
    meta: "bg-brand/15 text-brand",
  },
};

// Tabbed price list / menu with dotted leaders between name and price
export default function PriceTabs({ categories, label, theme = "light" }: PriceTabsProps) {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const styles = themes[theme];
  const category = categories[active];

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const keys: { [key: string]: number } = {
      ArrowRight: (index + 1) % categories.length,
      ArrowLeft: (index - 1 + categories.length) % categories.length,
      Home: 0,
      End: categories.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = keys[event.key];
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label={label} className="flex flex-wrap justify-center gap-2">
        {categories.map((item, index) => (
          <button
            key={item.title}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={active === index}
            aria-controls={`${id}-panel`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold ring-1 ring-inset transition ${
              active === index ? styles.active : styles.tab
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>
      <ul
        key={active}
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${active}`}
        className="mx-auto mt-12 grid max-w-6xl gap-x-16 gap-y-8 motion-safe:animate-fade-up md:grid-cols-2"
      >
        {category.items.map((item) => (
          <li key={item.name}>
            <div className="flex items-baseline gap-3">
              <span className="font-display text-xl font-semibold sm:text-2xl">{item.name}</span>
              {item.meta && (
                <span className={`hidden shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold sm:inline ${styles.meta}`}>
                  {item.meta}
                </span>
              )}
              <span aria-hidden="true" className={`min-w-[2rem] flex-1 translate-y-[-0.3rem] border-b border-dotted ${styles.leader}`} />
              <span className="shrink-0 font-display text-xl font-semibold text-brand sm:text-2xl">{item.price}</span>
            </div>
            {(item.description || item.meta) && (
              <p className={`mt-1.5 text-sm leading-6 ${styles.description}`}>
                {item.meta && <span className="sm:hidden">{item.meta} · </span>}
                {item.description}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
