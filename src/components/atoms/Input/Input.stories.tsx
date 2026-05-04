import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  title: 'Atoms/Input',
  component: Input,
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    error: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = { args: { placeholder: 'Enter text...' } };
export const WithLabel: Story = { args: { label: 'Email Address', placeholder: 'you@example.com' } };
export const WithError: Story = { args: { label: 'Email', error: 'This field is required', placeholder: 'you@example.com' } };
export const Disabled: Story = { args: { label: 'Email', disabled: true, placeholder: 'you@example.com' } };