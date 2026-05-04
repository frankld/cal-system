import type { Meta, StoryObj } from '@storybook/react';
import { FormGroup } from './FormGroup';

const meta: Meta<typeof FormGroup> = {
  title: 'Molecules/FormGroup',
  component: FormGroup,
  argTypes: {
    label: { control: 'text' },
    optional: { control: 'boolean' },
    error: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof FormGroup>;

export const Default: Story = { args: { label: 'Email Address' } };
export const Optional: Story = { args: { label: 'Phone Number', optional: true } };
export const WithError: Story = { args: { label: 'Username', error: 'Already taken' } };
export const OptionalWithError: Story = { args: { label: 'Nickname', optional: true, error: 'Invalid characters' } };