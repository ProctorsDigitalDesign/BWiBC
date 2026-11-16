"use client";

import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { Info } from "lucide-react";

export type InfoTooltipProps = {
  content: ReactNode;
  /** Icon size in px */
  size?: number;
  /** Prefer CSS hover tooltip (FTE style) when content is short enough for .tooltip-text */
  variant?: "hover" | "anchored";
  width?: number;
  style?: CSSProperties;
  iconColor?: string;
};

/**
 * Accessible info tooltip.
 * - `hover`: uses existing .tooltip-container / .tooltip-text CSS
 * - `anchored`: React-state positioned tip (replaces the old #other-tooltip DOM hack)
 */
export function InfoTooltip({
  content,
  size = 14,
  variant = "hover",
  width = 160,
  style,
  iconColor = "#666",
}: InfoTooltipProps) {
  const tipId = useId();
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });

  if (variant === "hover") {
    return (
      <span className="tooltip-container" style={{ color: iconColor, ...style }}>
        <Info size={size} aria-hidden="true" />
        <span className="tooltip-text" role="tooltip">
          {content}
        </span>
      </span>
    );
  }

  return (
    <>
      <span
        style={{
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          cursor: "help",
          color: iconColor,
          ...style,
        }}
        onMouseEnter={(e) => {
          const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
          setCoords({
            top: rect.bottom + 6,
            left: rect.left + rect.width / 2 - width / 2,
          });
          setOpen(true);
        }}
        onMouseLeave={() => setOpen(false)}
        onFocus={(e) => {
          const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
          setCoords({
            top: rect.bottom + 6,
            left: rect.left + rect.width / 2 - width / 2,
          });
          setOpen(true);
        }}
        onBlur={() => setOpen(false)}
        tabIndex={0}
        aria-describedby={open ? tipId : undefined}
      >
        <Info size={size} aria-hidden="true" />
      </span>
      {open ? (
        <div
          id={tipId}
          role="tooltip"
          style={{
            position: "fixed",
            top: coords.top,
            left: coords.left,
            background: "#1e293b",
            color: "#f8fafc",
            padding: "0.5rem 0.75rem",
            borderRadius: "6px",
            fontSize: "0.75rem",
            lineHeight: "1.4",
            width,
            zIndex: 9999,
            boxShadow: "0 8px 32px rgba(0,0,0,0.28), 0 2px 8px rgba(0,0,0,0.16)",
            pointerEvents: "none",
            fontWeight: "normal",
            whiteSpace: "normal",
          }}
        >
          <span
            style={{
              position: "absolute",
              top: "-5px",
              left: "50%",
              transform: "translateX(-50%)",
              width: 0,
              height: 0,
              borderLeft: "5px solid transparent",
              borderRight: "5px solid transparent",
              borderBottom: "5px solid #1e293b",
            }}
          />
          {content}
        </div>
      ) : null}
    </>
  );
}
