import type { Meta, StoryObj } from "@storybook/nextjs";
import { CardImage } from "./CardImage";

const meta: Meta<typeof CardImage> = {
  title: "cards/CardImage",
  component: CardImage,
  tags: ["autodocs"],
  args: {
    src: "/images/placeholder.png",
    alt: "Image ",
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    badgeProps: {
      time: "10 min ago",
      sourse: "Source Name",
    },
  },
};

export default meta;
type Story = StoryObj<typeof CardImage>;

export const Default: Story = {};
