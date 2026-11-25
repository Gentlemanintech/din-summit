"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { client } from "./lib/client";
/** Subscribe only to published singleton changes; never requests a draft token. */
export function PublishedContentSync() {
  const router = useRouter();
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let fallback: ReturnType<typeof setInterval> | undefined;
    function refresh() {
      if (document.hidden) return;
      clearTimeout(timer);
      timer = setTimeout(() => router.refresh(), 200);
    }
    function onVisible() {
      if (!document.hidden) refresh();
    }
    const subscription = client
      .listen(
        '*[_id in ["homePage","siteSettings"]]',
        {},
        {
          includeResult: false,
          events: ["welcome", "mutation", "reconnect"],
          visibility: "query",
        },
      )
      .subscribe({
        next: () => {
          if (fallback) {
            clearInterval(fallback);
            fallback = undefined;
          }
          refresh();
        },
        error: () => {
          if (!fallback) fallback = setInterval(refresh, 15000);
        },
      });
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      subscription.unsubscribe();
      clearTimeout(timer);
      clearInterval(fallback);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [router]);
  return null;
}
