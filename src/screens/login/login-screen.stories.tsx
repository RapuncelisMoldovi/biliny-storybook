import type { Meta, StoryObj } from "@storybook/react-vite";
import { LoginScreen } from "./login-screen";

const meta = {
  title: "Screens/Вход",
  component: LoginScreen,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen", screen: true, docs: { description: { component: "The first screen. One form, one action; the error appears in place and keeps focus." } } },
  args: {},
} satisfies Meta<typeof LoginScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {};

export const WrongPassword: Story = { args: { error: "Неверное имя или пароль." } };

export const Pending: Story = { args: { pending: true } };
