"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

const DISMISS_KEY = "tm_seminaire_triennal_2026_dismissed";

export default function SeminarInfoPopup() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        if (!localStorage.getItem(DISMISS_KEY)) {
          setVisible(true);
        }
      } catch {
        setVisible(true);
      }
    });
  }, []);

  function dismiss() {
    setVisible(false);
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // ignore (private browsing / blocked storage)
    }
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[60] sm:bottom-6 sm:left-auto sm:right-6 sm:max-w-sm">
      <div className="relative rounded-[24px] border-2 border-[#FF5A1F]/30 bg-white p-5 shadow-xl">
        <button
          onClick={dismiss}
          aria-label="Fermer"
          className="absolute right-3 top-3 rounded-full p-1 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-700"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="pr-6 text-xs font-black uppercase tracking-[0.2em] text-[#FF5A1F]">⏰ Info commissaires</p>
        <h3 className="mt-1.5 text-base font-black text-zinc-900">Séminaire obligatoire tous les 3 ans</h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600">
          Pour renouveler votre licence Commissaire (A, B ou C), un séminaire triennal est obligatoire.
          Depuis 2026, la FFSA le propose en e-learning — sans déplacement.
        </p>

        <div className="mt-4 flex items-center gap-3">
          <Link
            href="/devenir-commissaire/devenir-commissaire#seminaire"
            onClick={dismiss}
            className="rounded-xl bg-[#FF5A1F] px-4 py-2 text-xs font-bold text-white transition hover:opacity-90"
          >
            En savoir plus →
          </Link>
          <button
            onClick={dismiss}
            className="text-xs font-bold text-zinc-500 transition hover:text-zinc-800"
          >
            Ne plus afficher
          </button>
        </div>
      </div>
    </div>
  );
}
