import { StepNav } from "../ui";

type IntroStepProps = {
  onNext: () => void;
  onBack: () => void;
};

export function IntroStep({ onNext, onBack }: IntroStepProps) {
  return (
    <div
      className="card intro-card"
      style={{ textAlign: "center", padding: "4rem 3rem", maxWidth: "884px", margin: "0 auto" }}
    >
      <div style={{ marginBottom: "1.5rem", display: "flex", justifyContent: "center" }}>
        <img
          src="/step1-icon.svg"
          alt="Building icon"
          style={{ width: "72px", height: "72px", borderRadius: "50%" }}
        />
      </div>
      <h1 style={{ marginBottom: "1rem", fontSize: "2.5rem" }}>Gender equity diagnostic</h1>
      <p
        style={{
          fontSize: "16px",
          color: "var(--color-text)",
          maxWidth: "718px",
          margin: "0 auto 2rem",
          lineHeight: 1.6,
        }}
      >
        Welcome to the Women in Business Charter&apos;s Gender Equity Diagnostic. This tool helps you assess your
        organisation&apos;s maturity across 7 key goals related to gender equity in the workplace.
      </p>

      <div
        style={{
          background: "var(--color-surface)",
          padding: "2rem",
          borderRadius: "var(--radius-md)",
          textAlign: "left",
          maxWidth: "718px",
          margin: "0 auto 2.5rem",
          border: "1px solid #FFBB2B",
        }}
      >
        <h3 style={{ fontSize: "1.25rem", marginBottom: "1rem", color: "#000000" }}>How to take the assessment</h3>
        <ul
          style={{
            paddingLeft: "1.5rem",
            color: "var(--color-text)",
            fontSize: "1rem",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            lineHeight: 1.6,
          }}
        >
          <li style={{ listStyleType: "disc" }}>
            You&apos;ll be asked a single maturity question across 7 key goals.
          </li>
          <li style={{ listStyleType: "disc" }}>
            For each goal, select the option that best reflects your current organisational practice. You&apos;ll have
            the opportunity for a more granular assessment once you&apos;ve run this initial diagnostic.
          </li>
          <li style={{ listStyleType: "disc" }}>The assessment takes approximately 30 minutes to complete.</li>
          <li style={{ listStyleType: "disc" }}>
            At the end, you&apos;ll receive a detailed maturity scorecard and recommended next steps.
          </li>
        </ul>
      </div>

      <StepNav
        onBack={onBack}
        onNext={onNext}
        nextLabel="Start diagnostic"
        justify="center"
        gap="1rem"
        style={{ marginTop: 0 }}
      />
    </div>
  );
}
