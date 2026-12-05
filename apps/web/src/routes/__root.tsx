import {
  HeadContent,
  Scripts,
  createRootRouteWithContext
} from '@tanstack/react-router';
import { TanStackDevtools } from '@tanstack/react-devtools';
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools';
import { ReactQueryDevtoolsPanel } from '@tanstack/react-query-devtools';
import type { QueryClient } from '@tanstack/react-query';
import { ReactNativeWebStyleTag } from '@/components/style-tag.tsx';
import '../styles.css';
import { getLocale } from '@repo/app/paraglide/runtime';
import { m } from '@repo/app/paraglide/messages';
import type { ReactNode } from 'react';
import { Header } from '@/components/header.tsx';
import { Providers } from '@repo/app/providers';


interface IRouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<IRouterContext>()({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: m['app.title']() }
    ]
  }),
  shellComponent: RootDocument,
  notFoundComponent: () => <p>{m['app.notFound']()}</p>
});

function RootDocument({ children }: { children: ReactNode }) {
  const locale = getLocale();

  return (
    <html lang={locale} suppressHydrationWarning>
    <head title="TanStack Start Starter">
      <ReactNativeWebStyleTag/>
      <HeadContent/><title></title>
    </head>
    <body>

    <Providers>
    <Header/>
    {children}
    </Providers>

    <TanStackDevtools
      config={{ position: 'bottom-right' }}
      plugins={[
        { name: 'TanStack Router', render: <TanStackRouterDevtoolsPanel/> },
        { name: 'TanStack Query', render: <ReactQueryDevtoolsPanel/> }
      ]}
    />
    <Scripts/>
    </body>
    </html>
  );
}
