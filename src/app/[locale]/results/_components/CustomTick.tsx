import type { Props as TextProps } from "recharts/types/component/Text";
import type { TickItem } from "recharts/types/util/types";

type CustomTickProps = TextProps & {
  payload: TickItem;
  x: number;
  y: number;
  cx: number;
  cy: number;
};

export const CustomTick = ({ payload, x, y }: CustomTickProps) => {
  const words = String(payload?.value ?? "").split(" ");

  let abbreviation = "";
  if (words.length === 1 && words[0]) {
    abbreviation = words[0].charAt(0).toUpperCase();
  } else if (words.length >= 2) {
    abbreviation = words.map((word) => word?.charAt(0).toUpperCase()).join("");
  }

  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fill="var(--muted-foreground)"
      fontSize={10}
      fontWeight={600}
    >
      {abbreviation}
    </text>
  );
};
