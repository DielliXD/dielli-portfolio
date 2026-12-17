import type { ReactNode } from "react";

/* Tiny syntax-highlighting primitives for the hand-written code cards. */

export function Kw({ children }: { children: ReactNode }) {
  return <span className="text-syn-keyword">{children}</span>;
}

export function Key({ children, quoted = false }: { children: ReactNode; quoted?: boolean }) {
  return <span className="text-syn-key">{quoted ? <>&quot;{children}&quot;</> : children}</span>;
}

export function Str({ children }: { children: ReactNode }) {
  return <span className="text-syn-string">&quot;{children}&quot;</span>;
}

export function P({ children }: { children: ReactNode }) {
  return <span className="text-syn-punct">{children}</span>;
}

/** One line of code at a given indent level (2 spaces per level). */
export function Line({ indent = 0, children }: { indent?: number; children?: ReactNode }) {
  return (
    <div className="min-h-[1lh]" style={{ paddingLeft: `${indent * 2}ch` }}>
      {children}
    </div>
  );
}

type StrArrayProps = {
  name: string;
  items: readonly string[];
  indent: number;
  quotedKey?: boolean;
  trailingComma?: boolean;
};

/**
 * `key: [ "a", "b", ... ]` — items wrap inside the bracket block so long arrays
 * stay readable on a 375px phone without horizontal scrolling.
 */
export function StrArray({ name, items, indent, quotedKey, trailingComma = true }: StrArrayProps) {
  return (
    <>
      <Line indent={indent}>
        <Key quoted={quotedKey}>{name}</Key>
        <P>: [</P>
      </Line>
      <div className="flex flex-wrap gap-x-[1ch]" style={{ paddingLeft: `${(indent + 1) * 2}ch` }}>
        {items.map((item, i) => (
          <span key={item} className="whitespace-nowrap">
            <Str>{item}</Str>
            {i < items.length - 1 ? <P>,</P> : null}
          </span>
        ))}
      </div>
      <Line indent={indent}>
        <P>]{trailingComma ? "," : ""}</P>
      </Line>
    </>
  );
}
