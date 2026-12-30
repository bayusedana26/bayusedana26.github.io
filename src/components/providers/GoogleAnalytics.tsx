"use client";

import { useEffect } from "react";
import Script from "next/script";
import { GaEventMap, GaEventName, trackEvent } from "@/lib/analytics";

type GoogleAnalyticsProps = {
  gaId: string;
};

export function GoogleAnalytics({ gaId }: GoogleAnalyticsProps) {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const tracked = target.closest<HTMLElement>("[data-ga-event]");
      if (!tracked) return;

      const eventName = tracked.dataset.gaEvent as GaEventName | undefined;
      if (!eventName) return;

      let params: Record<string, unknown> = {};
      if (tracked.dataset.gaParams) {
        try {
          const parsed = JSON.parse(tracked.dataset.gaParams);
          if (parsed && typeof parsed === "object") {
            params = parsed as Record<string, unknown>;
          }
        } catch {
          return;
        }
      }

      trackEvent(eventName, params as GaEventMap[typeof eventName]);
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', ${JSON.stringify(gaId)});
        `}
      </Script>
    </>
  );
}
