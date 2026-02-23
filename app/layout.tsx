import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Noctogen Network",
  description: "FKK secure archival network",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>
        <div className="nocto-shell">
          <header className="nocto-container pt-5">
            <div className="nocto-panel nocto-panel-glow nocto-grid px-4 py-3 md:px-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="nocto-kicker">FKK / Secure Network</div>
                  <div className="mt-1 text-lg font-semibold tracking-wide">
                    Noctogen Lore Interface
                  </div>
                </div>

                <nav className="flex flex-wrap items-center gap-2 text-sm">
                  <Link className="nocto-btn nocto-btn-muted" href="/">
                    Главная
                  </Link>
                  <Link className="nocto-btn nocto-btn-muted" href="/archive">
                    Архив
                  </Link>
                  <Link className="nocto-btn nocto-btn-muted" href="/objects">
                    Объекты
                  </Link>
                  <Link className="nocto-btn nocto-btn-muted" href="/factions/fkk">
                    ФКК
                  </Link>
                  <Link className="nocto-btn nocto-btn-muted" href="/locations/locus-7">
                    Локус-7
                  </Link>
                </nav>
              </div>
            </div>
          </header>

          <main className="nocto-container py-5">{children}</main>
        </div>
      </body>
    </html>
  );
}