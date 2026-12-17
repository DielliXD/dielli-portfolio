"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import type { ReactNode } from "react";
import { CommandPalette } from "../command/command-palette";
import { PaletteProvider } from "../command/palette-context";
import { TerminalDrawer, TerminalProvider } from "../command/terminal-drawer";
import { ToastProvider } from "../ui/toast";
import { ConsoleGreeting } from "./console-greeting";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <ToastProvider>
          <TerminalProvider>
            <PaletteProvider>
              {children}
              <CommandPalette />
              <TerminalDrawer />
              <ConsoleGreeting />
            </PaletteProvider>
          </TerminalProvider>
        </ToastProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
