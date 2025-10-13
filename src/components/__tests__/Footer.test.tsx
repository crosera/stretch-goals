import { render, screen } from '@testing-library/react';
import { Footer } from '../Footer';

describe('Footer', () => {
  it('renders copyright notice with current year', () => {
    render(<Footer />);
    const currentYear = new Date().getFullYear();
    expect(screen.getByText(new RegExp(`© ${currentYear} Mitt Manifesters Martial Arts`))).toBeInTheDocument();
  });

  it('renders attribution text', () => {
    render(<Footer />);
    expect(screen.getByText(/App developed by/)).toBeInTheDocument();
    expect(screen.getByText('CorvusTech')).toBeInTheDocument();
  });

  it('renders social media links', () => {
    render(<Footer />);
    const githubLink = screen.getByLabelText('GitHub');
    const linkedinLink = screen.getByLabelText('LinkedIn');
    
    expect(githubLink).toHaveAttribute('href', 'https://github.com/crosera');
    expect(linkedinLink).toHaveAttribute('href', 'https://www.linkedin.com/in/chris-rosera-a85b12a0');
  });
});