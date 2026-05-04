import type { Meta, StoryObj } from '@storybook/react';
import { InfoCard } from './InfoCard';

const meta: Meta<typeof InfoCard> = {
  title: 'Molecules/InfoCard',
  component: InfoCard,
};

export default meta;
type Story = StoryObj<typeof InfoCard>;

export const Default: Story = { args: { label: 'Upcoming', date: 'Jan 15', subValue: '2 events' } };
export const NoSubValue: Story = { args: { label: 'Next', date: 'Feb 28' } };
export const PastDate: Story = { args: { label: 'Past', date: 'Dec 3', subValue: '5 events' } };