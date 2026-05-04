import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from './Avatar';

const meta: Meta<typeof Avatar> = {
  title: 'Atoms/Avatar',
  component: Avatar,
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    initials: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const Initials: Story = { args: { initials: 'AB', size: 'md' } };
export const Small: Story = { args: { initials: 'SM', size: 'sm' } };
export const Medium: Story = { args: { initials: 'MD', size: 'md' } };
export const Large: Story = { args: { initials: 'LG', size: 'lg' } };
export const WithImage: Story = { args: { src: 'https://i.pravatar.cc/150?img=32', alt: 'User avatar', size: 'md' } };