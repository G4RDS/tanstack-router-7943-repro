import { Counter } from './Counter';

// A server component that renders a 'use client' component.
export function ServerPage() {
  return (
    <section>
      <h2>Server component</h2>
      <p>Rendered in the RSC environment at {new Date().toISOString()}</p>
      <Counter />
    </section>
  );
}
