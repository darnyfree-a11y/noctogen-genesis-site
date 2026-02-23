"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FadeIn } from "@/components/ui/fade-in";
import {
  loreDocs,
  statusLabel,
  type LoreDoc,
  type LoreDocCategory,
  type LoreDocStatus,
} from "@/lib/mock-data";

type CategoryFilter = "all" | LoreDocCategory;
type StatusFilter = "all" | LoreDocStatus;

const categoryOptions: { label: string; value: CategoryFilter }[] = [
  { label: "Все", value: "all" },
  { label: "Инциденты", value: "Инцидент" },
  { label: "Протоколы", value: "Протокол" },
  { label: "Отчёты", value: "Отчёт" },
  { label: "Сигнатуры", value: "Сигнатура" },
];

const statusOptions: { label: string; value: StatusFilter }[] = [
  { label: "Все", value: "all" },
  { label: "ACTIVE", value: "active" },
  { label: "REDACTED", value: "redacted" },
  { label: "ARCHIVED", value: "archived" },
];

function filterDocs(
  docs: LoreDoc[],
  query: string,
  category: CategoryFilter,
  status: StatusFilter,
) {
  const q = query.trim().toLowerCase();

  return docs.filter((doc) => {
    if (category !== "all" && doc.category !== category) return false;
    if (status !== "all" && doc.status !== status) return false;

    if (!q) return true;

    const haystack = [
      doc.title,
      doc.summary,
      doc.category,
      doc.clearance,
      ...doc.tags,
      ...doc.body,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(q);
  });
}

export function ArchiveBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [status, setStatus] = useState<StatusFilter>("all");

  const filtered = useMemo(
    () => filterDocs(loreDocs, query, category, status),
    [query, category, status],
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      all: loreDocs.length,
      Инцидент: 0,
      Протокол: 0,
      Отчёт: 0,
      Сигнатура: 0,
    };

    for (const doc of loreDocs) {
      counts[doc.category] += 1;
    }
    return counts;
  }, []);

  const statusCounts = useMemo(() => {
    const counts: Record<StatusFilter, number> = {
      all: loreDocs.length,
      active: 0,
      redacted: 0,
      archived: 0,
    };

    for (const doc of loreDocs) {
      counts[doc.status] += 1;
    }
    return counts;
  }, []);

  return (
    <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
      <FadeIn>
        <aside className="space-y-4 lg:sticky lg:top-5 lg:self-start">
          <div className="nocto-panel nocto-grid p-4">
            <div className="nocto-kicker">Archive Console</div>
            <div className="mt-2 text-lg font-semibold">Поиск и фильтры</div>

            <div className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-xs tracking-wider text-[var(--text-dim)]">
                  ПОИСК ПО АРХИВУ
                </label>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Локус-7, ноктоген, ФКК..."
                  className="w-full rounded-xl border border-[var(--line)] bg-black/20 px-3 py-2 text-sm outline-none transition focus:border-[rgba(111,231,255,0.55)] focus:shadow-[0_0_0_3px_rgba(111,231,255,0.08)]"
                />
              </div>

              <div className="nocto-divider" />

              <div>
                <div className="mb-2 text-xs tracking-wider text-[var(--text-dim)]">
                  КАТЕГОРИИ
                </div>
                <div className="space-y-2">
                  {categoryOptions.map((opt) => {
                    const active = category === opt.value;
                    return (
                      <button
                        key={String(opt.value)}
                        type="button"
                        onClick={() => setCategory(opt.value)}
                        className={`w-full rounded-xl border px-3 py-2 text-left text-sm transition ${
                          active
                            ? "border-[rgba(111,231,255,0.45)] bg-[rgba(111,231,255,0.08)] shadow-[0_0_20px_rgba(111,231,255,0.08)]"
                            : "border-[var(--line)] bg-white/[0.02] hover:border-[rgba(111,231,255,0.28)]"
                        }`}
                      >
                        <span className="flex items-center justify-between gap-2">
                          <span>{opt.label}</span>
                          <span className="text-xs text-[var(--text-soft)]">
                            {categoryCounts[opt.value]}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="nocto-divider" />

              <div>
                <div className="mb-2 text-xs tracking-wider text-[var(--text-dim)]">
                  СТАТУС
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {statusOptions.map((opt) => {
                    const active = status === opt.value;
                    return (
                      <button
                        key={String(opt.value)}
                        type="button"
                        onClick={() => setStatus(opt.value)}
                        className={`rounded-xl border px-2 py-2 text-xs transition ${
                          active
                            ? "border-[rgba(111,231,255,0.45)] bg-[rgba(111,231,255,0.08)]"
                            : "border-[var(--line)] bg-white/[0.02] hover:border-[rgba(111,231,255,0.28)]"
                        }`}
                      >
                        <div className="font-medium">{opt.label}</div>
                        <div className="mt-0.5 text-[10px] text-[var(--text-dim)]">
                          {statusCounts[opt.value]}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="nocto-divider" />

              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                  setStatus("all");
                }}
                className="nocto-btn nocto-btn-muted w-full text-sm"
              >
                Сбросить фильтры
              </button>
            </div>
          </div>

          <div className="nocto-panel p-4">
            <div className="nocto-kicker">Telemetry</div>
            <div className="mt-2 text-sm text-[var(--text-soft)] leading-6">
              Найдено документов:{" "}
              <span className="font-semibold text-[var(--text)]">{filtered.length}</span>
              <br />
              Контур: <span className="text-[var(--accent)]">FKK-NET/NORTH</span>
              <br />
              Режим: <span className="text-[var(--ok)]">LOCAL PROTOTYPE</span>
            </div>
          </div>
        </aside>
      </FadeIn>

      <div className="space-y-5">
        <FadeIn delay={0.05}>
          <section className="nocto-panel p-5 md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="nocto-kicker">Archive</div>
                <h1 className="mt-2 text-2xl font-semibold">Архив материалов</h1>
                <p className="mt-2 max-w-3xl text-sm text-[var(--text-soft)]">
                  Локальный прототип каталога документов Noctogen. Поиск работает
                  по заголовку, описанию, тегам и содержимому документа.
                </p>
              </div>

              <div className="nocto-card px-3 py-2 text-sm">
                <span className="text-[var(--text-soft)]">Результатов:</span>{" "}
                <span className="font-semibold">{filtered.length}</span>
              </div>
            </div>
          </section>
        </FadeIn>

        {filtered.length === 0 ? (
          <FadeIn delay={0.08}>
            <div className="nocto-panel p-6 text-sm text-[var(--text-soft)]">
              Ничего не найдено. Попробуй изменить запрос или сбросить фильтры.
            </div>
          </FadeIn>
        ) : (
          <section className="grid gap-3">
            {filtered.map((doc, index) => (
              <FadeIn key={doc.slug} delay={0.08 + index * 0.03}>
                <Link href={`/archive/${doc.slug}`} className="nocto-card block p-4 md:p-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="nocto-badge">{doc.category}</span>
                    <span className="nocto-badge">{doc.clearance}</span>
                    <span className="nocto-badge">{statusLabel(doc.status)}</span>
                    {doc.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="nocto-badge">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 text-lg font-semibold">{doc.title}</div>
                  <p className="mt-2 text-sm text-[var(--text-soft)]">{doc.summary}</p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-dim)]">
                    <span>Обновлено: {doc.updatedAt}</span>
                    <span>Открыть документ →</span>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}