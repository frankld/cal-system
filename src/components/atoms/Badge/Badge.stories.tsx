import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from './Badge';

const meta: Meta<typeof Badge> = {
  title: 'Atoms/Badge',
  component: Badge,
  argTypes: {
    variant: { control: 'select', options: ['optional', 'info', 'success', 'error', 'warning'] },
    size: { control: 'select', options: ['sm', 'md'] },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Optional: Story = { args: { variant: 'optional', size: 'sm', children: 'Optional' } };
export const Info: Story = { args: { variant: 'info', size: 'sm', children: 'Info' } };
export const Success: Story = { args: { variant: 'success', size: 'sm', children: 'Success' } };
export const Error: Story = { args: { variant: 'error', size: 'sm', children: 'Error' } };
export const Warning: Story = { args: { variant: 'warning', size: 'sm', children: 'Warning' } };
export const SizeSmall: Story = { args: { variant: 'optional', size: 'sm', children: 'Small' } };
export const SizeMedium: Story = { args: { variant: 'optional', size: 'md', children: 'Medium' } };