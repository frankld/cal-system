import { render, screen } from '@testing-library/react';
import { InfoCard } from './InfoCard';

describe('InfoCard', () => {
  it('renders label, date, and subValue', () => {
    render(<InfoCard label="Upcoming" date="Jan 15" subValue="2 events" />);
    expect(screen.getByText('Upcoming')).toBeInTheDocument();
    expect(screen.getByText('Jan 15')).toBeInTheDocument();
    expect(screen.getByText('2 events')).toBeInTheDocument();
  });

  it('renders without subValue', () => {
    render(<InfoCard label="Next" date="Feb 1" />);
    expect(screen.getByText('Next')).toBeInTheDocument();
    expect(screen.getByText('Feb 1')).toBeInTheDocument();
  });
});