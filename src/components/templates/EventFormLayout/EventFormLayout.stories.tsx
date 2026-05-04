import type { Meta, StoryObj } from '@storybook/react';
import { EventFormLayout } from './EventFormLayout';
import { Card, CardSection, CardSectionLabel } from '../../organisms/Card';
import { Button } from '../../atoms/Button';

const meta: Meta<typeof EventFormLayout> = {
  title: 'Templates/EventFormLayout',
  component: EventFormLayout,
};

export default meta;
type Story = StoryObj<typeof EventFormLayout>;

export const Default: Story = {
  args: {
    children: (
      <Card
        footer={<Button arrow>Continue</Button>}
      >
        <CardSection>
          <CardSectionLabel>EVENT CREATION</CardSectionLabel>
          <h2 className="font-headline text-card-title font-bold">Create an Availability Check</h2>
          <p className="font-body text-ui text-text-secondary">Sample event form layout.</p>
        </CardSection>
      </Card>
    ),
  },
};