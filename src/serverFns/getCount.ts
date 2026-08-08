import { createServerFn } from '@tanstack/react-start';

import { count } from './count';

// Control case: this module is imported from src/routes/index.tsx,
// which is part of the SSR/client route module graph.
export const getCountServerFn = createServerFn({ method: 'GET' }).handler(
  async () => {
    return { count: count.value, at: new Date().toISOString() };
  },
);
