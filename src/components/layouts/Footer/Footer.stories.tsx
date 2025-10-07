import type { Meta, StoryObj } from "@storybook/nextjs";
import { Footer } from "./Footer";

const meta: Meta<typeof Footer> = {
  title: "layouts/Footer",
  component: Footer,
  tags: ["autodocs"],
  args: {},
};

export default meta;
type Story = StoryObj<typeof Footer>;

export const Default: Story = {};
