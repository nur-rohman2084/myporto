"use client";

import { Loader2 } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AtsCvDocument } from "@/components/cv/AtsCvDocument";
import { CvControlBar } from "@/components/cv/CvControlBar";
import { PinGate } from "@/components/cv/PinGate";
import { useLanguage } from "@/context/LanguageContext";
import type { PrivateContactPayload } from "@/lib/cv-auth";
import { buildCvPdfFilename, buildTailoredCvData } from "@/lib/cv-filter";
import type { CvStudioTrack, PortfolioDataBundle } from "@/types/portfolio";

interface UnlockApiResponse {
  unlocked: boolean;
  pinConfigured?: boolean;
  privateContact?: PrivateContactPayload;
  bundle?: PortfolioDataBundle;
  messageId?: string;
  messageEn?: string;
}

interface RevalidateApiResponse {
  ok: boolean;
  syncedAt?: string;
  privateContact?: PrivateContactPayload;
  bundle?: PortfolioDataBundle;
  messageId?: string;
  messageEn?: string;
}

export function CvStudioWorkspace() {
  const { lang, pick, t } = useLanguage();

  const [checkingSession, setCheckingSession] = useState(true);
  const [pinConfigured, setPinConfigured] = useState(true);
  const [unlocked, setUnlocked] = useState(false);

  const [isSubmittingPin, setIsSubmittingPin] = useState(false);
  const [pinError, setPinError] = useState<string | null>(null);

  const [bundle, setBundle] = useState<PortfolioDataBundle | null>(null);
  const [privateContact, setPrivateContact] =
    useState<PrivateContactPayload | null>(null);

  const [track, setTrack] = useState<CvStudioTrack>("all");
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncFeedback, setSyncFeedback] = useState<string | null>(null);

  // Restore active HttpOnly session on mount (if unlocked within the last 2 hours)
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/cv/unlock", {
          method: "GET",
          cache: "no-store",
        });
        const data = (await res.json()) as UnlockApiResponse;
        if (!active) return;

        if (typeof data.pinConfigured === "boolean") {
          setPinConfigured(data.pinConfigured);
        }

        if (data.unlocked && data.bundle && data.privateContact) {
          setBundle(data.bundle);
          setPrivateContact(data.privateContact);
          setUnlocked(true);
        }
      } catch {
        // Stay on PIN gate if network error
      } finally {
        if (active) setCheckingSession(false);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const handleUnlockSubmit = useCallback(
    async (pin: string) => {
      setIsSubmittingPin(true);
      setPinError(null);

      try {
        const res = await fetch("/api/cv/unlock", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pin }),
        });

        const data = (await res.json()) as UnlockApiResponse;

        if (!res.ok || !data.unlocked || !data.bundle || !data.privateContact) {
          const msg =
            lang === "id"
              ? data.messageId || "Gagal membuka kunci CV Studio."
              : data.messageEn || "Failed to unlock CV Studio.";
          setPinError(msg);
          if (res.status === 503) {
            setPinConfigured(false);
          }
          return;
        }

        setBundle(data.bundle);
        setPrivateContact(data.privateContact);
        setUnlocked(true);
      } catch {
        setPinError(
          t(
            "Gagal menghubungi server verifikasi. Periksa koneksi internetmu.",
            "Could not reach the verification server. Please check your connection."
          )
        );
      } finally {
        setIsSubmittingPin(false);
      }
    },
    [lang, t]
  );

  const handleSyncNow = useCallback(async () => {
    setIsSyncing(true);
    setSyncFeedback(null);

    try {
      const res = await fetch("/api/revalidate", {
        method: "POST",
      });
      const data = (await res.json()) as RevalidateApiResponse;

      if (res.status === 401) {
        setUnlocked(false);
        setBundle(null);
        setPrivateContact(null);
        setPinError(
          t(
            "Sesi akses berakhir. Silakan masukkan kembali PIN.",
            "Your session expired. Please re-enter your PIN."
          )
        );
        return;
      }

      if (res.ok && data.ok && data.bundle && data.privateContact) {
        setBundle(data.bundle);
        setPrivateContact(data.privateContact);
        setSyncFeedback(
          t(
            "Berhasil menyinkronkan data terbaru dari Google Sheets & GitHub!",
            "Successfully synchronized latest Google Sheets & GitHub data!"
          )
        );
        window.setTimeout(() => setSyncFeedback(null), 4000);
      }
    } catch {
      setSyncFeedback(
        t(
          "Gagal menyinkronkan data. Silakan coba sesaat lagi.",
          "Could not synchronize data. Please try again shortly."
        )
      );
    } finally {
      setIsSyncing(false);
    }
  }, [t]);

  const handleLockStudio = useCallback(async () => {
    try {
      await fetch("/api/cv/unlock", { method: "DELETE" });
    } catch {
      // Ignore network failure while locking client UI
    } finally {
      setUnlocked(false);
      setBundle(null);
      setPrivateContact(null);
      setSyncFeedback(null);
      setPinError(null);
    }
  }, []);

  const tailoredCv = useMemo(() => {
    if (!bundle) return null;
    return buildTailoredCvData(bundle, track);
  }, [bundle, track]);

  const handlePrintPdf = useCallback(() => {
    if (!bundle) return;
    const fullName = pick(bundle.profile.full_name);
    const pdfTitle = buildCvPdfFilename(fullName, track, lang);
    const previousTitle = document.title;

    document.title = pdfTitle;
    window.print();

    window.setTimeout(() => {
      document.title = previousTitle;
    }, 800);
  }, [bundle, lang, pick, track]);

  if (checkingSession) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center print:hidden">
        <div className="glass-card flex items-center gap-2.5 rounded-full px-5 py-2.5 text-xs font-medium text-slate-700">
          <Loader2
            className="h-4 w-4 animate-spin text-indigo-600"
            aria-hidden="true"
          />
          <span>
            {t("Memeriksa sesi keamanan...", "Checking security session...")}
          </span>
        </div>
      </div>
    );
  }

  if (!unlocked || !bundle || !privateContact || !tailoredCv) {
    return (
      <PinGate
        onUnlockSubmit={handleUnlockSubmit}
        isSubmitting={isSubmittingPin}
        errorMessage={pinError}
        pinConfigured={pinConfigured}
      />
    );
  }

  return (
    <div className="pb-16 pt-3 print:p-0">
      {/* Screen-Only Studio Control Bar */}
      <CvControlBar
        track={track}
        onTrackChange={setTrack}
        onPrint={handlePrintPdf}
        onSyncNow={handleSyncNow}
        onLockStudio={handleLockStudio}
        isSyncing={isSyncing}
        syncFeedback={syncFeedback}
        diagnostics={bundle.diagnostics}
        phoneConfigured={privateContact.phoneConfigured}
      />

      {/* Screen Helper Hint (Hidden on Print) */}
      <div className="mx-auto mt-4 max-w-[210mm] px-4 text-center print:hidden">
        <p className="font-mono text-[11px] text-slate-500">
          {t(
            "Tips Cetak 1 Halaman: Pada dialog Print browser, pilih Destination 'Save as PDF', Paper size 'A4', Scale 'Default (100%)', dan matikan opsi 'Headers and footers'.",
            "1-Page Print Tip: In the browser Print dialog, select 'Save as PDF', Paper size 'A4', Scale 'Default (100%)', and uncheck 'Headers and footers'."
          )}
        </p>
      </div>

      {/* 1-Page Pure Black-and-White ATS CV Sheet */}
      <div className="mt-4 px-2 sm:px-6 print:mt-0 print:px-0">
        <AtsCvDocument
          profile={bundle.profile}
          privateContact={privateContact}
          cvData={tailoredCv}
        />
      </div>
    </div>
  );
}
