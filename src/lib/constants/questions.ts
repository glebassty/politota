import type { Question } from "@/types/quiz";

export const QUESTIONS: Question[] = [
  // === Экономическая ось (Социализм ↔ Либертарианство) ===
  {
    id: 1,
    axisId: 1,
    pairId: 1,
    position: "left",
    text_en: "The government should control the prices of basic goods.",
    text_ru: "Государство должно контролировать цены на базовые товары.",
    description_en: "State regulation of prices is a socialist-leaning policy.",
    description_ru: "Государственное регулирование цен — социалистическая мера."
  },
  {
    id: 2,
    axisId: 1,
    pairId: 1,
    position: "left",
    text_en: "The state should provide subsidies for low-income citizens.",
    text_ru: "Государство должно предоставлять субсидии малообеспеченным гражданам.",
    description_en: "Social subsidies reflect socialist economic principles.",
    description_ru: "Социальные субсидии отражают принципы социализма."
  },
  {
    id: 3,
    axisId: 1,
    pairId: null,
    position: "right",
    text_en: "Lower taxes lead to a stronger economy.",
    text_ru: "Чем ниже налоги, тем сильнее экономика.",
    description_en: "Low taxes are associated with libertarian economic policy.",
    description_ru: "Низкие налоги соответствуют либертарианской экономике."
  },
  {
    id: 4,
    axisId: 1,
    pairId: null,
    position: "right",
    text_en: "Entrepreneurs should have full freedom in their business decisions.",
    text_ru: "Предприниматели должны иметь полную свободу в своих бизнес-решениях.",
    description_en: "Economic freedom is a key principle of libertarianism.",
    description_ru: "Экономическая свобода — ключевой принцип либертарианства."
  },

  // === Социальная ось (Консерватизм ↔ Прогрессивизм) ===
  {
    id: 5,
    axisId: 2,
    pairId: 2,
    position: "left",
    text_en: "Marriage should be only between a man and a woman.",
    text_ru: "Брак должен быть только между мужчиной и женщиной.",
    description_en: "This statement supports conservative social values.",
    description_ru: "Это утверждение отражает консервативные ценности."
  },
  {
    id: 6,
    axisId: 2,
    pairId: 2,
    position: "left",
    text_en: "Changes in traditional values harm society.",
    text_ru: "Изменения в традиционных ценностях вредят обществу.",
    description_en: "This reflects a conservative view on cultural change.",
    description_ru: "Это отражает консервативный взгляд на культурные изменения."
  },
  {
    id: 7,
    axisId: 2,
    pairId: null,
    position: "right",
    text_en: "Society should actively fight discrimination against all minorities.",
    text_ru: "Общество должно активно бороться с дискриминацией всех меньшинств.",
    description_en: "Support for minority rights is a progressive value.",
    description_ru: "Поддержка прав меньшинств — прогрессивная ценность."
  },
  {
    id: 8,
    axisId: 2,
    pairId: null,
    position: "right",
    text_en: "People should have the right to live as they want if it harms no one.",
    text_ru: "Люди должны иметь право жить так, как хотят, если это никому не вредит.",
    description_en: "Personal freedom is a progressive social value.",
    description_ru: "Личная свобода — прогрессивная социальная ценность."
  },

  // === Геополитическая ось (Национализм ↔ Глобализм) ===
  {
    id: 9,
    axisId: 3,
    pairId: 3,
    position: "left",
    text_en: "The interests of my country should always come first.",
    text_ru: "Интересы моей страны всегда должны быть на первом месте.",
    description_en: "This is a nationalist geopolitical stance.",
    description_ru: "Это националистическая геополитическая позиция."
  },
  {
    id: 10,
    axisId: 3,
    pairId: 3,
    position: "left",
    text_en: "Immigration weakens the culture and economy of a country.",
    text_ru: "Иммиграция ослабляет культуру и экономику страны.",
    description_en: "This statement aligns with nationalist ideas.",
    description_ru: "Это утверждение соответствует националистическим идеям."
  },
  {
    id: 11,
    axisId: 3,
    pairId: null,
    position: "right",
    text_en: "Global cooperation is essential to solving major problems.",
    text_ru: "Мировое сотрудничество необходимо для решения крупных проблем.",
    description_en: "This reflects a globalist worldview.",
    description_ru: "Это отражает глобалистское мировоззрение."
  },
  {
    id: 12,
    axisId: 3,
    pairId: null,
    position: "right",
    text_en: "Open borders benefit a country's development.",
    text_ru: "Открытые границы способствуют развитию страны.",
    description_en: "Open borders are part of a globalist approach.",
    description_ru: "Открытые границы — элемент глобалистского подхода."
  }
];
