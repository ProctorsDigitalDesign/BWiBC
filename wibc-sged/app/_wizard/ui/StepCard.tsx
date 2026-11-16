import type { CSSProperties, ReactNode } from "react";

export type StepCardProps = {
  title?: ReactNode;
  subtitle?: ReactNode;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  headerStyle?: CSSProperties;
  bodyStyle?: CSSProperties;
  /** When false, skip the standard intake header block */
  showHeader?: boolean;
};

export function StepCard({
  title,
  subtitle,
  children,
  className = "card onboarding-card",
  style,
  headerStyle,
  bodyStyle,
  showHeader = true,
}: StepCardProps) {
  return (
    <div
      className={className}
      style={{ maxWidth: "700px", margin: "0 auto", padding: "2.5rem", ...style }}
    >
      {showHeader && (title || subtitle) ? (
        <div
          className="intake-header"
          style={{ textAlign: "center", marginBottom: "2rem", ...headerStyle }}
        >
          {title ? (
            <h2 style={{ fontSize: "2.5rem", color: "#000000", marginBottom: "0.5rem" }}>
              {title}
            </h2>
          ) : null}
          {subtitle ? (
            <p style={{ fontSize: "0.95rem", color: "#000000" }}>{subtitle}</p>
          ) : null}
        </div>
      ) : null}
      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", ...bodyStyle }}>
        {children}
      </div>
    </div>
  );
}
