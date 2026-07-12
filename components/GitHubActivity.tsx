"use client";

import { useSyncExternalStore } from "react";
import { GitHubCalendar } from "react-github-calendar";
import SectionReveal from "@/components/SectionReveal";

const GITHUB_USERNAME = "vidalbenjoe";

function subscribeTheme(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getIsDark() {
  return document.documentElement.classList.contains("dark");
}

/** Client-only gate: false on server, true after hydration. */
function subscribeMount() {
  return () => {};
}

export default function GitHubActivity() {
  const mounted = useSyncExternalStore(subscribeMount, () => true, () => false);
  const isDark = useSyncExternalStore(subscribeTheme, getIsDark, () => false);

  return (
    <section
      id="activity"
      aria-labelledby="activity-heading"
      className="section-space section-rule"
    >
      <div className="container-page">
        <SectionReveal>
          <p className="meta mb-4">Activity</p>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2
                id="activity-heading"
                className="font-display text-[clamp(1.75rem,3vw,2.5rem)] text-balance"
              >
                GitHub contributions
              </h2>
              <p className="mt-4 text-muted-foreground">
                A live view of recent public contribution activity on GitHub.
              </p>
            </div>
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link shrink-0 text-sm"
            >
              View GitHub profile
            </a>
          </div>
        </SectionReveal>

        <SectionReveal className="mt-10 overflow-x-auto border border-border bg-surface p-4 sm:p-6">
          <div className="min-w-[680px]">
            {mounted ? (
              <GitHubCalendar
                username={GITHUB_USERNAME}
                colorScheme={isDark ? "dark" : "light"}
                blockSize={12}
                blockMargin={4}
                fontSize={12}
                theme={{
                  light: ["#ebedf0", "#c6e6d3", "#6fb894", "#2d6a4f", "#1b4332"],
                  dark: ["#21262d", "#0e4429", "#006d32", "#26a641", "#39d353"],
                }}
                style={{
                  color: "var(--muted-foreground)",
                }}
              />
            ) : (
              <p className="text-sm text-muted-foreground">Loading contribution activity…</p>
            )}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
