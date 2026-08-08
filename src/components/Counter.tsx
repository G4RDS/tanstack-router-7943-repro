'use client';

import { useState } from 'react';
import { updateCountServerFn } from '../serverFns/updateCount';
import { useServerFn } from '@tanstack/react-start';

// This 'use client' component is the ONLY importer of updateCount.
export function Counter() {
  const [result, setResult] = useState('(not called yet)');
  const updateCount = useServerFn(updateCountServerFn);

  return (
    <div>
      <h3>Client component</h3>
      <button
        onClick={async () => {
          try {
            const res = await updateCount({ data: { addBy: 1 } });
            setResult(JSON.stringify(res));
          } catch (err) {
            // NOTE: this catch never runs.
            // On a 500, the server fn resolves with `undefined` instead of rejecting.
            setResult(
              `ERROR: ${err instanceof Error ? err.message : String(err)}`,
            );
          }
        }}
      >
        Call updateCount (imported only from 'use client', 500 in prod)
      </button>
      <pre>{result}</pre>
    </div>
  );
}
