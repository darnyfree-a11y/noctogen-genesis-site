import Link from "next/link";
import { FadeIn } from "@/components/ui/fade-in";
import { loreObjects, objectStatusLabel } from "@/lib/mock-data";

export default function ObjectsPage() {
  return (
    <div className="space-y-5">
      <FadeIn>
        <section className="nocto-panel nocto-grid p-5 md:p-6">
          <div className="nocto-kicker">Objects Registry</div>
          <h1 className="mt-2 text-2xl font-semibold">Реестр объектов</h1>
          <p className="mt-2 max-w-3xl text-sm text-[var(--text-soft)]">
            Каталог ключевых веществ, биоматериалов и нестабильных носителей в
            контуре Noctogen. Позже сюда добавим фильтры, уровни допуска и
            связи с инцидентами.
          </p>
        </section>
      </FadeIn>

      <section className="grid gap-3">
        {loreObjects.map((obj, index) => (
          <FadeIn key={obj.slug} delay={0.05 + index * 0.04}>
            <Link href={`/objects/${obj.slug}`} className="nocto-card block p-4 md:p-5">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="nocto-badge">{obj.classification}</span>
                <span className="nocto-badge">{obj.clearance}</span>
                <span className="nocto-badge">{objectStatusLabel(obj.status)}</span>
              </div>

              <div className="mt-3 text-lg font-semibold">{obj.title}</div>
              <div className="mt-1 text-sm text-[var(--accent)]">{obj.subtitle}</div>
              <p className="mt-2 text-sm text-[var(--text-soft)]">{obj.summary}</p>
            </Link>
          </FadeIn>
        ))}
      </section>
    </div>
  );
}