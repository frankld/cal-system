import type { Meta, StoryObj } from '@storybook/react';
import { DateRangeInput } from './DateRangeInput';

const meta: Meta<typeof DateRangeInput> = {
  title: 'Molecules/DateRangeInput',
  component: DateRangeInput,
};

export default meta;
type Story = StoryObj<typeof DateRangeInput>;

export const Default: Story = { args: {} };
export const WithValues: Story = { args: { startValue: '2024-01-15', endValue: '2024-01-20' } };
export const CustomLabels: Story = { args: { startLabel: 'From', endLabel: 'To' } };