import { render, screen } from '@testing-library/react';
import { UserNameInput } from './UserNameInput';

describe('UserNameInput', () => {
  it('renders label and input', () => {
    render(<UserNameInput />);
    expect(screen.getByLabelText('Your name')).toBeInTheDocument();
  });

  it('renders avatar initials', () => {
    render(<UserNameInput avatarInitials="JD" />);
    expect(screen.getByText('JD')).toBeInTheDocument();
  });

  it('renders custom placeholder', () => {
    render(<UserNameInput placeholder="Type here" />);
    expect(screen.getByPlaceholderText('Type here')).toBeInTheDocument();
  });
});