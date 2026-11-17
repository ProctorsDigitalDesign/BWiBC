import type { ChangeEvent } from "react";
import { Info, Trash2, Upload } from "lucide-react";
import type { OnboardingState } from "../types";
import { InfoTooltip, NumberField, StepCard, StepNav } from "../ui";

const DEMOGRAPHIC_GUIDANCE_TOOLTIP =
  "Female and Male follow statutory binary sex categories used for HMRC / Gender Pay Gap reporting. Other is for inclusive gender identity monitoring (for example non-binary, intersex, prefer not to say, or another identity).";

const OTHER_TOOLTIP =
  "Inclusive gender identity monitoring (not statutory GPG sex categories): non-binary, intersex, prefer not to say, or other.";


const QUARTILE_ROWS = [
  {
    label: "Lower Quartile (0-25%)",
    female: "quartileLowerFemale",
    male: "quartileLowerMale",
    other: "quartileLowerNonBinary",
  },
  {
    label: "Lower Middle (25-50%)",
    female: "quartileLowerMiddleFemale",
    male: "quartileLowerMiddleMale",
    other: "quartileLowerMiddleNonBinary",
  },
  {
    label: "Upper Middle (50-75%)",
    female: "quartileUpperMiddleFemale",
    male: "quartileUpperMiddleMale",
    other: "quartileUpperMiddleNonBinary",
  },
  {
    label: "Upper Quartile (75-100%)",
    female: "quartileUpperFemale",
    male: "quartileUpperMale",
    other: "quartileUpperNonBinary",
  },
] as const;

type MetricsLogoStepProps = {
  onboarding: OnboardingState;
  onboardingErrors: Record<string, string>;
  showQuartileInfo: boolean;
  onToggleQuartileInfo: () => void;
  onChange: (key: string, value: unknown) => void;
  onLogoUpload: (e: ChangeEvent<HTMLInputElement>) => void;
  onNext: () => void;
  onBack: () => void;
};

