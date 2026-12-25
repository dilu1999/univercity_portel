"use client";

import * as React from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Button, Modal, Switch } from "@/src/shared/components/ui";

export interface GdprPreferences {
  essential: true;
  functional: boolean;
  analytics: boolean;
  consentVersion: string;
  updatedAt: string;
}

const STORAGE_KEY = "utc_gdpr_cookie_preferences_v1";

const DEFAULT_PREFS: GdprPreferences = {
  essential: true,
  functional: false,
  analytics: false,
  consentVersion: "v1.0",
  updatedAt: new Date(0).toISOString(),
};

interface GdprContextValue {
  preferences: GdprPreferences;
  openPreferences: () => void;
  closePreferences: () => void;
  savePreferences: (next: { functional: boolean; analytics: boolean }) => void;
}

const GdprContext = React.createContext<GdprContextValue | null>(null);

export function useGdprConsent() {
  const ctx = React.useContext(GdprContext);
  if (!ctx) {
    throw new Error("useGdprConsent must be used within GdprConsentProvider");
  }
  return ctx;
}

export function PrivacyChoicesIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 30 14"
      fill="none"
      aria-hidden="true"
      className={className ?? "h-3.5 w-7"}
    >
      <rect x="0.5" y="0.5" width="29" height="13" rx="6.5" fill="#FFFFFF" stroke="#1D63ED" />
      <path d="M16 1h7.5a5.5 5.5 0 0 1 0 12H13.5L16 1z" fill="#1D63ED" />
      <path
        d="M5.5 7.1 7.6 9.2l3.9-4"
        stroke="#1D63ED"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 5l4 4m0-4-4 4"
        stroke="#FFFFFF"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function readStoredRaw(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

const listeners = new Set<() => void>();
function subscribeGdpr(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function notifyGdprListeners() {
  listeners.forEach((listener) => listener());
}

export function GdprConsentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const storedRaw = React.useSyncExternalStore(
    subscribeGdpr,
    readStoredRaw,
    () => "__SSR__",
  );

  const preferences = React.useMemo<GdprPreferences>(() => {
    if (!storedRaw || storedRaw === "__SSR__") return DEFAULT_PREFS;
    try {
      const parsed = JSON.parse(storedRaw) as Partial<GdprPreferences>;
      return {
        essential: true,
        functional: Boolean(parsed.functional),
        analytics: Boolean(parsed.analytics),
        consentVersion: parsed.consentVersion || "v1.0",
        updatedAt: parsed.updatedAt || DEFAULT_PREFS.updatedAt,
      };
    } catch {
      return DEFAULT_PREFS;
    }
  }, [storedRaw]);

  const bannerVisible = storedRaw === null;
  const [modalOpen, setModalOpen] = React.useState(false);
  const [draftFunctional, setDraftFunctional] = React.useState(false);
  const [draftAnalytics, setDraftAnalytics] = React.useState(false);

  const persist = React.useCallback(
    (next: { functional: boolean; analytics: boolean }) => {
      const record: GdprPreferences = {
        essential: true,
        functional: next.functional,
        analytics: next.analytics,
        consentVersion: "v1.0",
        updatedAt: new Date().toISOString(),
      };
      setModalOpen(false);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
      } catch {
        // Ignore storage errors in restricted contexts.
      }
      notifyGdprListeners();
    },
    [],
  );

  const openPreferences = React.useCallback(() => {
    setDraftFunctional(preferences.functional);
    setDraftAnalytics(preferences.analytics);
    setModalOpen(true);
  }, [preferences]);

  const closePreferences = React.useCallback(() => {
    setModalOpen(false);
  }, []);

  return (
    <GdprContext.Provider
      value={{
        preferences,
        openPreferences,
        closePreferences,
        savePreferences: persist,
      }}
    >
      {children}

      {bannerVisible ? (
        <div
          role="region"
          aria-label="Cookie and Privacy Consent"
          className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-3xl rounded-lg border border-border bg-card p-4 shadow-sm"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2.5 text-[12px] leading-relaxed text-muted-foreground">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <p>
                <strong className="font-semibold text-foreground">
                  Privacy by design (GDPR):
                </strong>{" "}
                We only use strictly necessary cookies by default. Optional
                functional and analytics storage remains off until you opt in.{" "}
                <Link href="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </Link>
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <Button
                variant="outline"
                size="xs"
                onClick={() => openPreferences()}
              >
                Manage
              </Button>
              <Button
                variant="outline"
                size="xs"
                onClick={() => persist({ functional: false, analytics: false })}
              >
                Reject Optional
              </Button>
              <Button
                size="xs"
                onClick={() => persist({ functional: true, analytics: true })}
              >
                Accept All
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      <Modal
        open={modalOpen}
        onClose={closePreferences}
        title="Cookie & Privacy Preferences"
        description="Manage GDPR consent categories for University Talent Connect. You can change or withdraw consent at any time."
        footer={
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() => persist({ functional: false, analytics: false })}
            >
              Reject Optional
            </Button>
            <Button
              size="sm"
              onClick={() =>
                persist({
                  functional: draftFunctional,
                  analytics: draftAnalytics,
                })
              }
            >
              Save Preferences
            </Button>
          </>
        }
      >
        <div className="space-y-3 text-[13px]">
          <div className="flex items-start justify-between gap-4 rounded-md border border-border bg-muted/40 p-3">
            <div>
              <p className="font-semibold text-foreground">
                Strictly Necessary Cookies
              </p>
              <p className="mt-0.5 text-[12px] text-muted-foreground">
                Required for session security, tenant isolation, and storing
                your GDPR consent choice. Cannot be disabled.
              </p>
            </div>
            <span className="shrink-0 rounded border border-border bg-card px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
              Always On
            </span>
          </div>

          <div className="flex items-start justify-between gap-4 rounded-md border border-border p-3">
            <div>
              <p className="font-semibold text-foreground">
                Functional Preferences
              </p>
              <p className="mt-0.5 text-[12px] text-muted-foreground">
                Remembers interface state such as collapsed sidebar layout and
                display preferences.
              </p>
            </div>
            <Switch
              checked={draftFunctional}
              onCheckedChange={setDraftFunctional}
            />
          </div>

          <div className="flex items-start justify-between gap-4 rounded-md border border-border p-3">
            <div>
              <p className="font-semibold text-foreground">
                Analytics & Telemetry
              </p>
              <p className="mt-0.5 text-[12px] text-muted-foreground">
                Privacy-preserving aggregate usage metrics. No personal student
                data is ever sold or shared for advertising.
              </p>
            </div>
            <Switch
              checked={draftAnalytics}
              onCheckedChange={setDraftAnalytics}
            />
          </div>

          <p className="text-[11px] text-muted-foreground">
            Consent version: {preferences.consentVersion} • Last saved:{" "}
            {preferences.updatedAt === DEFAULT_PREFS.updatedAt
              ? "Not set yet"
              : new Date(preferences.updatedAt).toLocaleString()}
          </p>
        </div>
      </Modal>
    </GdprContext.Provider>
  );
}
