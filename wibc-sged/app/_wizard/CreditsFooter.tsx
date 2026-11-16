export function CreditsFooter() {
  return (
    <div style={{ textAlign: "center", marginTop: "1.5rem", color: "var(--color-text)", fontFamily: "Aptos, system-ui, sans-serif", fontSize: "0.85rem" }}>
      Powered by{" "}
      <a
        href="https://www.proctorsgroup.com/"
        target="_blank"
        rel="noreferrer"
        style={{
          color: "#000",
          textDecoration: "none",
          fontWeight: 600,
          transition: "opacity 0.2s"
        }}
        onMouseEnter={e => e.currentTarget.style.opacity = "0.7"}
        onMouseLeave={e => e.currentTarget.style.opacity = "1"}
      >
        Proctor + Stevenson
      </a>
    </div>
  );
}
