import type { Meta, StoryObj } from '@storybook/react';
import { UserNameInput } from './UserNameInput';

const meta: Meta<typeof UserNameInput> = {
  title: 'Molecules/UserNameInput',
  component: UserNameInput,
};

export default meta;
type Story = StoryObj<typeof UserNameInput>;

export const Default: Story = { args: { avatarInitials: 'JD', placeholder: 'Enter your name' } };
export const WithImage: Story = { args: { avatarSrc: 'https://i.pravatar.cc/150?img=32', placeholder: 'Enter your name' } };
export const Empty: Story = { args: {} };