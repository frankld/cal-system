import { render, screen } from '@testing-library/react';
import { Label } from './Label';

describe('Label', () => {
  it('renders children', () => {
    render(<Label>Email Address</Label>);
    expect(screen.getByText('Email Address')).toBeInTheDocument();
  });

  it('applies font-body class', () => {
    render(<Label>Test</Label>);
    const label = screen.getByText('Test');
    expect(label.className).toContain('font-body');
  });
});