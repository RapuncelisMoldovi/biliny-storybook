import type { Meta, StoryObj } from "@storybook/react-vite";
import { RegisterScreen } from "./register-screen";

const meta = {
  title: "Screens/Регистрация",
  component: RegisterScreen,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen", screen: true, docs: { description: { component: "Registration. The taken-nickname error is inline and keeps the field focusable." } } },
  args: {},
} satisfies Meta<typeof RegisterScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {};

export const NicknameTaken: Story = { args: { taken: true } };
