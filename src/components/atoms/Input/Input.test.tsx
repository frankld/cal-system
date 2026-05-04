import { render, screen } from '@testing-library/react';
import { Input } from './Input';

describe('Input', () => {
  it('renders an input', () => {
    render(<Input placeholder="Enter text" />);
    expect(screen.getByPlaceholderText('Enter text')).toBeInTheDocument();
  });

  it('renders a label', () => {
    render(<Input label="Email" />);
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
  });

  it('renders error message', () => {
    render(<Input error="Required" label="Field" />);
    expect(screen.getByText('Required')).toBeInTheDocument();
  });

  it('applies error border when error is present', () => {
    render(<Input error="Required" />);
    const input = screen.getByRole('textbox');
    expect(input.className).toContain('border-feedback-error');
  });
});