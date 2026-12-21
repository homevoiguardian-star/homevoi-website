"use client";

import { playStoreUrl } from "./play-store";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "./analytics.module.css";

const id = "G-HLVSX1E13Q";
const key = "homevoi.website.analytics.v1";
type Choice = "allow" | "decline";
type AnalyticsWindow = Window & { dataLayer?: unknown[]; "ga-disable-G-HLVSX1E13Q"?: boolean };

function tag(...args: unknown[]) {
  const w = window as AnalyticsWindow;
  w.dataLayer ??= [];
  // eslint-disable-next-line prefer-rest-params -- gtag queues an Arguments object.
  if (args.length) w.dataLayer.push(arguments);
}

function start() {
  if (document.getElementById("homevoi-ga")) return;
  tag("consent", "default", {
    analytics_storage: "granted", ad_storage: "denied",
    ad_user_data: "denied", ad_personalization: "denied",
  });
  tag("js", new Date());
  tag("config", id, {
    send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
    cookie_domain: "none", cookie_prefix: "hvsite",
    page_location: location.origin + location.pathname,
    page_referrer: document.referrer ? new URL(document.referrer).origin : "",
  });
  const script = document.createElement("script");
  script.id = "homevoi-ga";
  script.async = true;
  script.referrerPolicy = "origin";
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.appendChild(script);
}

function stop() {
  (window as AnalyticsWindow)["ga-disable-G-HLVSX1E13Q"] = true;
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0].trim();
    if (name.startsWith("hvsite")) document.cookie = name + "=; Max-Age=0; Path=/; Secure";
  }
}

export default function Analytics() {
  const path = usePathname();
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);
  const previous = useRef("");
  const eligible = ["/", "/guardian", "/taskmaster", "/guides"].includes(path)
    || /^\/guides\/[a-z-]+$/.test(path);

  useEffect(() => {
    function sync() {
      let value = null;
      try { value = localStorage.getItem(key); } catch {}
      if (value !== "allow" && document.getElementById("homevoi-ga")) stop();
      setChoice(value === "allow" || value === "decline" ? value : null);
      setOpen(value !== "allow" && value !== "decline");
    }
    sync();
    const onStorage = (e: StorageEvent) => { if (e.key === key || e.key === null) sync(); };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (choice !== "allow" || !eligible || location.hostname !== "www.homevoi.in") {
      previous.current = "";
      return;
    }
    (window as AnalyticsWindow)["ga-disable-G-HLVSX1E13Q"] = false;
    start();
    const details = { page_location: location.origin + path, page_title: document.title };
    if (previous.current !== path) {
      tag("event", "page_view", details);
      previous.current = path;
    }
    function track(e: MouseEvent) {
      const a = e.target instanceof Element ? e.target.closest("a") : null;
      if (!a) return;
      const service = a.closest("#guardian, #taskmaster")?.id ||
        (path === "/guardian" || path === "/taskmaster" ? path.slice(1) : "general");
      if (a.href === playStoreUrl) {
        const placement = a.closest("footer") ? "footer" : a.closest("details") ? "faq" : "hero";
        tag("event", "google_play_click", { ...details, service, placement });
      } else if (a.origin === "https://app.homevoi.in") tag("event", "app_click", { ...details, service });
      else if (a.protocol === "tel:" || a.protocol === "mailto:")
        tag("event", "contact_click", { ...details, method: a.protocol === "tel:" ? "phone" : "email", service });
      else if (a.origin === location.origin && ["/guardian", "/taskmaster"].includes(a.pathname))
        tag("event", "select_service", { ...details, service: a.pathname.slice(1) });
    }
    document.addEventListener("click", track, true);
    return () => document.removeEventListener("click", track, true);
  }, [choice, eligible, path]);

  function choose(value: Choice) {
    try { localStorage.setItem(key, value); } catch {}
    if (value === "decline") stop();
    setChoice(value);
    setOpen(false);
  }

  if (!eligible && path !== "/privacypolicy") return null;
  return <div className={styles.controls}>
    {open ? <section aria-label="Analytics preferences" className={styles.prompt}>
      <p>May we use Google Analytics cookies to see which pages people visit and which service, app and contact links they use? <a href="/privacypolicy#storage">Privacy policy</a></p>
      <div><button type="button" onClick={()=>choose("decline")}>Decline</button>
      <button type="button" onClick={()=>choose("allow")}>Allow analytics</button></div>
    </section> : <button type="button" onClick={()=>setOpen(true)}>Analytics preferences</button>}
  </div>;
}
