// components/timeline/timeline-browser.tsx
"use client";

import { useMemo, useState } from "react";
import { FadeIn } from "@/components/ui/fade-in";
import {
  timelineEntries,
  timelineCategoryLabel,
  timelineStatusLabel,
  type TimelineCategory,
} from "@/lib/timeline-data";

const allCategories: Array<TimelineCategory | "all"> = [
  "all",
  "discovery",
  "research",
  "protocol",
  "incident",
  "operation",
];

export function TimelineBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<TimelineCategory | "all">("all");
  const [year, setYear] = useState<number | "all">("all");

  const years = useMemo<number[]>(() => {
    return Array.from(new Set(timelineEntries.map((e) => e.year))).sort((a, b) => b - a);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return [...timelineEntries]
      .filter((e) => (category === "all" ? true : e.category === category))
      .filter((e) => (year === "all" ? true : e.year === year))
      .filter((e) => {
        if (!q) return true;

        const haystack = [
          e.title,
          e.summary,
          e.location ?? "",
          e.dateLabel,
          ...(e.tags ?? []),
          timelineCategoryLabel[e.category],
        ]
          .join(" ")
          .toLowerCase();

        return haystack.includes(q);
      })
      .sort((a, b) => {
        if (a.year !== b.year) return b.year - a.year;
        return b.dateLabel.localeCompare(a.dateLabel);
      });
  }, [query, category, year]);

  return (
    <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
      <FadeIn>
        <aside className="space-y-4">
          <div className="nocto-panel p-4">
            <div className="nocto-kicker">Timeline Filters</div>
            <h2 className="mt-2 text-lg font-semibold">Хронология</h2>
            <p className="mt-1 text-sm text-white/70">
              Фильтруй события мира Noctogen: Genesis по типу, году и ключевым словам.
            </p>

            <div className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-xs uppercase tracking-widest text-white/60">
                  Поиск
                </label>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="SOS, Локус-7, Ноктоген..."
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm outline-none transition focus:border-cyan-300/50"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs uppercase tracking-widest text-white/60">
                  Категория
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as TimelineCategory | "all")}
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm outline-none transition focus:border-cyan-300/50"
                >
                  {allCategories.map((cat) => (
                    <option key={cat} value={cat} className="bg-zinc-900">
                      {cat === "all" ? "Все категории" : timelineCategoryLabel[cat]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs uppercase tracking-widest text-white/60">
                  Год
                </label>
                <select
                  value={year === "all" ? "all" : String(year)}
                  onChange={(e) =>
                    setYear(e.target.value === "all" ? "all" : Number(e.target.value))
                  }
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm outline-none transition focus:border-cyan-300/50"
                >
                  <option value="all" className="bg-zinc-900">
                    Все годы
                  </option>
                  {years.map((y) => (
                    <option key={String(y)} value={String(y)} className="bg-zinc-900">
                      {y}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="nocto-panel p-4">
            <div className="nocto-kicker">Stats</div>
            <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="text-white/60">Всего</div>
                <div className="mt-1 text-lg font-semibold">{timelineEntries.length}</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="text-white/60">Показано</div>
                <div className="mt-1 text-lg font-semibold">{filtered.length}</div>
              </div>
            </div>
          </div>
        </aside>
      </FadeIn>

      <div className="space-y-4">
        <FadeIn>
          <div className="nocto-panel p-4">
            <div className="nocto-kicker">Chronology Feed</div>
            <h1 className="mt-2 text-2xl font-semibold tracking-wide">Таймлайн мира</h1>
            <p className="mt-2 text-sm text-white/70">
              Базовая версия хронологии. Дальше можно будет привязать документы архива,
              персонажей, локации и события к единому канону.
            </p>
          </div>
        </FadeIn>

        {filtered.length === 0 ? (
          <FadeIn>
            <div className="nocto-panel p-5 text-sm text-white/70">
              Ничего не найдено. Попробуй убрать фильтры или изменить запрос.
            </div>
          </FadeIn>
        ) : (
          filtered.map((entry) => (
            <FadeIn key={entry.id}>
              <article className="nocto-panel p-4">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-2 py-1 text-cyan-200">
                    {entry.dateLabel}
                  </span>

                  <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-white/80">
                    {timelineCategoryLabel[entry.category]}
                  </span>

                  {entry.status ? (
                    <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-white/70">
                      {timelineStatusLabel[entry.status]}
                    </span>
                  ) : null}

                  {entry.location ? (
                    <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-white/70">
                      {entry.location}
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-3 text-lg font-semibold">{entry.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{entry.summary}</p>

                {entry.tags?.length ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-black/30 px-2 py-1 text-xs text-white/65"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                ) : null}
              </article>
            </FadeIn>
          ))
        )}
      </div>
    </div>
  );
}