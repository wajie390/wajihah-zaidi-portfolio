"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/data/site";

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: site.timeZone,
});

function subscribe(callback: () => void) {
  const id = window.setInterval(callback, 15000);
  return () => window.clearInterval(id);
}

export function LocalTime() {
  const time = useSyncExternalStore(
    subscribe,
    () => formatter.format(new Date()),
    () => "--:--",
  );

  return <span className="tabular-nums">{time} MYT</span>;
}
