import { render, screen } from '@testing-library/react';
import { DateRangeInput } from './DateRangeInput';

describe('DateRangeInput', () => {
  it('renders start and end labels', () => {
    render(<DateRangeInput />);
    expect(screen.getByText('Start')).toBeInTheDocument();
    expect(screen.getByText('End')).toBeInTheDocument();
  });

  it('renders em dash separator', () => {
    render(<DateRangeInput />);
    expect(screen.getByText('—')).toBeInTheDocument();
  });

  it('renders custom labels', () => {
    render(<DateRangeInput startLabel="From" endLabel="To" />);
    expect(screen.getByText('From')).toBeInTheDocument();
    expect(screen.getByText('To')).toBeInTheDocument();
  });
});