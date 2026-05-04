import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from './Textarea';

const meta: Meta<typeof Textarea> = {
  title: 'Atoms/Textarea',
  component: Textarea,
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    error: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = { args: { placeholder: 'Write something...' } };
export const WithLabel: Story = { args: { label: 'Description', placeholder: 'Tell us about yourself...' } };
export const WithError: Story = { args: { label: 'Bio', error: 'Maximum 200 characters', placeholder: 'Write here...' } };
export const Disabled: Story = { args: { label: 'Bio', disabled: true } };