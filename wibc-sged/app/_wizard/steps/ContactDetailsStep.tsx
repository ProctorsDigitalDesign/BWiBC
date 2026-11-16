import { Plus, Trash2 } from "lucide-react";
import type { AlternativeContact, OnboardingState } from "../types";
import { StepCard, StepNav, TextField } from "../ui";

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
    <StepCard
      title="Contact details"
      subtitle="Please provide your contact details."
      bodyStyle={{ gap: "1rem" }}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <TextField
          compact
          id="firstName"
          label="First Name"
          value={onboarding.firstName}
          onChange={(v) => onChange("firstName", v)}
          error={onboardingErrors.firstName}
          placeholder="e.g. Jane"
        />
        <TextField
          compact
          id="lastName"
          label="Last name"
          value={onboarding.lastName}
          onChange={(v) => onChange("lastName", v)}
          error={onboardingErrors.lastName}
          placeholder="e.g. Smith"
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <TextField
          compact
          id="company"
          label="Company"
          value={onboarding.companyName}
          onChange={(v) => onChange("companyName", v)}
          error={onboardingErrors.companyName}
          placeholder="e.g. Acme Corp"
        />
        <TextField
          compact
          id="jobTitle"
          label="Position/job title"
          value={onboarding.jobTitle}
          onChange={(v) => onChange("jobTitle", v)}
          error={onboardingErrors.jobTitle}
          placeholder="e.g. HR Director"
        />
      </div>

      <TextField
        compact
        id="email"
        type="email"
        label="Email adress"
        value={onboarding.email}
        onChange={(v) => onChange("email", v)}
        error={onboardingErrors.email}
        placeholder="e.g. jane.smith@organisation.com"
      />

      <div className="form-group" style={{ marginBottom: 0 }}>
        <label className="form-label" style={{ marginBottom: "0.5rem" }}>
          Is this person the Primary Contact for Charter communications?
        </label>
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

      <div style={{ marginTop: "2rem" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: "1rem",
            borderBottom: "1px solid var(--color-border-light)",
            marginBottom: onboarding.alternativeContacts.length > 0 ? "1.5rem" : "0",
          }}
        >
          <div>
            <h3 style={{ margin: 0, fontSize: "1.15rem", color: "#000000" }}>
              Alternative/additional contacts
            </h3>
            <p style={{ margin: "0.25rem 0 0", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
              Optional additional team members
            </p>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            style={{
              padding: "0.5rem 1rem",
              fontSize: "0.85rem",
              display: "flex",
              gap: "0.375rem",
              alignItems: "center",
            }}
            onClick={onAddAltContact}
          >
            <Plus size={16} /> Add Contact
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {onboarding.alternativeContacts.map((contact, idx) => (
            <div
              key={idx}
              className="alt-contact-card"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                padding: "1.5rem",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-md)",
                background: "#ffffff",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "0.5rem",
                }}
              >
                <span style={{ fontWeight: 700, fontSize: "0.95rem", color: "#000000" }}>
                  Contact {idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => onRemoveAltContact(idx)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--color-error)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.375rem",
                    fontSize: "0.85rem",
                    fontWeight: 500,
                  }}
                  aria-label="Remove Contact"
                >
                  <Trash2 size={16} /> Remove
                </button>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <TextField
                  compact
                  label="First Name"
                  value={contact.firstName}
                  onChange={(v) => onAltContactChange(idx, "firstName", v)}
                  placeholder="e.g. Jane"
                />
                <TextField
                  compact
                  label="Last name"
                  value={contact.lastName}
                  onChange={(v) => onAltContactChange(idx, "lastName", v)}
                  placeholder="e.g. Smith"
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <TextField
                  compact
                  label="Company"
                  value={contact.companyName}
                  onChange={(v) => onAltContactChange(idx, "companyName", v)}
                  placeholder="e.g. Acme Corp"
                />
                <TextField
                  compact
                  label="Position/job title"
                  value={contact.jobTitle}
                  onChange={(v) => onAltContactChange(idx, "jobTitle", v)}
                  placeholder="e.g. HR Director"
                />
              </div>

              <TextField
                compact
                type="email"
                label="Email adress"
                value={contact.email}
                onChange={(v) => onAltContactChange(idx, "email", v)}
                placeholder="e.g. jane.smith@organisation.com"
              />
            </div>
          ))}
        </div>
      </div>

      <StepNav hideBack showBackSpacer onNext={onNext} />
    </StepCard>
  );
}
