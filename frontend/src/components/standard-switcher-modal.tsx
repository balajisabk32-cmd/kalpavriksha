"use client";

import { X } from "@phosphor-icons/react/ssr";
import { useLocale } from "@/components/locale-provider";

interface StandardSwitcherModalProps {
  currentGrade: number;
  isOpen: boolean;
  onClose: () => void;
  onSelectStandard: (std: number) => void;
}

export const SWITCHER_COPY = {
  en: {
    dialogLabel: "Change school standard",
    title: "Select Your Standard",
    subtitle: "Tamil Nadu Samacheer Kalvi curriculum, Class 4 to 12.",
    close: "Close",
    plantBand: "Plant · Class 4–10",
    treeBand: "Tree · Class 11–12",
    classLabel: "Class",
    cancel: "Cancel",
  },
  ta: {
    dialogLabel: "வகுப்பை மாற்று",
    title: "உங்கள் வகுப்பைத் தேர்ந்தெடுக்கவும்",
    subtitle: "வகுப்பு 4 முதல் 12 வரையிலான தமிழ்நாடு சமச்சீர் கல்வி பாடத்திட்டம்.",
    close: "மூடு",
    plantBand: "செடி (நடுநிலை) · வகுப்பு 4–10",
    treeBand: "மரம் (மேல்நிலை) · வகுப்பு 11–12",
    classLabel: "வகுப்பு",
    cancel: "ரத்து",
  },
} as const;

function StandardSwitcherDialog({
  currentGrade,
  onClose,
  onSelectStandard,
}: Omit<StandardSwitcherModalProps, "isOpen">) {
  const { locale } = useLocale();
  const c = SWITCHER_COPY[locale];

  const select = (std: number) => {
    onSelectStandard(std);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={c.dialogLabel}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="pop-in relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl border border-line-strong bg-surface p-6 shadow-2xl scrollbar-glass"
        onClick={(e) => e.stopPropagation()}
      >
        <>
            <div className="flex items-center justify-between border-b border-line pb-4">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight">{c.title}</h3>
                <p className="mt-1 text-xs text-muted">{c.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={c.close}
                className="grid size-9 place-items-center rounded-xl border border-line text-muted hover:text-text"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-6 flex flex-col gap-5">
              {/* Classes 1–3 are hidden for now (docs/platform-build-plan.md §1). */}
              {/* 2. Plant (Class 4-10) */}
              <div>
                <div className="flex items-center gap-2 mb-2 font-mono text-xs text-violet">
                  <span className="size-2 rounded-full bg-violet" />
                  <span>{c.plantBand}</span>
                </div>
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                  {[4, 5, 6, 7, 8, 9, 10].map((std) => {
                    const isSelected = std === currentGrade;
                    return (
                      <button
                        key={std}
                        type="button"
                        onClick={() => select(std)}
                        className={`flex flex-col items-center justify-center rounded-2xl border p-2.5 transition-all ${
                          isSelected
                            ? "border-violet bg-violet-deep/60 text-violet-ink shadow-[0_0_20px_-5px_var(--violet)]"
                            : "border-line bg-surface-2 hover:border-line-strong hover:bg-white/[0.04]"
                        }`}
                      >
                        <span className="font-mono text-[10px] text-muted">{c.classLabel}</span>
                        <span className="font-display text-xl font-bold">{std}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Tree (Class 11-12) */}
              <div>
                <div className="flex items-center gap-2 mb-2 font-mono text-xs text-teal">
                  <span className="size-2 rounded-full bg-teal" />
                  <span>{c.treeBand}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[11, 12].map((std) => {
                    const isSelected = std === currentGrade;
                    return (
                      <button
                        key={std}
                        type="button"
                        onClick={() => select(std)}
                        className={`flex flex-col items-center justify-center rounded-2xl border p-3.5 transition-all ${
                          isSelected
                            ? "border-teal bg-teal/20 text-teal shadow-[0_0_20px_-5px_var(--teal)]"
                            : "border-line bg-surface-2 hover:border-teal/60 hover:bg-white/[0.04]"
                        }`}
                      >
                        <span className="font-mono text-[10px] text-muted">{c.classLabel}</span>
                        <span className="font-display text-2xl font-bold">{std}</span>
                      </button>
                    );
                  })}
                </div>

              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-line px-5 py-2 font-mono text-xs text-muted hover:text-text"
              >
                {c.cancel}
              </button>
            </div>
          </>
      </div>
    </div>
  );
}

export function StandardSwitcherModal({
  currentGrade,
  isOpen,
  onClose,
  onSelectStandard,
}: StandardSwitcherModalProps) {
  if (!isOpen) return null;

  return (
    <StandardSwitcherDialog
      currentGrade={currentGrade}
      onClose={onClose}
      onSelectStandard={onSelectStandard}
    />
  );
}
