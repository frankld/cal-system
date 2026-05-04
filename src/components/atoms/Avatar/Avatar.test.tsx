import { render, screen } from '@testing-library/react';
import { Avatar } from './Avatar';

describe('Avatar', () => {
  it('renders initials', () => {
    render(<Avatar initials="AB" />);
    expect(screen.getByText('AB')).toBeInTheDocument();
  });

  it('defaults to md size', () => {
    const { container } = render(<Avatar initials="AB" />);
    const avatar = container.firstChild as HTMLElement;
    expect(avatar.className).toContain('w-10');
  });

  it('renders sm size', () => {
    const { container } = render(<Avatar initials="AB" size="sm" />);
    const avatar = container.firstChild as HTMLElement;
    expect(avatar.className).toContain('w-8');
  });

  it('renders lg size', () => {
    const { container } = render(<Avatar initials="AB" size="lg" />);
    const avatar = container.firstChild as HTMLElement;
    expect(avatar.className).toContain('w-14');
  });

  it('renders an image when src is provided', () => {
    render(<Avatar src="/test.jpg" alt="Test user" />);
    const img = screen.getByRole('img');
    expect(img).toHaveAttribute('src', '/test.jpg');
  });
});