import type { Meta, StoryObj } from '@storybook/react';
import { Card, CardSection, CardSectionLabel } from './Card';
import { Button } from '../../atoms/Button';

const meta: Meta<typeof Card> = {
  title: 'Organisms/Card',
  component: Card,
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    children: (
      <>
        <CardSectionLabel>EVENT CREATION</CardSectionLabel>
        <h2 className="font-headline text-card-title font-bold">Create an Availability Check</h2>
        <p className="font-body text-ui text-text-secondary">Fill out the details below to check availability.</p>
      </>
    ),
  },
};

export const WithFooter: Story = {
  args: {
    children: (
      <>
        <CardSectionLabel>EVENT CREATION</CardSectionLabel>
        <h2 className="font-headline text-card-title font-bold">Create an Availability Check</h2>
      </>
    ),
    footer: (
      <>
        <span className="font-body text-ui text-text-secondary">All fields required</span>
        <Button arrow>Continue</Button>
      </>
    ),
  },
};

export const WithSections: Story = {
  args: {
    children: (
      <>
        <CardSection>
          <CardSectionLabel>SECTION ONE</CardSectionLabel>
          <p className="font-body text-body">First section content</p>
        </CardSection>
        <CardSection>
          <CardSectionLabel>SECTION TWO</CardSectionLabel>
          <p className="font-body text-body">Second section content</p>
        </CardSection>
      </>
    ),
    footer: <Button arrow>Submit</Button>,
  },
};