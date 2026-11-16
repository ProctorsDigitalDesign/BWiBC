export function OtherTooltip() {
  return (
    <div
      id="other-tooltip"
      style={{
        display: "none",
        opacity: "0",
        position: "fixed",
        transform: "none",
        background: "#1e293b",
        color: "#f8fafc",
        padding: "0.5rem 0.75rem",
        borderRadius: "6px",
        fontSize: "0.75rem",
        lineHeight: "1.4",
        width: "160px",
        zIndex: 9999,
        boxShadow: "0 8px 32px rgba(0,0,0,0.28), 0 2px 8px rgba(0,0,0,0.16)",
        pointerEvents: "none",
        fontWeight: "normal",
        whiteSpace: "normal",
      }}
    >
      <span id="other-tooltip-arrow" style={{
        position: "absolute",
        top: "-5px",
        left: "50%",
        transform: "translateX(-50%)",
        width: 0,
        height: 0,
        borderLeft: "5px solid transparent",
        borderRight: "5px solid transparent",
        borderBottom: "5px solid #1e293b",
      }} />
      non-binary, intersex, prefer not to say, other
    </div>
  );
}
