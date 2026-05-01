'use client';

import posthog from 'posthog-js';
import { PostHogProvider } from 'posthog-js/react';
import { useEffect } from 'react';

if (typeof window !== 'undefined') {
  posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY || 'phc_placeholder', {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://app.posthog.com',
    capture_pageview: false, // Set to false if you want to manually capture pageviews
  });
}

export function PHProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    posthog.capture('$pageview');
  }, []);

  return <PostHogProvider client={posthog}>{children}</PostHogProvider>;
}
