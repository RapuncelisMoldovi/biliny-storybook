import type { Meta, StoryObj } from "@storybook/react-vite";
import { AuthCard } from "./auth-card";

const meta = {
  title: "Patterns/Auth card",
  component: AuthCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Login and registration card from `prototype/screens/auth.html`. One character per account, explicit validation messages, pending state, and demo-hero quick entry.",
      },
    },
  },
} satisfies Meta<typeof AuthCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Login: Story = {};

export const Register: Story = {
  args: { mode: "register", nickname: "Добромир" },
};

export const ValidationError: Story = {
  args: {
    mode: "register",
    nickname: "ab",
    error: "Никнейм должен содержать от 3 до 20 символов, а пароль — не короче 8 символов.",
  },
};

export const Pending: Story = {
  args: { mode: "login", nickname: "Ведагор", pending: true },
};
