// lib/timeline-data.ts

export type TimelineCategory =
  | "incident"
  | "protocol"
  | "research"
  | "operation"
  | "discovery";

export type TimelineEntry = {
  id: string;
  year: number;
  dateLabel: string; // человекочитаемая дата
  title: string;
  category: TimelineCategory;
  location?: string;
  summary: string;
  tags?: string[];
  status?: "archived" | "classified" | "public";
};

export const timelineCategoryLabel: Record<TimelineCategory, string> = {
  incident: "Инцидент",
  protocol: "Протокол",
  research: "Исследование",
  operation: "Операция",
  discovery: "Открытие",
};

export const timelineStatusLabel: Record<NonNullable<TimelineEntry["status"]>, string> = {
  archived: "Архив",
  classified: "Засекречено",
  public: "Публично",
};

export const timelineEntries: TimelineEntry[] = [
  {
    id: "meteor-fall-2617",
    year: 2617,
    dateLabel: "14.02.2617",
    title: "Падение метеорита в зоне будущего Локус-7",
    category: "discovery",
    location: "Северный сектор",
    summary:
      "Зафиксировано падение аномального метеоритного тела. На месте обнаружены неизвестные кристаллические включения и биологически активные следы.",
    tags: ["метеорит", "аномалия", "локус-7"],
    status: "archived",
  },
  {
    id: "expedition-first-core-2617",
    year: 2617,
    dateLabel: "03.04.2617",
    title: "Первая экспедиция ФКК",
    category: "operation",
    location: "Локус-7",
    summary:
      "ФКК разворачивает первичный исследовательский контур. Обнаружены образцы вещества, позже получившего название «Ноктоген».",
    tags: ["ФКК", "экспедиция", "ноктоген"],
    status: "archived",
  },
  {
    id: "twilight-plant-identification-2618",
    year: 2618,
    dateLabel: "21.06.2618",
    title: "Идентификация Сумеречника",
    category: "research",
    location: "Лабораторный блок B",
    summary:
      "Учёные подтверждают связь между Ноктогеном и биологическим организмом «Сумеречник». Фиксируются необычные энергетические реакции плодов.",
    tags: ["сумеречник", "биология", "энергия"],
    status: "classified",
  },
  {
    id: "noctogen-fuel-tests-2618",
    year: 2618,
    dateLabel: "09.11.2618",
    title: "Испытания Ноктогена как топлива",
    category: "research",
    location: "Техблок-2",
    summary:
      "Проведены первые тесты использования Ноктогена как топлива для транспорта и резервных генераторов. Результаты признаны перспективными, но нестабильными.",
    tags: ["топливо", "генераторы", "транспорт"],
    status: "classified",
  },
  {
    id: "containment-protocol-alpha-2619",
    year: 2619,
    dateLabel: "17.01.2619",
    title: "Введение протокола ALPHA-CONTAIN",
    category: "protocol",
    location: "ФКК / Локус-7",
    summary:
      "После серии аномальных инцидентов вводится многоуровневый протокол изоляции, карантина и разграничения зон доступа.",
    tags: ["протокол", "карантин", "безопасность"],
    status: "archived",
  },
  {
    id: "signal-loss-2619",
    year: 2619,
    dateLabel: "02.03.2619",
    title: "Потеря связи с частью комплекса",
    category: "incident",
    location: "Локус-7, внутренние секции",
    summary:
      "Автоматические системы начинают сбоить, связь с несколькими секторами пропадает. Фиксируются скачки энергопотребления и нестабильный свет.",
    tags: ["сбой", "связь", "энергосистема"],
    status: "archived",
  },
  {
    id: "sos-burst-2619",
    year: 2619,
    dateLabel: "05.03.2619",
    title: "Принят сигнал SOS",
    category: "incident",
    location: "Локус-7",
    summary:
      "Внешние ретрансляторы принимают прерывистый SOS-сигнал. ФКК готовит малый разведывательный отряд из-за высокой стоимости полной операции.",
    tags: ["SOS", "ФКК", "разведка"],
    status: "archived",
  },
  {
    id: "recon-column-launch-2619",
    year: 2619,
    dateLabel: "07.03.2619",
    title: "Выдвижение наземной колонны",
    category: "operation",
    location: "Маршрут к Локус-7",
    summary:
      "Разведгруппа отправлена к объекту. В брифинге отмечены риски по топливу, погоде и отказам автоматики вблизи аномальной зоны.",
    tags: ["колонна", "разведка", "логистика"],
    status: "public",
  },
];