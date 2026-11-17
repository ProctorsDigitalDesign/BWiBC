"use client";

import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { Info } from "lucide-react";

export type InfoTooltipProps = {
  content: ReactNode;
  size?: number;
  variant?: "hover" | "anchored";
  width?: number;
  style?: CSSProperties;
  iconColor?: string;
};

/** `hover` uses .tooltip-text CSS; `anchored` positions under the icon (overflow-safe). */
export function InfoTooltip({
  content,
  size = 14,
  variant = "hover",
  width = 260,
  style,
  iconColor = "#666",
}: InfoTooltipProps) {
  const tipId = useId();
  const [open, setOpen] = useState(false);

  if (variant === "hover") {
    return (
      <span className="tooltip-container" style={{ color: iconColor, ...style }}>
        <Info size={size} aria-hidden="true" />
        <span className="tooltip-text" role="tooltip" style={{ width }}>
          {content}
        </span>
      </span>
    );
  }

  return (
    <span
      className="info-tooltip-anchored"
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        cursor: "help",
        color: iconColor,
        ...style,
      }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      tabIndex={0}
      aria-describedby={open ? tipId : undefined}
    >
      <Info size={size} aria-hidden="true" />
      {open ? (
        <span
          id={tipId}
          role="tooltip"
          className="info-tooltip-anchored-tip"
          style={{ width }}
        >
          {content}
        </span>
      ) : null}
    </span>
  );
}
