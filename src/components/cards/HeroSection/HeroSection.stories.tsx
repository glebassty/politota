import type { Meta, StoryObj } from "@storybook/nextjs";
import { HeroSection } from "./HeroSection";

const meta: Meta<typeof HeroSection> = {
  title: "cards/HeroSection",
  component: HeroSection,
  tags: ["autodocs"],
  args: {
    text: "Nisi, sagittis aliquet sit rutrum. Nunc, id vestibulum quam ornare adipiscing. Pellentesque sed turpis nunc gravida pharetra, sit nec vivamus pharetra. Velit, dui, egestas nisi, elementum mattis mauris, magnis. Massa tortor nibh nulla condimentum imperdiet scelerisque... read more",
    src: "/images/placeholder.png",
    alt: "Image",
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    badgeProps: {
      time: "1 min ago",
      sourse: "RBK",
    },
  },
};

export default meta;
type Story = StoryObj<typeof HeroSection>;

export const Default: Story = {};
