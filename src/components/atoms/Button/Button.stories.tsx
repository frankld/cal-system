import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Atoms/Button',
  component: Button,
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    arrow: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = { args: { variant: 'primary', size: 'md', children: 'Primary Button' } };
export const Secondary: Story = { args: { variant: 'secondary', size: 'md', children: 'Secondary Button' } };
export const Ghost: Story = { args: { variant: 'ghost', size: 'md', children: 'Ghost Button' } };
export const Small: Story = { args: { variant: 'primary', size: 'sm', children: 'Small' } };
export const Medium: Story = { args: { variant: 'primary', size: 'md', children: 'Medium' } };
export const Large: Story = { args: { variant: 'primary', size: 'lg', children: 'Large' } };
export const WithArrow: Story = { args: { variant: 'primary', size: 'md', arrow: true, children: 'Continue' } };
export const Disabled: Story = { args: { variant: 'primary', size: 'md', disabled: true, children: 'Disabled' } };