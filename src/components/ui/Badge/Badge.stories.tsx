import type { Meta, StoryObj } from "@storybook/nextjs";
import { Badge } from "./Badge";

const meta: Meta<typeof Badge> = {
  title: "ui/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: {
    sourse: "CNN Indonesia",
    time: "2 Hours Ago",
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {};
