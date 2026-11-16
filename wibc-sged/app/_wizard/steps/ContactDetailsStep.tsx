import { Plus, Trash2 } from "lucide-react";
import { CreditsFooter } from "../CreditsFooter";
import type { AlternativeContact, OnboardingState } from "../types";

type ContactDetailsStepProps = {
  onboarding: OnboardingState;
  onboardingErrors: Record<string, string>;
  onChange: (key: string, value: unknown) => void;
  onAltContactChange: (index: number, key: keyof AlternativeContact, value: string) => void;
  onAddAltContact: () => void;
  onRemoveAltContact: (index: number) => void;
  onNext: () => void;
};

export function ContactDetailsStep({
  onboarding,
  onboardingErrors,
  onChange,
  onAltContactChange,
  onAddAltContact,
  onRemoveAltContact,
  onNext,
}: ContactDetailsStepProps) {
  return (
    <div className="card onboarding-card" style={{ maxWidth: "700px", margin: "0 auto", padding: "2.5rem" }}>
          <div className="intake-header" style={{ textAlign: "center", marginBottom: "2rem" }}>
            <h2 style={{ fontSize: "2.5rem", color: "#000000", marginBottom: "0.5rem" }}>Contact details</h2>
            <p style={{ fontSize: "0.95rem", color: "#000000" }}>
              Please provide your contact details.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="firstName">First Name</label>
                <input
                  type="text"
                  id="firstName"
                  className="form-input"
                  style={{ border: "1px solid #FFBB2B" }}
                  value={onboarding.firstName}
                  onChange={e => onChange("firstName", e.target.value)}
                  placeholder="e.g. Jane"
                />
                {onboardingErrors.firstName && <p className="form-error">{onboardingErrors.firstName}</p>}
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="lastName">Last name</label>
                <input
                  type="text"
                  id="lastName"
                  className="form-input"
                  style={{ border: "1px solid #FFBB2B" }}
                  value={onboarding.lastName}
                  onChange={e => onChange("lastName", e.target.value)}
                  placeholder="e.g. Smith"
                />
                {onboardingErrors.lastName && <p className="form-error">{onboardingErrors.lastName}</p>}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="company">Company</label>
                <input
                  type="text"
                  id="company"
                  className="form-input"
                  style={{ border: "1px solid #FFBB2B" }}
                  value={onboarding.companyName}
                  onChange={e => onChange("companyName", e.target.value)}
                  placeholder="e.g. Acme Corp"
                />
                {onboardingErrors.companyName && <p className="form-error">{onboardingErrors.companyName}</p>}
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="jobTitle">Position/job title</label>
                <input
                  type="text"
                  id="jobTitle"
                  className="form-input"
                  style={{ border: "1px solid #FFBB2B" }}
                  value={onboarding.jobTitle}
                  onChange={e => onChange("jobTitle", e.target.value)}
                  placeholder="e.g. HR Director"
                />
                {onboardingErrors.jobTitle && <p className="form-error">{onboardingErrors.jobTitle}</p>}
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="email">Email adress</label>
              <input
                type="email"
                id="email"
                className="form-input"
                style={{ border: "1px solid #FFBB2B" }}
                value={onboarding.email}
                onChange={e => onChange("email", e.target.value)}
                placeholder="e.g. jane.smith@organisation.com"
              />
              {onboardingErrors.email && <p className="form-error">{onboardingErrors.email}</p>}
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" style={{ marginBottom: "0.5rem" }}>Is this person the Primary Contact for Charter communications?</label>
              <div style={{ display: "flex", gap: "0.75rem" }}>
                <button
                  type="button"
                  className={`btn ${onboarding.isPrimaryContact ? "btn-primary" : "btn-secondary"}`}
                  style={{ padding: "0.5rem 1.5rem", fontSize: "0.875rem" }}
                  onClick={() => onChange("isPrimaryContact", true)}
                >
                  Yes
                </button>
                <button
                  type="button"
                  className={`btn ${!onboarding.isPrimaryContact ? "btn-primary" : "btn-secondary"}`}
                  style={{ padding: "0.5rem 1.5rem", fontSize: "0.875rem" }}
                  onClick={() => onChange("isPrimaryContact", false)}
                >
                  No
                </button>
              </div>
            </div>

            {/* Alternative Contacts */}
            <div style={{ marginTop: "2rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "1rem", borderBottom: "1px solid var(--color-border-light)", marginBottom: onboarding.alternativeContacts.length > 0 ? "1.5rem" : "0" }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: "1.15rem", color: "#000000" }}>Alternative/additional contacts</h3>
                  <p style={{ margin: "0.25rem 0 0", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>Optional additional team members</p>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ padding: "0.5rem 1rem", fontSize: "0.85rem", display: "flex", gap: "0.375rem", alignItems: "center" }}
                  onClick={onAddAltContact}
                >
                  <Plus size={16} /> Add Contact
                </button>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {onboarding.alternativeContacts.map((contact, idx) => (
                  <div key={idx} className="alt-contact-card" style={{ display: "flex", flexDirection: "column", gap: "1rem", padding: "1.5rem", border: "1px solid var(--color-border)", borderRadius: "var(--radius-md)", background: "#ffffff" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                      <span style={{ fontWeight: 700, fontSize: "0.95rem", color: "#000000" }}>Contact {idx + 1}</span>
                      <button
                        type="button"
                        onClick={() => onRemoveAltContact(idx)}
                        style={{ background: "none", border: "none", color: "var(--color-error)", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.85rem", fontWeight: 500 }}
                        aria-label="Remove Contact"
                      >
                        <Trash2 size={16} /> Remove
                      </button>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">First Name</label>
                        <input type="text" className="form-input" style={{ border: "1px solid #FFBB2B" }} value={contact.firstName} onChange={e => onAltContactChange(idx, "firstName", e.target.value)} placeholder="e.g. Jane" />
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Last name</label>
                        <input type="text" className="form-input" style={{ border: "1px solid #FFBB2B" }} value={contact.lastName} onChange={e => onAltContactChange(idx, "lastName", e.target.value)} placeholder="e.g. Smith" />
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Company</label>
                        <input type="text" className="form-input" style={{ border: "1px solid #FFBB2B" }} value={contact.companyName} onChange={e => onAltContactChange(idx, "companyName", e.target.value)} placeholder="e.g. Acme Corp" />
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Position/job title</label>
                        <input type="text" className="form-input" style={{ border: "1px solid #FFBB2B" }} value={contact.jobTitle} onChange={e => onAltContactChange(idx, "jobTitle", e.target.value)} placeholder="e.g. HR Director" />
                      </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Email adress</label>
                      <input type="email" className="form-input" style={{ border: "1px solid #FFBB2B" }} value={contact.email} onChange={e => onAltContactChange(idx, "email", e.target.value)} placeholder="e.g. jane.smith@organisation.com" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="form-nav" style={{ marginTop: "1rem" }}>
              <div />
              <button type="button" className="btn btn-primary" onClick={onNext}>
                Next
              </button>
            </div>
            <CreditsFooter />
          </div>
        </div>
  );
}
