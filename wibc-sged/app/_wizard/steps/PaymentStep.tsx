import { AlertCircle, Loader2 } from "lucide-react";
import { CreditsFooter } from "../CreditsFooter";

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
    <div className="card payment-card" style={{ maxWidth: "560px", margin: "0 auto", padding: "3rem" }}>
          <div className="intake-header" style={{ textAlign: "center", marginBottom: "2rem", borderBottom: "none", paddingBottom: 0 }}>
            <h2 style={{ fontSize: "2.5rem", color: "#000000", marginBottom: "0.5rem" }}>Supporter contribution</h2>
            <p style={{ fontSize: "0.95rem", color: "#000000" }}>
              A contribution of <strong>£150</strong> is required to support the charter and access the gender equity analysis tool.
            </p>
            <p style={{ fontSize: "0.8rem", color: "#666666", marginTop: "0.75rem", lineHeight: "1.4" }}>
              There is no fee for existing charter signatories, you should have been contacted with a signatory access code, please contact us with any issues at{" "}
              <a href="mailto:info@womeninbusinesscharter.org" style={{ color: "#666666", textDecoration: "underline", fontWeight: "600" }}>
                info@womeninbusinesscharter.org
              </a>
            </p>
          </div>

          <div style={{ background: "#ffffff", padding: "1.5rem", borderRadius: "var(--radius-md)", border: "2px solid #FFBB2B", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1.5rem", marginBottom: "1.5rem", boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)" }}>
            <div style={{ flex: 1 }}>
              <span style={{ fontWeight: 700, display: "block", fontSize: "1.1rem", color: "#000000", marginBottom: "0.35rem" }}>WiBC Supporter Subscription</span>
              <span style={{ fontSize: "0.85rem", color: "#666666", lineHeight: "1.5", display: "block" }}>Includes diagnostic report with actionable path to gender equity.</span>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <span style={{ fontSize: "1.85rem", fontWeight: 800, color: "#FFBB2B", lineHeight: "1" }}>£150.00</span>
              <span style={{ display: "block", fontSize: "0.75rem", color: "#888888", marginTop: "0.35rem", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.5px" }}>One-time fee</span>
            </div>
          </div>

          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", justifyContent: "center", color: "var(--color-text-muted)", fontSize: "0.8rem", marginBottom: "1.5rem", marginTop: "-0.5rem" }}>
            <span>Secured via Stripe gateway</span>
          </div>

          <form onSubmit={e => { e.preventDefault(); onCheckout(); }}>
        
            {submitError && (
              <div className="error-banner" style={{ marginBottom: "1rem" }}>
                <AlertCircle size={20} />
                <span>{submitError}</span>
              </div>
            )}

            <div className="form-nav" style={{ marginTop: "2rem" }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onBack}
                disabled={isPaying}
              >
                Back
              </button>
          
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isRedirectingToStripe}
                style={{ minWidth: "160px", justifyContent: "center" }}
              >
                {isRedirectingToStripe ? (
                  <>
                    <Loader2 size={16} aria-hidden="true" style={{ animation: "spin 0.8s linear infinite" }} />
                    Redirecting to Stripe...
                  </>
                ) : (
                  "Proceed"
                )}
              </button>
            </div>
          </form>
          <CreditsFooter />
        </div>
  );
}
