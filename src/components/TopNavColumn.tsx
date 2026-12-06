"use client";

import React from "react";
import type { MorphColumn } from "@/data/navConfig";

interface TopNavColumnProps {
  column: MorphColumn;
  isParentMode: boolean;
  isDrawerOpen: boolean;
  onHover: () => void;
  onTogglePin: () => void;
  onSelect: (label: string) => void;
  registerHeroItem: (idx: number, el: HTMLButtonElement | null) => void;
  registerParentButton: (el: HTMLButtonElement | null) => void;
}

export function TopNavColumn({
  column,
  isParentMode,
  isDrawerOpen,
  onHover,
  onTogglePin,
  onSelect,
  registerHeroItem,
  registerParentButton,
}: TopNavColumnProps) {
  return (
    <nav
      aria-label={column.parentLabel}
      data-nav-col={column.id}
      data-drawer-open={isDrawerOpen ? "true" : "false"}
      onMouseEnter={() => {
        if (isParentMode) onHover();
      }}
      className="relative hidden w-fit flex-col items-start md:flex"
    >
      {/* Layer 1: Hero Multi-Row List (1:1 scroll-scrubbed upward inside individual masks) */}
      <div
        aria-hidden={isParentMode}
        className="flex flex-col items-start gap-[2px]"
      >
        {column.items.map((label, idx) => (
          <div key={label} className="h-[16px] overflow-hidden">
            <button
              ref={(el) => registerHeroItem(idx, el)}
              type="button"
              tabIndex={isParentMode ? -1 : 0}
              onClick={() => onSelect(label)}
              className="block h-[16px] text-left text-[10px] leading-[16px] tracking-[0.08em] text-white uppercase will-change-transform hover:opacity-55 focus:outline-none"
            >
              {label}
            </button>
          </div>
        ))}
      </div>

      {/* Layer 2: Parent Anchor + Compact Curtain Waterfall Drawer */}
      <div className="pointer-events-none absolute top-0 left-0 flex flex-col items-start">
        <div
          className={`h-[16px] overflow-hidden ${
            isParentMode ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <button
            ref={registerParentButton}
            type="button"
            tabIndex={isParentMode ? 0 : -1}
            aria-expanded={isDrawerOpen}
            onClick={() => {
              if (isParentMode) onTogglePin();
            }}
            style={{ opacity: 0, transform: "translate3d(0, 108%, 0)" }}
            className="block h-[16px] whitespace-nowrap text-left text-[10px] leading-[16px] tracking-[0.08em] text-white uppercase will-change-transform focus:outline-none"
          >
            <span
              className={`inline-block transition-opacity duration-200 ease-out ${
                isDrawerOpen ? "opacity-40" : "opacity-100"
              }`}
            >
              {column.parentLabel}
            </span>
          </button>
        </div>

        <div
          aria-hidden={!isDrawerOpen}
          className={`flex flex-col items-start gap-[4px] pt-[12px] ${
            isDrawerOpen ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          {column.items.map((label, idx) => {
            const rev = column.items.length - 1 - idx;
            return (
              <div key={label} className="h-[16px] overflow-hidden">
                <button
                  type="button"
                  tabIndex={isDrawerOpen ? 0 : -1}
                  onClick={() => onSelect(label)}
                  style={{
                    transitionDelay: `${isDrawerOpen ? 60 + idx * 28 : rev * 16}ms`,
                  }}
                  className={`block h-[16px] whitespace-nowrap text-left text-[10px] leading-[16px] tracking-[0.08em] text-white uppercase motion-reduce:transition-none focus:outline-none ${
                    isDrawerOpen
                      ? "translate-y-0 opacity-100 transition-[transform,opacity] duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-55"
                      : "-translate-y-[110%] opacity-0 transition-[transform,opacity] duration-[180ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
                  }`}
                >
                  {label}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

interface TopNavUtilityColumnProps {
  vaultCount: number;
  isParentMode: boolean;
  isDrawerOpen: boolean;
  mobileMenuOpen: boolean;
  onHover: () => void;
  onOpenVault: () => void;
  onToggleMobileMenu: () => void;
  onSelect: (label: string) => void;
  registerHeroSearch: (el: HTMLButtonElement | null) => void;
}

export function TopNavUtilityColumn({
  vaultCount,
  isParentMode,
  isDrawerOpen,
  mobileMenuOpen,
  onHover,
  onOpenVault,
  onToggleMobileMenu,
  onSelect,
  registerHeroSearch,
}: TopNavUtilityColumnProps) {
  return (
    <div className="flex justify-end">
      <div
        data-nav-col="right"
        data-drawer-open={isDrawerOpen ? "true" : "false"}
        onMouseEnter={() => {
          if (isParentMode) onHover();
        }}
        className="pointer-events-none relative flex w-fit flex-col items-end"
      >
        <div className="pointer-events-auto flex items-center gap-3.5">
          <button
            type="button"
            onClick={onOpenVault}
            className="h-[16px] text-right text-[10px] leading-[16px] tracking-[0.08em] text-white uppercase transition-opacity hover:opacity-55 focus:outline-none"
          >
            VAULT ({vaultCount})
          </button>
          <button
            type="button"
            onClick={onToggleMobileMenu}
            className="h-[16px] text-right text-[10px] leading-[16px] tracking-[0.08em] text-white uppercase transition-opacity hover:opacity-55 md:hidden"
          >
            {mobileMenuOpen ? "CLOSE" : "INDEX"}
          </button>
        </div>

        <div aria-hidden={isParentMode} className="mt-[2px] h-[16px] overflow-hidden">
          <button
            ref={registerHeroSearch}
            type="button"
            tabIndex={isParentMode ? -1 : 0}
            onClick={() => onSelect("SEARCH")}
            className="block h-[16px] text-right text-[10px] leading-[16px] tracking-[0.08em] text-white uppercase will-change-transform hover:opacity-55 focus:outline-none"
          >
            SEARCH
          </button>
        </div>

        <div
          aria-hidden={!isDrawerOpen}
          className={`absolute top-[16px] right-0 pt-[12px] ${
            isDrawerOpen ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <div className="h-[16px] overflow-hidden">
            <button
              type="button"
              tabIndex={isDrawerOpen ? 0 : -1}
              onClick={() => onSelect("SEARCH")}
              className={`block h-[16px] text-right text-[10px] leading-[16px] tracking-[0.08em] text-white uppercase motion-reduce:transition-none focus:outline-none ${
                isDrawerOpen
                  ? "translate-y-0 opacity-100 transition-[transform,opacity] delay-[60ms] duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-55"
                  : "-translate-y-[110%] opacity-0 transition-[transform,opacity] duration-[180ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
              }`}
            >
              SEARCH
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface MobileNavSheetProps {
  open: boolean;
  columns: MorphColumn[];
  onSelect: (label: string) => void;
}

export function MobileNavSheet({
  open,
  columns,
  onSelect,
}: MobileNavSheetProps) {
  if (!open) return null;
  return (
    <div
      data-mobile-nav-sheet="true"
      className="fixed inset-x-0 top-0 z-[39] border-b border-[#E5E5E5] bg-white px-5 pt-16 pb-7 text-[#0A0A0A] md:hidden"
    >
      <div className="grid grid-cols-2 gap-x-6 gap-y-6">
        {columns.map((col) => (
          <div key={col.id} className="space-y-2">
            <p className="text-[10px] font-semibold tracking-[0.16em] text-[#8A8A8A] uppercase">
              {col.parentLabel}
            </p>
            <div className="flex flex-col items-start gap-1.5">
              {col.items.map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => onSelect(label)}
                  className="text-left text-[11px] tracking-[0.12em] text-[#0A0A0A] uppercase transition-opacity hover:opacity-55"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 border-t border-[#E5E5E5] pt-4">
        <button
          type="button"
          onClick={() => onSelect("SEARCH")}
          className="text-[11px] font-semibold tracking-[0.14em] text-[#0A0A0A] uppercase transition-opacity hover:opacity-55"
        >
          BROWSE ALL PIECES →
        </button>
      </div>
    </div>
  );
}
