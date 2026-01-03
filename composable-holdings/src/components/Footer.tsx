import Link from 'next/link';
import { EnvelopeIcon, MapPinIcon, PhoneIcon } from '@heroicons/react/24/outline';

const currentYear = new Date().getFullYear();

const navigation = {
  main: [
    { name: 'Vision', href: '#vision' },
    { name: 'Platform', href: '#platform' },
    { name: 'Studios', href: '#studios' },
    { name: 'Domains', href: '#domains' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ],
  legal: [
    { name: 'Privacy', href: '#' },
    { name: 'Terms', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-graphite border-t border-slate">
      <div className="container mx-auto px-4 py-16">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Company info */}
          <div className="md:col-span-2">
            <h3 className="text-xl font-semibold text-primary-text mb-4">
              Composable Holdings
            </h3>
            <p className="text-secondary-text text-sm leading-relaxed max-w-md">
              Building the next generation of enterprise platforms through semantic modeling, 
              domain-specific languages, and AI-assisted compilation.
            </p>
            
            <div className="mt-8 space-y-4">
              <div className="flex items-start">
                <EnvelopeIcon className="h-5 w-5 text-secondary-text mt-0.5 flex-shrink-0" />
                <a href="mailto:info@composable.holdings" className="ml-3 text-sm text-secondary-text hover:text-primary-text transition-colors">
                  info@composable.holdings
                </a>
              </div>
              <div className="flex items-start">
                <PhoneIcon className="h-5 w-5 text-secondary-text mt-0.5 flex-shrink-0" />
                <a href="tel:+18005551234" className="ml-3 text-sm text-secondary-text hover:text-primary-text transition-colors">
                  +1 (800) 555-1234
                </a>
              </div>
              <div className="flex items-start">
                <MapPinIcon className="h-5 w-5 text-secondary-text mt-0.5 flex-shrink-0" />
                <span className="ml-3 text-sm text-secondary-text">
                  123 Enterprise Way<br />
                  San Francisco, CA 94107
                </span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold text-primary-text uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-3">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm text-secondary-text hover:text-primary-text transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-primary-text uppercase tracking-wider mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              {navigation.legal.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm text-secondary-text hover:text-primary-text transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
              <li>
                <span className="text-sm text-secondary-text">
                  © {currentYear} Composable Holdings
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-slate">
          <p className="text-xs text-secondary-text text-center">
            Composable Holdings Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
