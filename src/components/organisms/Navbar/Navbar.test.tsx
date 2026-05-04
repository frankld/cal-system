import { render, screen, fireEvent } from '@testing-library/react';
import { Navbar } from './Navbar';

describe('Navbar', () => {
  it('renders brand name', () => {
    render(<Navbar />);
    expect(screen.getByText('Design System')).toBeInTheDocument();
  });

  it('renders nav links', () => {
    const links = [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
    ];
    render(<Navbar links={links} />);
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
  });

  it('renders dark mode toggle button', () => {
    render(<Navbar />);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('calls onToggleDarkMode when toggle clicked', () => {
    const onToggle = jest.fn();
    render(<Navbar onToggleDarkMode={onToggle} />);
    fireEvent.click(screen.getByRole('button'));
    expect(onToggle).toHaveBeenCalled();
  });

  it('shows sun icon in dark mode', () => {
    render(<Navbar darkMode />);
    expect(screen.getByRole('button')).toHaveTextContent('☀ Light');
  });

  it('shows moon icon in light mode', () => {
    render(<Navbar darkMode={false} />);
    expect(screen.getByRole('button')).toHaveTextContent('☾ Dark');
  });
});