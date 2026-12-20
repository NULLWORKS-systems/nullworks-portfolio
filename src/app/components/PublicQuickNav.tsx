'use client';

import { usePathname } from 'next/navigation';

const blueprintRoutes = [
  '/',
  '/capabilities',
  '/products',
  '/evidence',
  '/research',
  '/company',
  '/contact',
];

function matchesPrefix(pathname: string, prefix: string) {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

export default function PublicQuickNav() {
  const pathname = usePathname();

  // Private/reviewer, field-operation, and ANVIL creative surfaces must not inherit
  // the corporate conversion/navigation bar. ANVIL owns its own minimal navigation.
  // Tinkerers run/live are dedicated consoles, not corporate pages.
  // Blueprint pages own their own commercial navigation.
  if (
    blueprintRoutes.some((prefix) => matchesPrefix(pathname || '', prefix)) ||
    pathname?.startsWith('/pmar') ||
    pathname?.startsWith('/stallworks') ||
    pathname?.startsWith('/review') ||
    pathname?.startsWith('/private') ||
    pathname?.startsWith('/workroom') ||
    pathname?.startsWith('/anvil') ||
    pathname?.startsWith('/tinkerers/run') ||
    pathname?.startsWith('/tinkerers/live')
  ) return null;

  return (
    <nav className="nw-public-quicknav print:hidden" aria-label="NULLWORKS corporate navigation">
      <a href="/capabilities">Capabilities</a>
      <a href="/products">Products</a>
      <a href="/evidence">Evidence</a>
      <a href="/research">Research</a>
      <a href="/company">Company</a>
      <a href="/contact">Contact</a>
    </nav>
  );
}
