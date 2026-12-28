'use client';

import { useEffect } from 'react';

type Props = { content: unknown; admin?: boolean; version?: number };

let started = false;

/**
 * The markup comes from the server (see markup/). This starts the drawing, the
 * animations and, for the owner, the admin forms. It runs once for a page load.
 */
export default function PortfolioApp({ content, admin = false, version = 0 }: Props) {
  useEffect(() => {
    if (started) return;
    started = true;
    const run = admin
      ? import('./engine/start-admin').then((m) => m.startAdmin(content, version))
      : import('./engine/start').then((m) => m.start(content));
    run.catch((error) => console.error('The page could not start:', error));
  }, [content, admin, version]);
  return null;
}
