'use client';

import { posthog } from 'posthog-js'
import { PostHogProvider as PHProviderComponent } from 'posthog-js/react'
import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

if (typeof window !== 'undefined') {
  posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY || 'phc_placeholder', {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://app.posthog.com',
    capture_pageview: false,
    person_profiles: 'identified_only',
    session_recording: {
      maskAllInputs: true,
    },
  });
}

export function PHProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (posthog.__loaded) {
      const url = window.location.origin + pathname + searchParams.toString();
      posthog.capture('$pageview', {
        $current_url: url,
        $pathname: pathname,
        $search_params: searchParams.toString(),
      });
    }
  }, [pathname, searchParams]);

  return <PHProviderComponent client={posthog}>{children}</PHProviderComponent>;
}

// Hook for tracking custom events
export function useTracking() {
  const trackEvent = (eventName: string, properties?: Record<string, any>) => {
    if (typeof window !== 'undefined' && posthog.__loaded) {
      posthog.capture(eventName, properties);
    }
  };

  const trackConversion = (eventName: string, value?: number, currency?: string) => {
    if (typeof window !== 'undefined' && posthog.__loaded) {
      posthog.capture('conversion', {
        event: eventName,
        value,
        currency,
        ...(value && currency ? { value, currency } : {}),
      });
    }
  };

  const identifyUser = (userId: string, traits?: Record<string, any>) => {
    if (typeof window !== 'undefined' && posthog.__loaded) {
      posthog.identify(userId, traits);
    }
  };

  const captureLeadScored = (leadId: string, score: number, reason?: string) => {
    trackEvent('lead_scored', { lead_id: leadId, score, reason });
  };

  const captureFunnelStep = (funnelName: string, step: string, stepNumber: number) => {
    trackEvent('funnel_step_completed', { funnel_name: funnelName, step, step_number: stepNumber });
  };

  const capturePaymentInitiated = (plan: string, amount: number) => {
    trackEvent('payment_initiated', { plan, amount });
  };

  const capturePaymentCompleted = (plan: string, amount: number, currency: string) => {
    trackEvent('payment_completed', { plan, amount, currency });
  };

  const captureDemoBooked = (source: string) => {
    trackEvent('demo_booked', { source });
  };

  return {
    trackEvent,
    trackConversion,
    identifyUser,
    captureLeadScored,
    captureFunnelStep,
    capturePaymentInitiated,
    capturePaymentCompleted,
    captureDemoBooked,
  };
}