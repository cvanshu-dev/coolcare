"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

type ConsentChoice = "accepted" | "rejected" | null;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const CONSENT_KEY = "coolcare-analytics-consent";

export default function GoogleAnalytics() {
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const [choice, setChoice] = useState<ConsentChoice>(null);
  const [loadedChoice, setLoadedChoice] = useState(false);

  useEffect(() => {
    if (!measurementId) return;
    const stored = window.localStorage.getItem(CONSENT_KEY);
    if (stored === "accepted" || stored === "rejected") {
      setChoice(stored);
    }
    setLoadedChoice(true);
  }, [measurementId]);

  useEffect(() => {
    if (choice !== "accepted" || !measurementId) return;

    const handleLeadClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const href = anchor.getAttribute("href") || "";
      const method = href.startsWith("tel:")
        ? "phone"
        : href.includes("wa.me")
          ? "whatsapp"
          : null;

      if (method) {
        window.gtag?.("event", "generate_lead", { method });
      }
    };

    document.addEventListener("click", handleLeadClick);
    return () => document.removeEventListener("click", handleLeadClick);
  }, [choice, measurementId]);

  const choose = (nextChoice: Exclude<ConsentChoice, null>) => {
    window.localStorage.setItem(CONSENT_KEY, nextChoice);
    setChoice(nextChoice);
  };

  if (!measurementId) return null;

  return (
    <>
      {choice === "accepted" ? (
        <>
          <Script id="coolcare-gtag-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
              window.gtag = function(){window.dataLayer.push(arguments);};
              window.gtag('js', new Date());
              window.gtag('config', '${measurementId}', { anonymize_ip: true });`}
          </Script>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
            strategy="afterInteractive"
          />
        </>
      ) : null}

      {loadedChoice && choice === null ? (
        <aside
          aria-label="Analytics cookie preferences"
          className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-4 shadow-2xl sm:inset-x-6 sm:p-5"
        >
          <p className="text-sm font-bold text-slate-900">Help us improve CoolCare</p>
          <p className="mt-1 text-xs leading-5 text-slate-600">
            With your permission, we use Google Analytics to understand website visits and improve the enquiry experience. Analytics is not loaded unless you accept. You can continue using the website if you reject.
          </p>
          <div className="mt-3 flex flex-wrap justify-end gap-2">
            <button type="button" onClick={() => choose("rejected")} className="rounded-md border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">Reject analytics</button>
            <button type="button" onClick={() => choose("accepted")} className="rounded-md bg-[#0876b9] px-4 py-2 text-xs font-semibold text-white hover:bg-[#075b9c]">Accept analytics</button>
          </div>
        </aside>
      ) : null}
    </>
  );
}
