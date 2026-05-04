import { render, screen, fireEvent } from '@testing-library/react';
import { AvatarSelect } from './AvatarSelect';

const mockOptions = [
  { id: 'a', initials: 'AB', label: 'Alice' },
  { id: 'b', initials: 'CD', label: 'Bob' },
  { id: 'c', initials: 'EF', label: 'Carol' },
];

describe('AvatarSelect', () => {
  it('renders all options', () => {
    render(<AvatarSelect options={mockOptions} />);
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Bob')).toBeInTheDocument();
    expect(screen.getByText('Carol')).toBeInTheDocument();
  });

  it('highlights selected option', () => {
    render(<AvatarSelect options={mockOptions} selectedId="b" />);
    const bobButton = screen.getByRole('button', { name: /Bob/i });
    expect(bobButton).toHaveAttribute('aria-pressed', 'true');
  });

  it('calls onSelect when an option is clicked', () => {
    const onSelect = jest.fn();
    render(<AvatarSelect options={mockOptions} onSelect={onSelect} />);
    fireEvent.click(screen.getByRole('button', { name: /Alice/i }));
    expect(onSelect).toHaveBeenCalledWith('a');
  });
});