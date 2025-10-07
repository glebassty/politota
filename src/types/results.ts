export type Answer = {
  questionId: number;
  axisId: number;
  value: number;
}

export type Person = {
  id: number;
  name_en: string;
  name_ru: string;
};

export type PersonResult = {
  id: number;
  axisId: number;
  personId: number;
  rate: number;
};


export type ChartDataItem = {
  axis: string;
  you: number;
  person?: number;
};

export type TextResultItem = {
  axisName: string;
  rate: number;
  title: string;
  description: string;
  axisShortName: string
};

export type  Result = {
  id: number;
  axisId: number;
  minRate: number;
  maxRate: number;
  title_en : string;
  title_ru : string;
  description_en : string;
  description_ru : string;
}

