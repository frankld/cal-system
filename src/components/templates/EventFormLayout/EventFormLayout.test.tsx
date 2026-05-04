import { render, screen } from '@testing-library/react';
import { EventFormLayout } from './EventFormLayout';

describe('EventFormLayout', () => {
  it('renders children', () => {
    render(<EventFormLayout><p>Content here</p></EventFormLayout>);
    expect(screen.getByText('Content here')).toBeInTheDocument();
  });

  it('has the dark purple background class', () => {
    const { container } = render(<EventFormLayout><p>Test</p></EventFormLayout>);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.className).toContain('bg-brand-purple-dark');
  });
});