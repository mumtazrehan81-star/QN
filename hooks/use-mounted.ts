'use client';

import { useEffect, useState } from 'react';

/**
 * Guards client-only UI (theme toggle, portals) against hydration mismatches by
 * reporting whether the first client render has completed.
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
