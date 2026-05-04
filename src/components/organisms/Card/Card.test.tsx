import { render, screen } from '@testing-library/react';
import { Card, CardSection, CardSectionLabel } from './Card';

describe('Card', () => {
  it('renders children', () => {
    render(<Card>Card content</Card>);
    expect(screen.getByText('Card content')).toBeInTheDocument();
  });

  it('renders footer', () => {
    render(<Card footer={<span>Footer</span>}>Content</Card>);
    expect(screen.getByText('Footer')).toBeInTheDocument();
  });

  it('does not render footer when not provided', () => {
    const { container } = render(<Card>Content</Card>);
    expect(container.querySelector('.border-t')).toBeNull();
  });
});

describe('CardSection', () => {
  it('renders children', () => {
    render(<CardSection>Section</CardSection>);
    expect(screen.getByText('Section')).toBeInTheDocument();
  });
});

describe('CardSectionLabel', () => {
  it('renders label text', () => {
    render(<CardSectionLabel>EVENT CREATION</CardSectionLabel>);
    expect(screen.getByText('EVENT CREATION')).toBeInTheDocument();
  });
});