"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { profile } from "@/data/profile";
import { sections } from "@/lib/site";
import { toggleTheme } from "@/lib/theme";
import { cn, copyToClipboard, downloadFile, openExternal, scrollToSection } from "@/lib/utils";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  CopyIcon,
  DownloadIcon,
  MailIcon,
  MoonIcon,
  TerminalIcon,
} from "../ui/icons";
import { Kbd } from "../ui/primitives";
import { useToast } from "../ui/toast";
import { usePalette } from "./palette-context";
import { useTerminal } from "./terminal-drawer";

type Command = {
  id: string;
  label: string;
  group: "Navigation" | "Links" | "Actions";
  icon: ReactNode;
  keywords?: string;
  run: () => void;
};

const iconProps = { width: 15, height: 15 } as const;

function useCommands(): Command[] {
  const toast = useToast();
  const { open: openTerminal } = useTerminal();
  return useMemo<Command[]>(
    () => [
      ...sections.map<Command>((s) => ({
        id: `go-${s.id}`,
        label: `Go to ${s.label}`,
        group: "Navigation",
        icon: <ArrowDownIcon {...iconProps} />,
        keywords:
          s.id === "work"
            ? "shipped production gjirafa"
            : s.id === "experience"
              ? "jobs software engineer mjellma network gjirafa makerspace crm"
              : s.id === "projects"
                ? "client psych-booking side projects github"
                : s.id === "education"
                  ? "degree university certifications recognition"
                  : s.id,
        run: () => scrollToSection(s.id),
      })),
      {
        id: "terminal",
        label: "Open terminal",
        group: "Navigation",
        icon: <TerminalIcon {...iconProps} />,
        keywords: "shell console cli",
        run: openTerminal,
      },
      {
        id: "github",
        label: "Open GitHub",
        group: "Links",
        icon: <ArrowUpRightIcon {...iconProps} />,
        keywords: "code repos",
        run: () => openExternal(profile.github),
      },
      {
        id: "linkedin",
        label: "Open LinkedIn",
        group: "Links",
        icon: <ArrowUpRightIcon {...iconProps} />,
        run: () => openExternal(profile.linkedin),
      },
      {
        id: "hire-me",
        label: "Hire me",
        group: "Actions",
        icon: <MailIcon {...iconProps} />,
        keywords: "email contact job offer recruit",
        run: () => scrollToSection("contact"),
      },
      {
        id: "copy-email",
        label: "Copy email",
        group: "Actions",
        icon: <CopyIcon {...iconProps} />,
        keywords: "mail contact clipboard",
        run: () => {
          void copyToClipboard(profile.email).then((ok) => ok && toast("copied!"));
        },
      },
      {
        id: "cv",
        label: "Download CV",
        group: "Actions",
        icon: <DownloadIcon {...iconProps} />,
        keywords: "resume pdf",
        run: () => downloadFile(profile.cv),
      },
      {
        id: "theme",
        label: "Toggle theme",
        group: "Actions",
        icon: <MoonIcon {...iconProps} />,
        keywords: "dark light mode",
        run: () => {
          toggleTheme();
        },
      },
    ],
    [toast, openTerminal],
  );
}

export function CommandPalette() {
  const { isOpen, close } = usePalette();
  return <AnimatePresence>{isOpen ? <PaletteDialog onClose={close} /> : null}</AnimatePresence>;
}

function PaletteDialog({ onClose }: { onClose: () => void }) {
  const commands = useCommands();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      `${c.label} ${c.group} ${c.keywords ?? ""}`.toLowerCase().includes(q),
    );
  }, [commands, query]);

  // Focus the input, lock page scroll, and restore focus on close
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      // Only restore focus if nothing else took it (e.g. "Open terminal" focuses the prompt)
      const active = document.activeElement;
      if (!active || active === document.body) previouslyFocused?.focus({ preventScroll: true });
    };
  }, []);

  // Keep the active option visible
  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  function execute(command: Command | undefined) {
    if (!command) return;
    onClose();
    // Run after the dialog unmounts and focus is restored
    requestAnimationFrame(() => command.run());
  }

  function onKeyDown(e: KeyboardEvent) {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((i) => (results.length ? (i + 1) % results.length : 0));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
        break;
      case "Enter":
        e.preventDefault();
        execute(results[active]);
        break;
      case "Escape":
        e.preventDefault();
        onClose();
        break;
      case "Tab":
        // Focus stays in the search box (simple focus trap)
        e.preventDefault();
        break;
    }
  }

  const activeId = results[active] ? `cmd-${results[active].id}` : undefined;

  return (
    <m.div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <m.div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onKeyDown={onKeyDown}
        initial={{ opacity: 0, y: -8, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ duration: 0.15 }}
        className="border-border-strong bg-surface w-full max-w-lg overflow-hidden rounded-lg border shadow-2xl"
      >
        <div className="border-border flex items-center gap-2 border-b px-4">
          <span aria-hidden="true" className="text-accent font-mono">
            &gt;
          </span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder="Type a command or search…"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={activeId}
            aria-autocomplete="list"
            aria-label="Search commands"
            autoComplete="off"
            spellCheck={false}
            className="text-fg placeholder:text-subtle h-12 w-full bg-transparent font-mono text-sm focus-visible:outline-none"
          />
          <Kbd>esc</Kbd>
        </div>

        <ul
          id="palette-list"
          ref={listRef}
          role="listbox"
          aria-label="Commands"
          className="max-h-[50vh] overflow-y-auto p-2"
        >
          {results.length === 0 ? (
            <li className="text-subtle px-3 py-6 text-center font-mono text-sm">
              No results for &quot;{query}&quot;
            </li>
          ) : null}
          {results.map((command, index) => {
            const showGroup = index === 0 || results[index - 1]?.group !== command.group;
            return (
              <li key={command.id} role="presentation">
                {showGroup ? (
                  <div
                    role="presentation"
                    className="text-subtle px-3 pt-2 pb-1 font-mono text-[11px] tracking-wider uppercase"
                  >
                    {command.group}
                  </div>
                ) : null}
                <div
                  id={`cmd-${command.id}`}
                  role="option"
                  aria-selected={index === active}
                  data-index={index}
                  onMouseMove={() => setActive(index)}
                  onClick={() => execute(command)}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 font-mono text-sm",
                    index === active ? "bg-accent-soft text-accent" : "text-muted",
                  )}
                >
                  <span aria-hidden="true">{command.icon}</span>
                  {command.label}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="border-border text-subtle flex items-center gap-4 border-t px-4 py-2 font-mono text-[11px]">
          <span className="flex items-center gap-1">
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd> navigate
          </span>
          <span className="flex items-center gap-1">
            <Kbd>↵</Kbd> select
          </span>
          <span className="flex items-center gap-1">
            <Kbd>esc</Kbd> close
          </span>
        </div>
      </m.div>
    </m.div>
  );
}
