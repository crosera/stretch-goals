import { render, screen } from '@testing-library/react';
import { Sidebar } from '../Sidebar';

// Mock usePathname hook
jest.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

describe('Sidebar', () => {
  it('renders navigation items', () => {
    render(
      <Sidebar>
        <div>Test content</div>
      </Sidebar>
    );

    expect(screen.getByText('Home', { selector: 'a' })).toBeInTheDocument();
    expect(screen.getByText('Stretches', { selector: 'a' })).toBeInTheDocument();
    expect(screen.getAllByText('Stretch Plan')[0]).toBeInTheDocument();
  });

  it('renders children content', () => {
    render(
      <Sidebar>
        <div>Test content</div>
      </Sidebar>
    );

    expect(screen.getByText('Test content')).toBeInTheDocument();
  });

  it('applies active class to current path', () => {
    render(
      <Sidebar>
        <div>Test content</div>
      </Sidebar>
    );

    const homeLink = screen.getByText('Home').closest('a');
    expect(homeLink).toHaveClass('bg-blue-100', 'text-blue-700');
  });
});