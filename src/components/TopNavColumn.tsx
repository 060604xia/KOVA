"use client";

import React from "react";
import type { MorphColumn } from "@/data/navConfig";

interface TopNavColumnProps {
  column: MorphColumn;
  isParentMode: boolean;
  isDrawerOpen: boolean;
  mobileMenuOpen: boolean;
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
  mobileMenuOpen,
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
      className={`relative w-fit flex-col items-start ${
        mobileMenuOpen ? "flex" : "hidden md:flex"
      }`}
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
  isParentMode: boolean;
  isDrawerOpen: boolean;
  mobileMenuOpen: boolean;
  onHover: () => void;
  onTogglePin: () => void;
  onToggleMobileMenu: () => void;
  onSelect: (label: string) => void;
  registerHeroSearch: (el: HTMLButtonElement | null) => void;
}

export function TopNavUtilityColumn({
  isParentMode,
  isDrawerOpen,
  mobileMenuOpen,
  onHover,
  onTogglePin,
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
            onClick={() => {
              if (isParentMode) onTogglePin();
            }}
            className="h-[16px] text-right text-[10px] leading-[16px] tracking-[0.08em] text-white uppercase transition-opacity hover:opacity-55 focus:outline-none"
          >
            VAULT (0)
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
