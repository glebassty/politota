export type Question = {
  id: number;
  axisId: number;
  text_en: string;
  text_ru: string;
  pairId: number | null;
  description_en: string;
  description_ru: string;
  position: "left" | "right";
};


export type Axis = {
  id: number;
  shortName_ru: string;
  shortName_en: string;
  name_en: string ,
  name_ru: string ,
  description_en: string ,
  description_ru: string ,
};
