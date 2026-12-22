import { StrictMode } from 'react';
import type { ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';

// The first render has to finish before the browser paints. A page change animates between the old
// page and the new one's first paint, and an empty page would leave it nothing to grow into.
export function mount(page: ReactNode) {
  const root = createRoot(document.getElementById('root')!);
  flushSync(() => root.render(<StrictMode>{page}</StrictMode>));
}
