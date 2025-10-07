import type { Result } from "@/types/results";

export const RESULTS:Result[]= [
  // === Экономическая ось ===
  {
    id: 1,
    axisId: 1,
    minRate: -100,
    maxRate: -51,
    title_en: "Strong Socialist Views",
    title_ru: "Сильные социалистические взгляды",
    description_en: "You strongly believe in state regulation of the economy, wealth redistribution, and extensive social programs. You see the government as a key player in ensuring equality and stability, even if it limits market freedom.",
    description_ru: "Вы твёрдо верите в государственное регулирование экономики, перераспределение богатства и развитые социальные программы. Вы считаете, что государство играет ключевую роль в обеспечении равенства и стабильности, даже если это ограничивает свободу рынка."
  },
  {
    id: 2,
    axisId: 1,
    minRate: -50,
    maxRate: -1,
    title_en: "Moderate Socialist Views",
    title_ru: "Умеренные социалистические взгляды",
    description_en: "You support a balanced economy where the state plays an active role in regulating markets and providing social safety nets, but you also recognize the importance of private enterprise.",
    description_ru: "Вы поддерживаете сбалансированную экономику, где государство активно регулирует рынки и обеспечивает социальную защиту, но при этом признаёте важность частного бизнеса."
  },
  {
    id: 3,
    axisId: 1,
    minRate: 1,
    maxRate: 50,
    title_en: "Moderate Libertarian Views",
    title_ru: "Умеренные либертарианские взгляды",
    description_en: "You believe in market freedom with limited state intervention, while still accepting some level of regulation to prevent crises and protect vulnerable groups.",
    description_ru: "Вы верите в свободу рынка при ограниченном вмешательстве государства, но допускаете определённый уровень регулирования для предотвращения кризисов и защиты уязвимых групп."
  },
  {
    id: 4,
    axisId: 1,
    minRate: 51,
    maxRate: 100,
    title_en: "Strong Libertarian Views",
    title_ru: "Сильные либертарианские взгляды",
    description_en: "You are a firm supporter of minimal government interference in the economy, low taxes, and free-market principles. You believe that individual initiative and competition drive progress.",
    description_ru: "Вы твёрдо поддерживаете минимальное вмешательство государства в экономику, низкие налоги и принципы свободного рынка. Вы считаете, что личная инициатива и конкуренция двигают прогресс."
  },

  // === Социальная ось ===
  {
    id: 5,
    axisId: 2,
    minRate: -100,
    maxRate: -51,
    title_en: "Strong Conservative Views",
    title_ru: "Сильные консервативные взгляды",
    description_en: "You prioritize traditional social norms, cultural heritage, and gradual change. You are skeptical of rapid social reforms and prefer stability over experimentation.",
    description_ru: "Вы отдаёте приоритет традиционным социальным нормам, культурному наследию и постепенным изменениям. Вы скептически относитесь к быстрым социальным реформам и предпочитаете стабильность экспериментам."
  },
  {
    id: 6,
    axisId: 2,
    minRate: -50,
    maxRate: -1,
    title_en: "Moderate Conservative Views",
    title_ru: "Умеренные консервативные взгляды",
    description_en: "You value tradition but are open to some reforms. You believe that change should be careful and respect cultural roots.",
    description_ru: "Вы цените традиции, но открыты к некоторым реформам. Считаете, что изменения должны быть осторожными и учитывать культурные корни."
  },
  {
    id: 7,
    axisId: 2,
    minRate: 1,
    maxRate: 50,
    title_en: "Moderate Progressive Views",
    title_ru: "Умеренные прогрессивные взгляды",
    description_en: "You support social reforms and equal rights while respecting some traditional values. You aim for a balance between freedom and stability.",
    description_ru: "Вы поддерживаете социальные реформы и равные права, при этом уважая некоторые традиционные ценности. Стремитесь к балансу между свободой и стабильностью."
  },
  {
    id: 8,
    axisId: 2,
    minRate: 51,
    maxRate: 100,
    title_en: "Strong Progressive Views",
    title_ru: "Сильные прогрессивные взгляды",
    description_en: "You believe in rapid social change, equality for all groups, and personal freedom as a foundation for a just society.",
    description_ru: "Вы верите в быстрые социальные изменения, равенство для всех групп и личную свободу как основу справедливого общества."
  },

  // === Геополитическая ось ===
  {
    id: 9,
    axisId: 3,
    minRate: -100,
    maxRate: -51,
    title_en: "Strong Nationalist Views",
    title_ru: "Сильные националистические взгляды",
    description_en: "You prioritize your country's sovereignty, cultural preservation, and border security over international cooperation.",
    description_ru: "Вы ставите на первое место суверенитет своей страны, сохранение культуры и защиту границ, нежели международное сотрудничество."
  },
  {
    id: 10,
    axisId: 3,
    minRate: -50,
    maxRate: -1,
    title_en: "Moderate Nationalist Views",
    title_ru: "Умеренные националистические взгляды",
    description_en: "You value national sovereignty but are open to international collaboration when it benefits your country.",
    description_ru: "Вы цените национальный суверенитет, но открыты к международному сотрудничеству, если это выгодно вашей стране."
  },
  {
    id: 11,
    axisId: 3,
    minRate: 1,
    maxRate: 50,
    title_en: "Moderate Globalist Views",
    title_ru: "Умеренные глобалистские взгляды",
    description_en: "You support international cooperation and open borders while recognizing the need to protect your country's core interests.",
    description_ru: "Вы поддерживаете международное сотрудничество и открытые границы, при этом признаёте необходимость защищать ключевые интересы своей страны."
  },
  {
    id: 12,
    axisId: 3,
    minRate: 51,
    maxRate: 100,
    title_en: "Strong Globalist Views",
    title_ru: "Сильные глобалистские взгляды",
    description_en: "You see your country as part of a global community, valuing open borders, global governance, and collective problem-solving.",
    description_ru: "Вы видите свою страну как часть мирового сообщества, цените открытые границы, глобальное управление и совместное решение проблем."
  }
];
