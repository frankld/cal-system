import { render, screen } from '@testing-library/react';
import { FormGroup } from './FormGroup';

describe('FormGroup', () => {
  it('renders label', () => {
    render(<FormGroup label="Email" />);
    expect(screen.getByText('Email')).toBeInTheDocument();
  });

  it('shows optional badge', () => {
    render(<FormGroup label="Phone" optional />);
    expect(screen.getByText('Optional')).toBeInTheDocument();
  });

  it('does not show optional badge by default', () => {
    render(<FormGroup label="Name" />);
    expect(screen.queryByText('Optional')).not.toBeInTheDocument();
  });

  it('renders custom children', () => {
    render(<FormGroup label="Custom">{<span>Custom child</span>}</FormGroup>);
    expect(screen.getByText('Custom child')).toBeInTheDocument();
  });
});