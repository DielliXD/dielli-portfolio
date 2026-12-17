"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { profile } from "@/data/profile";
import { toggleTheme } from "@/lib/theme";
import { cn, downloadFile, openExternal } from "@/lib/utils";
import { CodeWindow } from "../ui/primitives";
import { commandNames, runCommand, type OutputKind } from "./terminal-commands";

type Entry = { id: number; kind: OutputKind | "input"; text: string };

export const TERMINAL_INPUT_ID = "terminal-input";
const PROMPT = "visitor@dielli.dev:~$";

const welcome: Entry[] = [
  { id: 0, kind: "output", text: "Welcome to dielli.dev — type 'help' to see what I can do." },
];

export function Terminal({ actions }: { actions?: ReactNode }) {
  const [entries, setEntries] = useState<Entry[]>(welcome);
  const [value, setValue] = useState("");
  const history = useRef<string[]>([]);
  const historyIndex = useRef<number | null>(null);
  const nextId = useRef(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep the newest output in view. Sets scrollTop on the output area only, so the page never moves.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  function submit() {
    const command = value;
    setValue("");
    historyIndex.current = null;
    if (command.trim()) history.current.push(command.trim());

    const result = runCommand(command, {
      toggleTheme,
      openUrl: openExternal,
      downloadCv: () => downloadFile(profile.cv),
    });

    if (result.clear) {
      setEntries([]);
      return;
    }
    const newEntries: Entry[] = [
      { id: nextId.current++, kind: "input", text: command },
      ...result.lines.map((l) => ({ id: nextId.current++, ...l })),
    ];
    setEntries((prev) => [...prev, ...newEntries]);
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    const h = history.current;
    if (e.key === "Enter") {
      e.preventDefault();
      submit();
    } else if (e.key === "ArrowUp") {
      if (!h.length) return;
      e.preventDefault();
      const i =
        historyIndex.current === null ? h.length - 1 : Math.max(0, historyIndex.current - 1);
      historyIndex.current = i;
      setValue(h[i] ?? "");
    } else if (e.key === "ArrowDown") {
      if (historyIndex.current === null) return;
      e.preventDefault();
      const i = historyIndex.current + 1;
      if (i >= h.length) {
        historyIndex.current = null;
        setValue("");
      } else {
        historyIndex.current = i;
        setValue(h[i] ?? "");
      }
    } else if (e.key === "Tab" && value.trim()) {
      const matches = commandNames.filter((c) => c.startsWith(value.trim().toLowerCase()));
      if (matches.length === 1 && matches[0]) {
        e.preventDefault();
        setValue(matches[0]);
      }
    } else if (e.key.toLowerCase() === "l" && e.ctrlKey) {
      e.preventDefault();
      setEntries([]);
    }
  }

  return (
    <CodeWindow
      title="zsh — visitor@dielli.dev"
      actions={actions}
      className="flex h-[300px] flex-col text-left sm:h-[360px]"
      bodyClassName="flex min-h-0 flex-1 cursor-text flex-col"
    >
      {/* Clicking anywhere in the terminal focuses the prompt */}
      <div
        className="flex min-h-0 flex-1 flex-col"
        onClick={() => inputRef.current?.focus({ preventScroll: true })}
      >
        {/* Output scrolls inside the terminal; the prompt below stays put */}
        <div
          ref={scrollRef}
          role="log"
          aria-live="polite"
          aria-label="Terminal output"
          tabIndex={0}
          className="terminal-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain pr-2 focus-visible:outline-none"
        >
          {entries.map((entry) => (
            <div
              key={entry.id}
              className={cn(
                "break-words whitespace-pre-wrap",
                entry.kind === "error" && "text-red-500 dark:text-red-400",
                entry.kind === "accent" && "text-accent",
                entry.kind === "output" && "text-muted",
                entry.kind === "input" && "text-fg",
              )}
            >
              {entry.kind === "input" ? (
                <>
                  <span className="text-accent">{PROMPT}</span> {entry.text}
                </>
              ) : (
                entry.text || " "
              )}
            </div>
          ))}
        </div>

        <div className="border-border mt-2 flex shrink-0 items-center gap-2 border-t pt-2">
          <label htmlFor={TERMINAL_INPUT_ID} className="text-accent shrink-0">
            <span aria-hidden="true">{PROMPT}</span>
            <span className="sr-only">Type a command, for example help</span>
          </label>
          <input
            id={TERMINAL_INPUT_ID}
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            className="text-fg caret-sun min-w-0 flex-1 bg-transparent outline-none focus-visible:outline-none"
          />
        </div>
      </div>
    </CodeWindow>
  );
}
