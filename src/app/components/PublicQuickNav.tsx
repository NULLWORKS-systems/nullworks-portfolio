'use client';

import { usePathname } from 'next/navigation';

export default function PublicQuickNav() {
  const pathname = usePathname();

  // Private/reviewer, field-operation, and ANVIL creative surfaces must not inherit
  // the corporate conversion/navigation bar. ANVIL owns its own minimal navigation.
  // Tinkerers run/live are dedicated consoles, not corporate pages.
  // Homepage and blueprint pages own their own commercial navigation.
  if (
    pathname === '/' ||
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
