import Link from "next/link";
import { FadeIn } from "@/components/ui/fade-in";
import { loreDocs, statusLabel } from "@/lib/mock-data";

export default function HomePage() {
  const latest = loreDocs.slice(0, 3);

  return (
    <div className="space-y-5">
      <FadeIn>
        <section className="nocto-panel nocto-panel-glow nocto-grid overflow-hidden p-5 md:p-8">
          <div className="grid gap-6 md:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="nocto-kicker">Noctogen / FKK / Internal Access</div>
              <h1 className="nocto-title mt-3">
                Закрытая лорная сеть
                <br />
                <span className="text-[var(--accent)]">Noctogen: Genesis</span>
              </h1>
              <p className="nocto-subtitle mt-4 max-w-2xl">
                Внутренняя сеть доступа к материалам по ФКК, комплексу Локус-7,
                ноктогену и связанным инцидентам. Интерфейс строится как единая
                база мира проекта — документы, журналы, сигнатуры, сводки и
                экспедиционные отчёты.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="nocto-badge">
                  <span className="nocto-dot" />
                  Сеть активна
                </span>
                <span className="nocto-badge">Сборка UI: Prototype 0.2</span>
                <span className="nocto-badge">Локальная среда</span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/archive" className="nocto-btn nocto-btn-primary">
                  Открыть архив
                </Link>
                <Link href="/locations/locus-7" className="nocto-btn nocto-btn-muted">
                  Перейти к Локус-7
                </Link>
              </div>
            </div>

            <div className="nocto-card p-4 md:p-5">
              <div className="nocto-status">Оперативная сводка</div>
              <div className="mt-2 text-lg font-semibold">Контур FKK-NET / Север</div>
              <div className="nocto-divider my-4" />

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[var(--text-soft)]">Связь с Локус-7</span>
                  <span className="text-[var(--warn)]">Нестабильно</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[var(--text-soft)]">Питание узла</span>
                  <span className="text-[var(--ok)]">Резервный контур</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[var(--text-soft)]">Ноктоген-хранилища</span>
                  <span className="text-[var(--warn)]">Карантин C2</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[var(--text-soft)]">Линия снабжения</span>
                  <span className="text-[var(--text)]">Ограничена</span>
                </div>
              </div>

              <div className="nocto-divider my-4" />

              <div className="text-xs text-[var(--text-dim)]">
                Последний системный пинг: 03:17 UTC / Пакет получен с потерями
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      <section className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <FadeIn delay={0.05}>
          <div className="nocto-panel p-4 md:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="nocto-kicker">Archive Feed</div>
                <h2 className="mt-1 text-xl font-semibold">Последние материалы</h2>
              </div>
              <Link href="/archive" className="nocto-btn nocto-btn-muted text-sm">
                Все документы
              </Link>
            </div>

            <div className="mt-4 grid gap-3">
              {latest.map((doc, index) => (
                <FadeIn key={doc.slug} delay={0.08 + index * 0.04}>
                  <Link href={`/archive/${doc.slug}`} className="nocto-card block p-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="nocto-badge">{doc.category}</span>
                      <span className="nocto-badge">{doc.clearance}</span>
                      <span className="nocto-badge">{statusLabel(doc.status)}</span>
                    </div>
                    <div className="mt-3 text-base font-semibold">{doc.title}</div>
                    <p className="mt-2 text-sm text-[var(--text-soft)]">{doc.summary}</p>
                    <div className="mt-3 text-xs text-[var(--text-dim)]">
                      Обновлено: {doc.updatedAt}
                    </div>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.09}>
          <aside className="space-y-5">
            <div className="nocto-panel p-4">
              <div className="nocto-kicker">Faction</div>
              <div className="mt-1 text-lg font-semibold">ФКК</div>
              <p className="mt-2 text-sm text-[var(--text-soft)]">
                Центральная структура контроля и экспедиционного реагирования.
                Отвечает за периметр, логистику, полевые протоколы и
                классификацию материалов.
              </p>
              <Link
                href="/factions/fkk"
                className="nocto-btn nocto-btn-muted mt-4 w-full text-sm"
              >
                Открыть профиль
              </Link>
            </div>

            <div className="nocto-panel p-4">
              <div className="nocto-kicker">Location</div>
              <div className="mt-1 text-lg font-semibold">Локус-7</div>
              <p className="mt-2 text-sm text-[var(--text-soft)]">
                Изолированный комплекс в северном секторе. Частичная потеря
                питания, нестабильная связь, признаки внутренних сбоев.
              </p>
              <Link
                href="/locations/locus-7"
                className="nocto-btn nocto-btn-muted mt-4 w-full text-sm"
              >
                Карточка узла
              </Link>
            </div>
          </aside>
        </FadeIn>
      </section>
    </div>
  );
}