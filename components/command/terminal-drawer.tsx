"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { CloseIcon } from "../ui/icons";
import { Terminal, TERMINAL_INPUT_ID } from "./terminal";

type TerminalContextValue = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
};

const TerminalContext = createContext<TerminalContextValue | null>(null);

/** Typing in a field should never toggle the terminal. */
function isEditable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement
  );
}

/**
 * Open/close state for the terminal panel. Opens with the ` key, the footer button
 * or Ctrl/⌘ K → "Open terminal"; closes with Esc or the × button.
 */
export function TerminalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((v) => !v), []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "`" && !e.metaKey && !e.ctrlKey && !e.altKey && !isEditable(e.target)) {
        e.preventDefault();
        setIsOpen((v) => !v);
      } else if (e.key === "Escape") {
        setIsOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const value = useMemo(() => ({ isOpen, open, close, toggle }), [isOpen, open, close, toggle]);
  return <TerminalContext.Provider value={value}>{children}</TerminalContext.Provider>;
}

export function useTerminal(): TerminalContextValue {
  const ctx = useContext(TerminalContext);
  if (!ctx) throw new Error("useTerminal must be used inside <TerminalProvider>");
  return ctx;
}

/**
 * The terminal as a panel that slides up from the bottom of the screen.
 * It stays mounted while closed (hidden and `inert`), so the output and the
 * command history survive closing and reopening.
 */
export function TerminalDrawer() {
  const { isOpen, close } = useTerminal();
  const returnFocus = useRef<HTMLElement | null>(null);

  // Focus the prompt on open; give focus back to where it was on close
  useEffect(() => {
    if (!isOpen) {
      // Skip elements that are gone (e.g. the closed command palette)
      if (returnFocus.current?.isConnected) returnFocus.current.focus({ preventScroll: true });
      returnFocus.current = null;
      return;
    }
    const active = document.activeElement;
    if (active instanceof HTMLElement && active !== document.body) returnFocus.current = active;
    const focusPrompt = () =>
      document.getElementById(TERMINAL_INPUT_ID)?.focus({ preventScroll: true });
    focusPrompt();
    // Again after the command palette has finished closing, in case it held on to focus
    const t = window.setTimeout(focusPrompt, 200);
    return () => window.clearTimeout(t);
  }, [isOpen]);

  return (
    <div
      role="dialog"
      aria-label="Terminal"
      aria-hidden={!isOpen}
      inert={!isOpen}
      className={cn(
        "fixed inset-x-0 bottom-0 z-[60] px-3 pb-3 transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none sm:px-6 sm:pb-6",
        isOpen ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0",
      )}
    >
      <div className="mx-auto max-w-[900px] rounded-lg shadow-2xl shadow-black/40">
        <Terminal
          actions={
            <>
              <span className="text-subtle hidden font-mono text-[11px] sm:inline">
                type &quot;help&quot; · esc to close
              </span>
              <button
                type="button"
                onClick={close}
                aria-label="Close terminal"
                className="text-muted hover:text-accent -m-1 rounded p-1 transition-colors"
              >
                <CloseIcon width={14} height={14} />
              </button>
            </>
          }
        />
      </div>
    </div>
  );
}

/** Small button that opens the terminal (used in the footer). */
export function OpenTerminalButton({ className }: { className?: string }) {
  const { open } = useTerminal();
  return (
    <button type="button" onClick={open} className={className}>
      <span aria-hidden="true" className="bg-sun mr-2 inline-block size-1.5 rounded-full" />
      terminal <kbd className="text-subtle ml-1">`</kbd>
    </button>
  );
}
