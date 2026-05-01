import { PostHog } from 'posthog-node';

let posthogClient: PostHog | null = null;

export default function getPostHogClient() {
  if (!posthogClient && process.env.NEXT_PUBLIC_POSTHOG_KEY) {
    posthogClient = new PostHog(process.env.NEXT_PUBLIC_POSTHOG_KEY, {
      host: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://app.posthog.com',
    });
  }
  return posthogClient;
}

export const trackEvent = (userId: string, eventName: string, properties: Record<string, any> = {}) => {
  const client = getPostHogClient();
  if (client) {
    client.capture({
      distinctId: userId,
      event: eventName,
      properties: {
        ...properties,
        $set: {
          ...properties,
        },
      },
    });
  }
};
