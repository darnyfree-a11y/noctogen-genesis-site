import Link from "next/link";
import { notFound } from "next/navigation";
import { FadeIn } from "@/components/ui/fade-in";
import { ScanLine } from "@/components/ui/scan-line";
import { getDocBySlug, statusLabel } from "@/lib/mock-data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function DocPage({ params }: PageProps) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);

  if (!doc) {
    notFound();
  }

  const isRedacted = doc.status === "redacted";

  return (
    <div className="space-y-5">
      <FadeIn>
        <section className="relative overflow-hidden nocto-panel nocto-panel-glow p-5 md:p-6">
          <ScanLine />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="nocto-badge">{doc.category}</span>
              <span className="nocto-badge">{doc.clearance}</span>
              <span className="nocto-badge">{statusLabel(doc.status)}</span>
              {doc.tags.map((tag) => (
                <span key={tag} className="nocto-badge">
                  #{tag}
                </span>
              ))}
            </div>

            <h1 className="mt-3 text-2xl md:text-3xl font-semibold">{doc.title}</h1>
            <p className="mt-2 text-sm text-[var(--text-soft)]">{doc.summary}</p>

            <div className="nocto-divider my-4" />

            <div className="grid gap-4 md:grid-cols-2 text-sm">
              <div className="nocto-card p-4">
                <div className="nocto-status">Метаданные</div>
                <div className="mt-3 space-y-2">
                  <div className="flex justify-between gap-3">
                    <span className="text-[var(--text-soft)]">Документ</span>
                    <span className="truncate">{doc.slug}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-[var(--text-soft)]">Обновлено</span>
                    <span>{doc.updatedAt}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-[var(--text-soft)]">Контур</span>
                    <span>FKK-NET/NORTH</span>
                  </div>
                </div>
              </div>

              <div className="nocto-card p-4">
                <div className="nocto-status">Статус доступа</div>
                <div className="mt-3 text-sm text-[var(--text-soft)] leading-6">
                  {isRedacted
                    ? "Документ содержит частично скрытые секции. В прототипе это показано через пометки REDACTED, позже подключим настоящую модель доступа."
                    : "Документ доступен в открытом режиме прототипа. На следующем этапе добавим логические блоки и скрытие секций по уровню допуска."}
                </div>
                <div className="mt-3">
                  <span className="nocto-badge">Прототип доступа: локальный</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      <FadeIn delay={0.05}>
        <section className="nocto-panel p-5 md:p-6">
          <div className="nocto-kicker">Document Body</div>
          <div className="mt-3 space-y-4 text-sm leading-7 text-[var(--text-soft)]">
            {doc.body.map((paragraph, index) => (
              <p key={`${doc.slug}-p-${index}`}>
                {isRedacted && index === 1 ? (
                  <>
                    {paragraph.split(" ").slice(0, 10).join(" ")}{" "}
                    <span className="rounded bg-white/5 px-2 py-1 text-[var(--warn)]">
                      [REDACTED]
                    </span>{" "}
                    {paragraph.split(" ").slice(10, 18).join(" ")}{" "}
                    <span className="rounded bg-white/5 px-2 py-1 text-[var(--warn)]">
                      [REDACTED]
                    </span>
                  </>
                ) : (
                  paragraph
                )}
              </p>
            ))}
          </div>

          <div className="nocto-divider my-5" />

          <div className="flex flex-wrap gap-3">
            <Link href="/archive" className="nocto-btn nocto-btn-muted">
              ← Назад в архив
            </Link>
            <Link href="/locations/locus-7" className="nocto-btn nocto-btn-muted">
              Карточка Локус-7
            </Link>
          </div>
        </section>
      </FadeIn>
    </div>
  );
}