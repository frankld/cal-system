import type { Meta, StoryObj } from '@storybook/react';
import { Calendar } from './Calendar';

const meta: Meta<typeof Calendar> = {
  title: 'Organisms/Calendar',
  component: Calendar,
};

export default meta;
type Story = StoryObj<typeof Calendar>;

export const SingleMonth: Story = {
  args: { initialMonth: new Date(2024, 5, 1) },
};

export const TwoUp: Story = {
  args: { initialMonth: new Date(2024, 5, 1), twoUp: true },
};

export const SelectedDate: Story = {
  args: { initialMonth: new Date(2024, 5, 1), selectedDate: new Date(2024, 5, 15) },
};