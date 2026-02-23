export default function FkkPage() {
  return (
    <div className="space-y-5">
      <section className="nocto-panel nocto-grid p-5 md:p-6">
        <div className="nocto-kicker">Faction Profile</div>
        <h1 className="mt-2 text-2xl md:text-3xl font-semibold">
          ФКК / Федеральный Контрольный Комитет
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--text-soft)]">
          Центральная структура контроля, полевого реагирования и инженерной
          логистики в северных секторах. В контексте Noctogen: Genesis ФКК
          отвечает за эксплуатацию удалённых комплексов, контуры безопасности,
          распределение ресурсов и обработку инцидентов.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="nocto-panel p-4 md:p-5">
          <div className="nocto-kicker">Role</div>
          <div className="mt-2 text-lg font-semibold">Функции</div>
          <ul className="mt-3 space-y-2 text-sm text-[var(--text-soft)]">
            <li>- Контроль объектов и периметра</li>
            <li>- Экспедиционная разведка и снабжение</li>
            <li>- Протоколы обращения с ноктогеном</li>
            <li>- Классификация инцидентов и сигнатур</li>
            <li>- Координация аварийных групп</li>
          </ul>
        </div>

        <div className="nocto-panel p-4 md:p-5">
          <div className="nocto-kicker">Doctrine</div>
          <div className="mt-2 text-lg font-semibold">Операционная модель</div>
          <p className="mt-3 text-sm leading-7 text-[var(--text-soft)]">
            Жёсткая дисциплина, промышленная прагматика и модульная структура
            подразделений. Внешний контур выглядит как технократическая
            гос-корпорация с военизированными стандартами и строгим
            документооборотом.
          </p>
        </div>
      </section>
    </div>
  );
}