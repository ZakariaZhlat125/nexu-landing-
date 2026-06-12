'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@/lib/theme/theme-provider';
import { SessionProvider } from '@/components/auth/SessionProvider';
import { NextIntlClientProvider } from 'next-intl';
import { useState } from 'react';
import { SmoothScroll } from '@/lib/animation/SmoothScroll';
import { Cursor } from '@/components/effects/Cursor';
import { ScrollProgress } from '@/components/effects/ScrollProgress';
import { usePageAnimator } from '@/lib/animation/usePageAnimator';

interface ProvidersProps {
  children: React.ReactNode;
  messages: any;
  locale: string;
}

function AnimationMount() {
  usePageAnimator();
  return null;
}

export function Providers({ children, messages, locale }: ProvidersProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 5 * 60 * 1000,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    // <SessionProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <NextIntlClientProvider messages={messages} locale={locale}>
            <SmoothScroll>
              <Cursor />
              <ScrollProgress />
              <AnimationMount />
              {children}
            </SmoothScroll>
          </NextIntlClientProvider>
        </ThemeProvider>
      </QueryClientProvider>
    // </SessionProvider>
  );
}
