import type { Meta, StoryObj } from '@storybook/react';
import { Navbar } from './Navbar';

const meta: Meta<typeof Navbar> = {
  title: 'Organisms/Navbar',
  component: Navbar,
};

export default meta;
type Story = StoryObj<typeof Navbar>;

const sampleLinks = [
  { label: 'Home', href: '/' },
  { label: 'Components', href: '/components' },
  { label: 'Showcase', href: '/showcase' },
];

export const Default: Story = { args: { brand: 'Design System', links: sampleLinks, darkMode: false } };
export const DarkMode: Story = { args: { brand: 'Design System', links: sampleLinks, darkMode: true } };
export const NoLinks: Story = { args: { brand: 'DS' } };