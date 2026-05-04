import type { Meta, StoryObj } from '@storybook/react';
import { AvatarSelect } from './AvatarSelect';

const sampleOptions = [
  { id: '1', initials: 'AB', label: 'Alice' },
  { id: '2', initials: 'CD', label: 'Bob' },
  { id: '3', initials: 'EF', label: 'Carol' },
  { id: '4', src: 'https://i.pravatar.cc/150?img=10', label: 'Dana' },
];

const meta: Meta<typeof AvatarSelect> = {
  title: 'Molecules/AvatarSelect',
  component: AvatarSelect,
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};

export default meta;
type Story = StoryObj<typeof AvatarSelect>;

export const Default: Story = { args: { options: sampleOptions, selectedId: '1' } };
export const NoSelection: Story = { args: { options: sampleOptions } };
export const SmallSize: Story = { args: { options: sampleOptions, size: 'sm' } };
export const LargeSize: Story = { args: { options: sampleOptions, size: 'lg' } };