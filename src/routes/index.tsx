import { createFileRoute } from '@tanstack/react-router';
import { createServerFn, useServerFn } from '@tanstack/react-start';
import { renderServerComponent } from '@tanstack/react-start/rsc';
import { ServerPage } from '../components/ServerPage';
import { getCountServerFn } from '../serverFns/getCount';

// This route file is part of the SSR/client module graph, so it gets registered in the production manifest.
const getPage = createServerFn({ method: 'GET' }).handler(async () => {
  const Page = await renderServerComponent(<ServerPage />);
  return { Page };
});

export const Route = createFileRoute('/')({
  loader: () => getPage(),
  component: HomeComponent,
});

function HomeComponent() {
  const { Page } = Route.useLoaderData();
  const getCount = useServerFn(getCountServerFn);

  return (
    <main>
      <h1>Issue #7943 reproduction</h1>
      <button
        onClick={async () => {
          const res = await getCount();
          alert(`getCount ok: ${JSON.stringify(res)}`);
        }}
      >
        Call getCount (imported from route file, works)
      </button>
      {Page}
    </main>
  );
}
