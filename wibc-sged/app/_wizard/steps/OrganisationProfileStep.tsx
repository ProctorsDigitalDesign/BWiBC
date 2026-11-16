import { CreditsFooter } from "../CreditsFooter";
import type { OnboardingState } from "../types";

type OrganisationProfileStepProps = {
  onboarding: OnboardingState;
  onboardingErrors: Record<string, string>;
  onChange: (key: string, value: unknown) => void;
  onNext: () => void;
  onBack: () => void;
};

export function OrganisationProfileStep({
  onboarding,
  onboardingErrors,
  onChange,
  onNext,
  onBack,
}: OrganisationProfileStepProps) {
  return (
    <div className="card onboarding-card" style={{ maxWidth: "700px", margin: "0 auto", padding: "2.5rem" }}>
          <div className="intake-header" style={{ textAlign: "center", marginBottom: "2rem" }}>
            <h2 style={{ fontSize: "2.5rem", color: "#000000", marginBottom: "0.5rem" }}>Organisation profile</h2>
            <p style={{ fontSize: "0.95rem", color: "#000000" }}>
              Please provide your organisation details.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="form-group">
              <label className="form-label" htmlFor="companyName">Name of Business / Organisation</label>
              <input
                type="text"
                id="companyName"
                className="form-input"
                style={{ border: "1px solid #FFBB2B" }}
                value={onboarding.companyName}
                onChange={e => onChange("companyName", e.target.value)}
                placeholder="e.g. Bristol Tech Solutions"
              />
              {onboardingErrors.companyName && <p className="form-error">{onboardingErrors.companyName}</p>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="physicalAddress">Physical Business Address (Headquarters / Regional Office)</label>
              <input
                type="text"
                id="physicalAddress"
                className="form-input"
                style={{ border: "1px solid #FFBB2B" }}
                value={onboarding.physicalAddress}
                onChange={e => onChange("physicalAddress", e.target.value)}
                placeholder="e.g. 10 Temple Way, Bristol, BS2 0BY"
              />
              {onboardingErrors.physicalAddress && <p className="form-error">{onboardingErrors.physicalAddress}</p>}
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label" htmlFor="industrySector">Sector / Industry Classification</label>
                <select
                  id="industrySector"
                  className="form-select"
                  style={{ border: "1px solid #FFBB2B" }}
                  value={onboarding.industrySector}
                  onChange={e => onChange("industrySector", e.target.value)}
                >
                  <option value="">Select industry classification...</option>
                  <option value="Professional Services">Professional Services</option>
                  <option value="Tech">Tech / Information & Communication</option>
                  <option value="Manufacturing">Manufacturing & Engineering</option>
                  <option value="Healthcare">Healthcare & Life Sciences</option>
                  <option value="Education">Education & Academies</option>
                  <option value="Construction">Construction & Real Estate</option>
                  <option value="Finance">Financial & Insurance Services</option>
                  <option value="Retail">Retail & Consumer Goods</option>
                  <option value="Public Sector">Public Sector & Government</option>
                  <option value="Other">Other Services</option>
                </select>
                {onboardingErrors.industrySector && <p className="form-error">{onboardingErrors.industrySector}</p>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="description">Products & Services Description</label>
                <input
                  type="text"
                  id="description"
                  className="form-input"
                  style={{ border: "1px solid #FFBB2B" }}
                  value={onboarding.description}
                  onChange={e => onChange("description", e.target.value)}
                  placeholder="e.g. Software products, consulting..."
                />
                {onboardingErrors.description && <p className="form-error">{onboardingErrors.description}</p>}
              </div>
            </div>

            <div className="form-nav" style={{ marginTop: "1rem" }}>
              <button type="button" className="btn btn-secondary" onClick={onBack}>
                Back
              </button>
              <button type="button" className="btn btn-primary" onClick={onNext}>
                Next
              </button>
            </div>
            <CreditsFooter />
          </div>
        </div>
  );
}
