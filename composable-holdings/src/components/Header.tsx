import { useState } from 'react';
import Link from 'next/link';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

const navigation = [
  { name: 'Vision', href: '#vision' },
  { name: 'Platform', href: '#platform' },
  { name: 'Studios', href: '#studios' },
  { name: 'Domains', href: '#domains' },
  { name: 'About', href: '#about' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-carbon border-b border-slate">
      <nav className="container mx-auto px-4 py-4" aria-label="Global">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center
          ">
            <Link href="/" className="flex items-center group">
              <span className="text-xl font-semibold text-primary-text group-hover:opacity-80 transition-opacity">
                Composable
              </span>
              <span className="text-xl font-light text-secondary-text ml-1 group-hover:opacity-80 transition-opacity">
                Holdings
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-secondary-text hover:text-primary-text text-sm font-medium transition-colors"
              >
                {item.name}
              </a>
            ))}
            <a
              href="#contact"
              className="ml-6 px-4 py-2 border border-teal text-teal text-sm font-medium hover:bg-graphite transition-colors"
            >
              Contact
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden
          ">
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 text-secondary-text hover:text-primary-text focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-graphite border-t border-slate mt-4 py-4">
            <div className="px-2 space-y-1">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2 text-base text-secondary-text hover:bg-slate hover:bg-opacity-20 rounded"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <a
                href="#contact"
                className="block w-full text-left px-3 py-2 text-base text-teal hover:bg-slate hover:bg-opacity-20 rounded"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
