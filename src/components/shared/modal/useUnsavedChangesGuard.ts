"use client";

import { useCallback, useState } from "react";

export interface UseUnsavedChangesGuardOptions {
  /** Whether the guarded form currently has unsaved edits */
  isDirty: boolean;
  /** Called once the user confirms they want to discard their changes */
  onDiscard?: () => void;
}

/**
 * Intercepts a close attempt: if `isDirty`, holds off and surfaces a
 * confirmation prompt instead of closing immediately. Framework-agnostic —
 * `Modal` wires this into Base UI's Dialog `cancel()`, but it works for any
 * "confirm before leaving" flow (e.g. a page-level nav guard).
 */
export function useUnsavedChangesGuard({
  isDirty,
  onDiscard,
}: UseUnsavedChangesGuardOptions) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingClose, setPendingClose] = useState<(() => void) | null>(null);

  const requestClose = useCallback(
    (close: () => void) => {
      if (isDirty) {
        setPendingClose(() => close);
        setConfirmOpen(true);
        return;
      }
      close();
    },
    [isDirty],
  );

  const confirmDiscard = useCallback(() => {
    setConfirmOpen(false);
    onDiscard?.();
    pendingClose?.();
    setPendingClose(null);
  }, [onDiscard, pendingClose]);

  const cancelDiscard = useCallback(() => {
    setConfirmOpen(false);
    setPendingClose(null);
  }, []);

  return { confirmOpen, requestClose, confirmDiscard, cancelDiscard };
}
