import type { Meta, StoryObj } from "@storybook/nextjs";
import { Copyright } from "./Copyright";

const meta: Meta<typeof Copyright> = {
  title: "ui/Copyright",
  component: Copyright,
  tags: ["autodocs"],
  args: {},
};

export default meta;
type Story = StoryObj<typeof Copyright>;

export const Default: Story = {};
