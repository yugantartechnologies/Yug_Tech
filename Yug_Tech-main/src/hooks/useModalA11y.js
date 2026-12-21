import { useEffect, useRef } from "react";

/**
 * Shared modal accessibility:
 * - Escape to close
 * - Body scroll lock while open
 * - Restore focus to previously focused element on close
 * - Optional initial focus inside the dialog
 *
 * `onClose` is read through a ref so callers may pass an inline (non-memoized)
 * handler without the effect re-running on every render (which would steal
 * focus from the field the user is typing in).
 */
export default function useModalA11y(isOpen, onClose, { initialFocusRef } = {}) {
  const previouslyFocused = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;

    previouslyFocused.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current?.();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    const focusTimer = window.setTimeout(() => {
      if (initialFocusRef?.current) {
        initialFocusRef.current.focus();
      }
    }, 30);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow || "";
      window.clearTimeout(focusTimer);
      if (
        previouslyFocused.current &&
        typeof previouslyFocused.current.focus === "function"
      ) {
        previouslyFocused.current.focus();
      }
    };
  }, [isOpen, initialFocusRef]);
}
