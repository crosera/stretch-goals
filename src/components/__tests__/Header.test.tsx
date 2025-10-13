import { render, screen } from '@testing-library/react';
import { Header } from '../Header';

// Mock usePathname hook
jest.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

describe('Header', () => {
  it('renders the logo and title', () => {
    render(<Header />);
    expect(screen.getByText('🎯')).toBeInTheDocument();
    expect(screen.getByText('Stretch Goals')).toBeInTheDocument();
  });

  it('renders navigation links', () => {
    render(<Header />);
    expect(screen.getByText('Browse Stretches')).toBeInTheDocument();
    expect(screen.getByText('Stretch Plan')).toBeInTheDocument();
  });

  it('renders contact button with correct email', () => {
    render(<Header />);
    const contactButton = screen.getByText('Contact Us');
    expect(contactButton).toBeInTheDocument();
    expect(contactButton.closest('a')).toHaveAttribute('href', 'mailto:coachboone@mittmanifester.com');
  });
});