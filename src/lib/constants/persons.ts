import type { Person, PersonResult } from "@/types/results";

export const PERSONS: Person[] = [
  { id: 1, name_en: "Joe Biden", name_ru: "Джо Байден" },
  { id: 2, name_en: "Donald Trump", name_ru: "Дональд Трамп" },
  { id: 3, name_en: "Vladimir Putin", name_ru: "Владимир Путин" },
  { id: 4, name_en: "Emmanuel Macron", name_ru: "Эмманюэль Макрон" },
  { id: 5, name_en: "Elon Musk", name_ru: "Илон Маск" },
  { id: 6, name_en: "Greta Thunberg", name_ru: "Грета Тунберг" },
  { id: 7, name_en: "Xi Jinping", name_ru: "Си Цзиньпин" },
  { id: 8, name_en: "Elvira Nabiullina", name_ru: "Эльвира Набиуллина" },
  { id: 9, name_en: "Marine Le Pen", name_ru: "Марин Ле Пен" },
];

export const PERSONS_RESULTS: PersonResult[] = [
  // Joe Biden
  { id: 1, axisId: 1, personId: 1, rate: -30 },
  { id: 2, axisId: 2, personId: 1, rate: 40 },
  { id: 3, axisId: 3, personId: 1, rate: 60 },

  // Donald Trump
  { id: 4, axisId: 1, personId: 2, rate: 40 },
  { id: 5, axisId: 2, personId: 2, rate: -60 },
  { id: 6, axisId: 3, personId: 2, rate: -80 },

  // Vladimir Putin
  { id: 7, axisId: 1, personId: 3, rate: -40 },
  { id: 8, axisId: 2, personId: 3, rate: -70 },
  { id: 9, axisId: 3, personId: 3, rate: -90 },

  // Emmanuel Macron
  { id: 10, axisId: 1, personId: 4, rate: 10 },
  { id: 11, axisId: 2, personId: 4, rate: 50 },
  { id: 12, axisId: 3, personId: 4, rate: 70 },

  // Elon Musk
  { id: 13, axisId: 1, personId: 5, rate: 80 },
  { id: 14, axisId: 2, personId: 5, rate: 30 },
  { id: 15, axisId: 3, personId: 5, rate: 50 },

  // Greta Thunberg
  { id: 16, axisId: 1, personId: 6, rate: -50 },
  { id: 17, axisId: 2, personId: 6, rate: 80 },
  { id: 18, axisId: 3, personId: 6, rate: 90 },

  // Xi Jinping
  { id: 19, axisId: 1, personId: 7, rate: -60 },
  { id: 20, axisId: 2, personId: 7, rate: -40 },
  { id: 21, axisId: 3, personId: 7, rate: -70 },

  // Эльвира Набиуллина
  { id: 22, axisId: 1, personId: 8, rate: 10 },
  { id: 23, axisId: 2, personId: 8, rate: 20 },
  { id: 24, axisId: 3, personId: 8, rate: 30 },

  // Marine Le Pen
  { id: 25, axisId: 1, personId: 9, rate: 20 },
  { id: 26, axisId: 2, personId: 9, rate: -50 },
  { id: 27, axisId: 3, personId: 9, rate: -60 },
];
