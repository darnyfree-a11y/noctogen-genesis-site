import Link from "next/link";
import { notFound } from "next/navigation";
import { FadeIn } from "@/components/ui/fade-in";
import { ScanLine } from "@/components/ui/scan-line";
import {
  getObjectBySlug,
  loreDocs,
  objectStatusLabel,
} from "@/lib/mock-data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ObjectPage({ params }: PageProps) {
  const { slug } = await params;
  const obj = getObjectBySlug(slug);

  if (!obj) notFound();

  const relatedDocs = loreDocs.filter((doc) => obj.relatedDocSlugs.includes(doc.slug));

  return (
    <div className="space-y-5">
      <FadeIn>
        <section className="relative overflow-hidden nocto-panel nocto-panel-glow p-5 md:p-6">
          <ScanLine />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="nocto-badge">{obj.classification}</span>
              <span className="nocto-badge">{obj.clearance}</span>
              <span className="nocto-badge">{objectStatusLabel(obj.status)}</span>
            </div>

            <h1 className="mt-3 text-2xl md:text-3xl font-semibold">{obj.title}</h1>
            <div className="mt-1 text-sm text-[var(--accent)]">{obj.subtitle}</div>
            <p className="mt-2 text-sm text-[var(--text-soft)]">{obj.summary}</p>
          </div>
        </section>
      </FadeIn>

      <section className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <FadeIn delay={0.05}>
          <div className="nocto-panel p-5 md:p-6">
            <div className="nocto-kicker">Observations</div>
            <h2 className="mt-2 text-lg font-semibold">Наблюдения и примечания</h2>

            <div className="mt-4 space-y-3 text-sm leading-7 text-[var(--text-soft)]">
              {obj.notes.map((note, index) => (
                <p key={`${obj.slug}-note-${index}`}>- {note}</p>
              ))}
            </div>

            <div className="nocto-divider my-5" />

            <div className="flex flex-wrap gap-3">
              <Link href="/objects" className="nocto-btn nocto-btn-muted">
                ← К реестру объектов
              </Link>
              <Link href="/archive" className="nocto-btn nocto-btn-muted">
                Архив документов
              </Link>
            </div>
          </div>
        </FadeIn>

        <div className="space-y-4">
          <FadeIn delay={0.07}>
            <div className="nocto-panel p-4">
              <div className="nocto-kicker">Properties</div>
              <div className="mt-3 space-y-2 text-sm">
                {obj.properties.map((prop) => (
                  <div key={prop.label} className="nocto-card flex items-center justify-between px-3 py-2">
                    <span className="text-[var(--text-soft)]">{prop.label}</span>
                    <span className="text-right">{prop.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="nocto-panel p-4">
              <div className="nocto-kicker">Related Documents</div>
              <div className="mt-3 space-y-2">
                {relatedDocs.map((doc) => (
                  <Link
                    key={doc.slug}
                    href={`/archive/${doc.slug}`}
                    className="nocto-card block px-3 py-2 text-sm"
                  >
                    <div className="font-medium">{doc.title}</div>
                    <div className="mt-1 text-xs text-[var(--text-dim)]">
                      {doc.category} • {doc.clearance}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}