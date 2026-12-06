"use client";

import { useEffect, useState } from "react";
import type { Language } from "@/lib/content";

let visitRecorded = false;

function CounterReadout({ label, count, language }: {
  label: string;
  count: string | null;
  language: Language;
}) {
  const spokenCount = count === null
    ? (language === "ru" ? "нет данных" : "unavailable")
    : new Intl.NumberFormat(language).format(BigInt(count));

  return (
    <span className="visit-counter">
      <span>{label}</span>
      <span className="sr-only">{spokenCount}</span>
      <span className="visit-digits" aria-hidden="true">
        {Array.from(count?.padStart(6, "0") ?? "—", (digit, index) => (
          <span className="visit-digit" key={index}>{digit}</span>
        ))}
      </span>
    </span>
  );
}

function GoatCounter({ endpoint, label, language, siteOrigin }: {
  endpoint: string;
  label: string;
  language: Language;
  siteOrigin: string;
}) {
  const snapshot = process.env.NEXT_PUBLIC_VISIT_COUNT_SNAPSHOT;
  const [count, setCount] = useState<string | null>(snapshot && /^\d+$/.test(snapshot) ? snapshot : null);

  useEffect(() => {
    if (window.location.origin !== siteOrigin) return;

    const request = new AbortController();
    const options = { credentials: "omit", referrerPolicy: "no-referrer" } as const;

    if (!visitRecorded) {
      visitRecorded = true;
      const pixel = new URL("/count", endpoint);
      pixel.search = new URLSearchParams({ p: "/", rnd: String(Date.now()) }).toString();
      void fetch(pixel, { ...options, mode: "no-cors", cache: "no-store" }).catch(() => {
        visitRecorded = false;
      });
    }

    async function readCount() {
      try {
        const response = await fetch(`${endpoint}/counter/TOTAL.json`, {
          ...options,
          signal: request.signal,
        });
        if (!response.ok) return;

        const data = await response.json();
        if (typeof data?.count === "string" && /^[0-9][0-9,.\s]*$/.test(data.count)) {
          setCount(data.count.replace(/[^0-9]/g, ""));
        }
      } catch {
        // A blocked or unavailable counter leaves the footer usable.
      }
    }

    void readCount();
    return () => request.abort();
  }, [endpoint, siteOrigin]);

  return <CounterReadout label={label} count={count} language={language} />;
}

export function VisitCounter({ label, demoLabel, language, siteOrigin }: {
  label: string;
  demoLabel: string;
  language: Language;
  siteOrigin: string;
}) {
  const site = process.env.NEXT_PUBLIC_GOATCOUNTER_SITE;

  if (process.env.NEXT_PUBLIC_VISIT_COUNTER_DEMO === "1") {
    return <CounterReadout label={demoLabel} count="128" language={language} />;
  }
  if (!site || !/^[a-z0-9][a-z0-9-]*$/.test(site)) return null;

  return (
    <GoatCounter endpoint={`https://${site}.goatcounter.com`} label={label} language={language} siteOrigin={siteOrigin} />
  );
}
