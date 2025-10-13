import Link from 'next/link';

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16">
          {/* Left-aligned content */}
          <div className="flex items-center space-x-8">
            {/* Logo and Title */}
            <Link 
              href="/" 
              className="flex items-center space-x-3 text-gray-800 hover:text-gray-600"
            >
              <span className="text-2xl">🎯</span>
              <span className="font-bold text-xl">Stretch Goals</span>
            </Link>

            {/* Navigation Links */}
            <nav className="hidden md:flex space-x-8">
              <Link
                href="/stretches"
                className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
              >
                Browse Stretches
              </Link>
              <Link
                href="/stretch-plan"
                className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
              >
                Stretch Plan
              </Link>
            </nav>
          </div>

          {/* Right-aligned Contact Button */}
          <div className="flex items-center ml-auto">
            <a
              href="mailto:coachboone@mittmanifester.com"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}