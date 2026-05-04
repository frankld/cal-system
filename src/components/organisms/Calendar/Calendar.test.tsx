import { render, screen, fireEvent } from '@testing-library/react';
import { Calendar } from './Calendar';

describe('Calendar', () => {
  it('renders month and year', () => {
    render(<Calendar initialMonth={new Date(2024, 0, 1)} />);
    expect(screen.getByText('January 2024')).toBeInTheDocument();
  });

  it('renders weekday headers', () => {
    render(<Calendar />);
    expect(screen.getByText('S')).toBeInTheDocument();
  });

  it('navigates to next month', () => {
    render(<Calendar initialMonth={new Date(2024, 0, 1)} />);
    fireEvent.click(screen.getByLabelText('Next month'));
    expect(screen.getByText('February 2024')).toBeInTheDocument();
  });

  it('navigates to previous month', () => {
    render(<Calendar initialMonth={new Date(2024, 0, 1)} />);
    fireEvent.click(screen.getByLabelText('Previous month'));
    expect(screen.getByText('December 2023')).toBeInTheDocument();
  });

  it('renders two-up when twoUp is true', () => {
    render(<Calendar initialMonth={new Date(2024, 0, 1)} twoUp />);
    expect(screen.getByText('January 2024')).toBeInTheDocument();
    expect(screen.getByText('February 2024')).toBeInTheDocument();
  });
});