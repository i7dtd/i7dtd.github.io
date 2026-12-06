"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  let timer: ReturnType<typeof setTimeout>;

  function scheduleTick() {
    timer = setTimeout(() => {
      onChange();
      scheduleTick();
    }, 60_000 - (Date.now() % 60_000));
  }

  scheduleTick();
  document.addEventListener("visibilitychange", onChange);

  return () => {
    clearTimeout(timer);
    document.removeEventListener("visibilitychange", onChange);
  };
}

function readLocalTime() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

export function LocalClock({ label }: { label: string }) {
  const value = useSyncExternalStore(subscribe, readLocalTime, () => "");

  return (
    <div className="local-clock" hidden={!value}>
      <span>{label}</span>
      {value && <time dateTime={value}>{value}</time>}
    </div>
  );
}
