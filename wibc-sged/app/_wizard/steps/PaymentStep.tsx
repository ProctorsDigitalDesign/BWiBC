import { AlertCircle, Loader2 } from "lucide-react";
import { StepCard, StepNav } from "../ui";

type PaymentStepProps = {
  submitError: string;
  isPaying: boolean;
  isRedirectingToStripe: boolean;
  onCheckout: () => void;
  onBack: () => void;
};

export function PaymentStep({
  submitError,
  isPaying,
  isRedirectingToStripe,
  onCheckout,
  onBack,
}: PaymentStepProps) {
  return (
    <StepCard
      className="card payment-card"
      style={{ maxWidth: "560px", padding: "3rem" }}
      headerStyle={{ borderBottom: "none", paddingBottom: 0 }}
      title="Supporter contribution"
      subtitle={
        <>
          A contribution of <strong>£150</strong> is required to support the charter and access the gender equity
          analysis tool.
        </>
      }
      bodyStyle={{ gap: 0 }}
    >
      <p style={{ fontSize: "0.8rem", color: "#666666", marginTop: "-1.25rem", marginBottom: "1.5rem", lineHeight: "1.4", textAlign: "center" }}>
        There is no fee for existing charter signatories, you should have been contacted with a signatory access code,
        please contact us with any issues at{" "}
        <a
          href="mailto:info@womeninbusinesscharter.org"
          style={{ color: "#666666", textDecoration: "underline", fontWeight: "600" }}
        >
          info@womeninbusinesscharter.org
        </a>
      </p>

      <div
        style={{
          background: "#ffffff",
          padding: "1.5rem",
          borderRadius: "var(--radius-md)",
          border: "2px solid #FFBB2B",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "1.5rem",
          marginBottom: "1.5rem",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
        }}
      >
        <div style={{ flex: 1 }}>
          <span
            style={{
              fontWeight: 700,
              display: "block",
              fontSize: "1.1rem",
              color: "#000000",
              marginBottom: "0.35rem",
            }}
          >
            WiBC Supporter Subscription
          </span>
          <span style={{ fontSize: "0.85rem", color: "#666666", lineHeight: "1.5", display: "block" }}>
            Includes diagnostic report with actionable path to gender equity.
          </span>
        </div>
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <span style={{ fontSize: "1.85rem", fontWeight: 800, color: "#FFBB2B", lineHeight: "1" }}>£150.00</span>
          <span
            style={{
              display: "block",
              fontSize: "0.75rem",
              color: "#888888",
              marginTop: "0.35rem",
              fontWeight: 500,
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            One-time fee
          </span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: "0.5rem",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--color-text-muted)",
          fontSize: "0.8rem",
          marginBottom: "1.5rem",
          marginTop: "-0.5rem",
        }}
      >
        <span>Secured via Stripe gateway</span>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onCheckout();
        }}
      >
        {submitError ? (
          <div className="error-banner" style={{ marginBottom: "1rem" }}>
            <AlertCircle size={20} />
            <span>{submitError}</span>
          </div>
        ) : null}

        <StepNav
          onBack={onBack}
          backDisabled={isPaying}
          nextType="submit"
          nextDisabled={isRedirectingToStripe}
          nextLabel={
            isRedirectingToStripe ? (
              <>
                <Loader2 size={16} aria-hidden="true" style={{ animation: "spin 0.8s linear infinite" }} />
                Redirecting to Stripe...
              </>
            ) : (
              "Proceed"
            )
          }
          nextStyle={{ minWidth: "160px", justifyContent: "center" }}
          style={{ marginTop: "2rem" }}
        />
      </form>
    </StepCard>
  );
}
