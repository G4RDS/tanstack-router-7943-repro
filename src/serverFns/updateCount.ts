import { createServerFn } from '@tanstack/react-start';
import { count } from './count';

// This module is ONLY imported from src/components/Counter.tsx ('use client').
// It is therefore unreachable in the rsc environment's module graph.
export const updateCountServerFn = createServerFn({ method: 'POST' })
  .validator((data: { addBy: number }) => data)
  .handler(async ({ data }) => {
    count.value += data.addBy;
    return { count: count.value, at: new Date().toISOString() };
  });