export function MetricsLogoStep({
  onboarding,
  onboardingErrors,
  showQuartileInfo,
  onToggleQuartileInfo,
  onChange,
  onLogoUpload,
  onNext,
  onBack,
}: MetricsLogoStepProps) {
  return (
    <StepCard
      title="Metrics & logo"
      subtitle="Please provide your organisation metrics and corporate logo."
    >
      <div className="form-grid-2">
        <NumberField
          id="totalHeadcount"
          label="Total Headcount"
          value={onboarding.totalHeadcount}
          onChange={(v) => onChange("totalHeadcount", v)}
          error={onboardingErrors.totalHeadcount}
          placeholder="e.g. 120"
        />
        <NumberField
          id="totalFte"
          step="0.1"
          label={
            <>
              Total FTE
              <InfoTooltip
                content="Full-Time Equivalent (FTE): The workload of one full-time employee. E.g., two part-time employees working 0.5 each equal 1.0 FTE."
                variant="hover"
              />
            </>
          }
          value={onboarding.totalFte}
          onChange={(v) => onChange("totalFte", v)}
          error={onboardingErrors.totalFte}
          placeholder="e.g. 115.5"
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        <div>
          <span className="form-label" style={{ marginBottom: "0.25rem", display: "block" }}>
            Gender Pay Gap Data{" "}
            <span style={{ fontWeight: 400, color: "var(--color-text-muted)" }}>(optional)</span>
          </span>
          <p style={{ margin: "0 0 0.75rem", fontSize: "0.8rem", color: "var(--color-text-muted)", lineHeight: 1.5 }}>
            Workforce composition and pay quartile figures can be left blank if you do not have this data.
          </p>
          <span
            className="form-label"
            style={{
              marginBottom: "0.75rem",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.35rem",
              fontSize: "0.85rem",
            }}
          >
            Workforce composition (%)
            <InfoTooltip content={DEMOGRAPHIC_GUIDANCE_TOOLTIP} size={14} variant="hover" width={280} />
          </span>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px" }}>
            <NumberField
              compact
              hideLabel={false}
              label={<span style={{ fontSize: "0.75rem", color: "var(--color-text-muted)" }}>Female</span>}
              labelStyle={{ display: "flex", alignItems: "center", height: "20px" }}
              value={onboarding.workforceFemale}
              onChange={(v) => onChange("workforceFemale", v)}
              placeholder="%"
            />
            <NumberField
              compact
              label={<span style={{ fontSize: "0.75rem", color: "var(--color-text-muted)" }}>Male</span>}
              labelStyle={{ display: "flex", alignItems: "center", height: "20px" }}
              value={onboarding.workforceMale}
              onChange={(v) => onChange("workforceMale", v)}
              placeholder="%"
            />
            <NumberField
              compact
              label={
                <span
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--color-text-muted)",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.25rem",
                    height: "20px",
                  }}
                >
                  Other
                  <InfoTooltip content={OTHER_TOOLTIP} size={12} variant="hover" width={240} />
                </span>
              }
              value={onboarding.workforceNonBinary}
              onChange={(v) => onChange("workforceNonBinary", v)}
              placeholder="%"
            />
          </div>
        </div>

        <div>
          <span
            className="form-label"
            style={{
              marginBottom: showQuartileInfo ? "0.5rem" : "0.75rem",
              display: "flex",
              alignItems: "center",
              gap: "0.375rem",
            }}
          >
            Pay Quartile Gender Composition (%)
            <button
              type="button"
              onClick={onToggleQuartileInfo}
              style={{
                background: "none",
                border: "none",
                padding: 0,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                color: showQuartileInfo ? "var(--color-primary)" : "var(--color-text-muted)",
                opacity: showQuartileInfo ? 1 : 0.7,
                transition: "color 0.2s, opacity 0.2s",
              }}
              aria-label="Toggle quartile info"
              aria-expanded={showQuartileInfo}
            >
              <Info size={14} />
            </button>
          </span>
          <div
            style={{
              maxHeight: showQuartileInfo ? "100px" : "0",
              opacity: showQuartileInfo ? 1 : 0,
              overflow: "hidden",
              transition: "all 0.3s ease-in-out",
              marginBottom: showQuartileInfo ? "0.75rem" : "0",
              fontSize: "0.8rem",
              lineHeight: "1.6",
              color: "var(--color-text-muted)",
              fontWeight: "normal",
            }}
          >
            In the context of gender pay gap reporting, the four quartile pay bands are created by working out the
            percentage of men and women in 4 equally-sized groups, ranked from highest to lowest hourly pay.
          </div>
          <div style={{ overflowX: "auto" }}>
            <table
              className="composition-table"
              style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}
            >
              <thead>
                <tr style={{ borderBottom: "1.5px solid var(--color-border)" }}>
                  <th style={{ textAlign: "left", padding: "0.5rem" }}>Quartile</th>
                  <th style={{ textAlign: "center", padding: "0.5rem", width: "75px" }}>%</th>
                  <th style={{ textAlign: "center", padding: "0.5rem", width: "75px" }}>%</th>
                  <th
                    style={{
                      textAlign: "center",
                      padding: "0.5rem",
                      width: "75px",
                      whiteSpace: "nowrap",
                      textTransform: "none",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.25rem",
                        justifyContent: "center",
                      }}
                    >
                      %
                      <InfoTooltip content={OTHER_TOOLTIP} size={12} variant="hover" width={240} />
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {QUARTILE_ROWS.map((row) => (
                  <tr key={row.label} style={{ borderBottom: "1px solid var(--color-border-light)" }}>
                    <td style={{ padding: "0.5rem" }}>
                      <strong>{row.label}</strong>
                    </td>
                    <td style={{ padding: "0 4px" }}>
                      <NumberField
                        compact
                        hideLabel
                        label=""
                        value={onboarding[row.female]}
                        onChange={(v) => onChange(row.female, v)}
                        inputClassName="form-input text-center"
                        inputStyle={{ padding: "0.25rem" }}
                        groupStyle={{ marginBottom: 0 }}
                      />
                    </td>
                    <td style={{ padding: "0 4px" }}>
                      <NumberField
                        compact
                        hideLabel
                        label=""
                        value={onboarding[row.male]}
                        onChange={(v) => onChange(row.male, v)}
                        inputClassName="form-input text-center"
                        inputStyle={{ padding: "0.25rem" }}
                        groupStyle={{ marginBottom: 0 }}
                      />
                    </td>
                    <td style={{ padding: "0 4px" }}>
                      <NumberField
                        compact
                        hideLabel
                        label=""
                        value={onboarding[row.other]}
                        onChange={(v) => onChange(row.other, v)}
                        inputClassName="form-input text-center"
                        inputStyle={{ padding: "0.25rem" }}
                        groupStyle={{ marginBottom: 0 }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        {onboarding.logoPreview ? (
          <div
            style={{
              display: "flex",
              gap: "1.5rem",
              alignItems: "center",
              padding: "1.25rem",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-md)",
              backgroundColor: "var(--color-surface-2)",
            }}
          >
            <div
              style={{
                width: "80px",
                height: "80px",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-sm)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "0.5rem",
                backgroundColor: "#fff",
              }}
            >
              <img
                src={onboarding.logoPreview}
                alt="Logo preview"
                style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 600, fontSize: "0.95rem", color: "var(--color-text)", margin: 0 }}>
                Logo Uploaded
              </p>
              <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", margin: "0.25rem 0 0" }}>
                Your corporate logo is ready for the Charter.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onChange("logoPreview", "")}
              className="btn btn-secondary"
              style={{
                padding: "0.5rem 1rem",
                color: "var(--color-error)",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                borderColor: "var(--color-border)",
                backgroundColor: "var(--color-surface)",
              }}
            >
              <Trash2 size={16} /> Remove
            </button>
          </div>
        ) : (
          <div
            style={{
              border: "2px dashed var(--color-border)",
              borderRadius: "var(--radius-md)",
              padding: "1.25rem",
              textAlign: "center",
              position: "relative",
              backgroundColor: "var(--color-surface-2)",
            }}
          >
            <input
              type="file"
              accept="image/png, image/svg+xml, image/jpeg, image/jpg"
              onChange={onLogoUpload}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                opacity: 0,
                cursor: "pointer",
              }}
            />
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
              }}
            >
              <Upload size={20} className="text-muted" style={{ pointerEvents: "none" }} />
              <span className="text-muted" style={{ fontSize: "0.85rem", pointerEvents: "none" }}>
                Click to select corporate logo
              </span>
            </div>
          </div>
        )}
        <p
          className="text-muted"
          style={{ fontSize: "0.75rem", color: "#666", marginTop: "0.25rem", lineHeight: "1.4" }}
        >
          Upon completion of the GED you will become a ‘supporter’ of the charter, please upload your logo so that we
          can display it on our website
        </p>
      </div>

      <StepNav onBack={onBack} onNext={onNext} nextLabel="Proceed to Payment" />
    </StepCard>
  );
}
