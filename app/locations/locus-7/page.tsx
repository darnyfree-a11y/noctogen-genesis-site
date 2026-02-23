export default function Locus7Page() {
  return (
    <div className="space-y-5">
      <section className="nocto-panel nocto-panel-glow p-5 md:p-6">
        <div className="nocto-kicker">Node Profile</div>
        <h1 className="mt-2 text-2xl md:text-3xl font-semibold">Локус-7</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--text-soft)]">
          Удалённый комплекс в северном секторе. После серии сбоев объект
          перешёл на резервные контуры. Канал связи нестабилен, телеметрия
          приходит фрагментами, часть внутренних подсистем не отвечает.
        </p>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="nocto-panel p-4 md:p-5">
          <div className="nocto-kicker">Summary</div>
          <div className="mt-2 text-lg font-semibold">Состояние узла</div>
          <div className="mt-3 space-y-3 text-sm text-[var(--text-soft)] leading-7">
            <p>
              По внешним признакам объект сохраняет целостность, но имеет
              признаки частичного обесточивания. На отдельных участках
              наблюдаются сбои автоматики, ложные сигналы и нерегулярные
              системные отклики.
            </p>
            <p>
              Внутренний доступ ограничен. Разведывательные группы получают
              задачу подтвердить статус контуров питания, проверить жилые
              секции, лабораторные уровни и транспортные шахты.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="nocto-panel p-4">
            <div className="nocto-status">Системный статус</div>
            <div className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[var(--text-soft)]">Питание</span>
                <span className="text-[var(--warn)]">Резерв</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-soft)]">Связь</span>
                <span className="text-[var(--warn)]">Потери пакетов</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-soft)]">Температура контуров</span>
                <span className="text-[var(--text)]">Нестабильна</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-soft)]">Доступ</span>
                <span className="text-[var(--ok)]">C3+</span>
              </div>
            </div>
          </div>

          <div className="nocto-panel p-4">
            <div className="nocto-status">Примечание</div>
            <p className="mt-2 text-sm leading-6 text-[var(--text-soft)]">
              Позже сюда добавим карту комплекса, секции, маршруты экспедиций,
              журнал событий и связанные документы из архива.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}