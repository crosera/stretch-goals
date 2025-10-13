'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Footer } from './Footer';
import { Header } from './Header';

interface SidebarProps {
  children: React.ReactNode;
}

export function Sidebar({ children }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100';
  };

  const navItems = [
    { path: '/', label: 'Home', icon: '🏠' },
    { path: '/stretches', label: 'Stretches', icon: '🧘' },
    { path: '/stretch-plan', label: 'Stretch Plan', icon: '📋' },
  ];

  return (
    <div className="flex h-screen flex-col">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 bg-white border-r border-gray-200 px-3 py-4 flex flex-col">
          <nav className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center px-4 py-2 text-sm font-medium rounded-md ${isActive(item.path)}`}
              >
                <span className="mr-3">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Main content */}
        <div className="flex-1 overflow-auto flex flex-col">
          <div className="flex-1">
            {children}
          </div>
          <Footer />
        </div>
      </div>
    </div>
  );
}