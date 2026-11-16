import type { ChangeEvent } from "react";
import { Info, Trash2, Upload } from "lucide-react";
import { CreditsFooter } from "../CreditsFooter";
import type { OnboardingState } from "../types";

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
    <div className="card onboarding-card" style={{ maxWidth: "700px", margin: "0 auto", padding: "2.5rem" }}>
          <div className="intake-header" style={{ textAlign: "center", marginBottom: "2rem" }}>
            <h2 style={{ fontSize: "2.5rem", color: "#000000", marginBottom: "0.5rem" }}>Metrics & logo</h2>
            <p style={{ fontSize: "0.95rem", color: "#000000" }}>
              Please provide your organisation metrics and corporate logo.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label" htmlFor="totalHeadcount">Total Headcount</label>
                <input
                  type="number"
                  id="totalHeadcount"
                  className="form-input"
                  style={{ border: "1px solid #FFBB2B" }}
                  value={onboarding.totalHeadcount}
                  onChange={e => onChange("totalHeadcount", e.target.value)}
                  placeholder="e.g. 120"
                />
                {onboardingErrors.totalHeadcount && <p className="form-error">{onboardingErrors.totalHeadcount}</p>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="totalFte" style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
                  Total FTE
                  <span className="tooltip-container" style={{ color: "#666" }}>
                    <Info size={14} />
                    <span className="tooltip-text">
                      Full-Time Equivalent (FTE): The workload of one full-time employee. E.g., two part-time employees working 0.5 each equal 1.0 FTE.
                    </span>
                  </span>
                </label>
                <input
                  type="number"
                  step="0.1"
                  id="totalFte"
                  className="form-input"
                  style={{ border: "1px solid #FFBB2B" }}
                  value={onboarding.totalFte}
                  onChange={e => onChange("totalFte", e.target.value)}
                  placeholder="e.g. 115.5"
                />
                {onboardingErrors.totalFte && <p className="form-error">{onboardingErrors.totalFte}</p>}
              </div>
            </div>

            {/* Gender Composition */}
            <div>
              <span className="form-label" style={{ marginBottom: "0.75rem", display: "block" }}>Optional Gender Pay Gap Data</span>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px" }}>
                <div>
                  <label style={{ fontSize: "0.75rem", color: "var(--color-text-muted)", display: "flex", alignItems: "center", height: "20px" }}>Female</label>
                  <input
                    type="number"
                    placeholder="%"
                    className="form-input"
                    style={{ border: "1px solid #FFBB2B" }}
                    value={onboarding.workforceFemale}
                    onChange={e => onChange("workforceFemale", e.target.value)}
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.75rem", color: "var(--color-text-muted)", display: "flex", alignItems: "center", height: "20px" }}>Male</label>
                  <input
                    type="number"
                    placeholder="%"
                    className="form-input"
                    style={{ border: "1px solid #FFBB2B" }}
                    value={onboarding.workforceMale}
                    onChange={e => onChange("workforceMale", e.target.value)}
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.75rem", color: "var(--color-text-muted)", display: "flex", alignItems: "center", gap: "0.25rem", height: "20px" }}>
                    Other
                    <span
                      style={{ position: "relative", display: "inline-flex", alignItems: "center", cursor: "help" }}
                      onMouseEnter={e => {
                        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                        const tip = document.getElementById("other-tooltip");
                        if (tip) {
                          tip.style.display = "block";
                          tip.style.top = (rect.bottom + 6) + "px";
                          tip.style.left = (rect.left + rect.width / 2 - 80) + "px";
                          tip.style.opacity = "1";
                          tip.style.transition = "opacity 0.2s ease-in-out";
                        }
                      }}
                      onMouseLeave={() => {
                        const tip = document.getElementById("other-tooltip");
                        if (tip) { tip.style.opacity = "0"; setTimeout(() => { if (tip.style.opacity === "0") tip.style.display = "none"; }, 200); }
                      }}
                    >
                      <Info size={12} />
                    </span>
                  </label>
                  <input
                    type="number"
                    placeholder="%"
                    className="form-input"
                    style={{ border: "1px solid #FFBB2B" }}
                    value={onboarding.workforceNonBinary}
                    onChange={e => onChange("workforceNonBinary", e.target.value)}
                  />
                </div>
              </div>
              {onboardingErrors.composition && <p className="form-error" style={{ marginTop: "0.5rem" }}>{onboardingErrors.composition}</p>}
            </div>

            {/* Pay Quartiles */}
            <div style={{ marginTop: "1rem" }}>
              <span className="form-label" style={{ marginBottom: showQuartileInfo ? "0.5rem" : "0.75rem", display: "flex", alignItems: "center", gap: "0.375rem" }}>
                Pay Quartile Gender Composition (%)
                <button
                  type="button"
                  onClick={onToggleQuartileInfo}
                  style={{ background: "none", border: "none", padding: 0, cursor: "pointer", display: "inline-flex", alignItems: "center", color: showQuartileInfo ? "var(--color-primary)" : "var(--color-text-muted)", opacity: showQuartileInfo ? 1 : 0.7, transition: "color 0.2s, opacity 0.2s" }}
                  aria-label="Toggle quartile info"
                >
                  <Info size={14} />
                </button>
              </span>
              <div style={{
                maxHeight: showQuartileInfo ? "100px" : "0",
                opacity: showQuartileInfo ? 1 : 0,
                overflow: "hidden",
                transition: "all 0.3s ease-in-out",
                marginBottom: showQuartileInfo ? "0.75rem" : "0",
                fontSize: "0.8rem",
                lineHeight: "1.6",
                color: "var(--color-text-muted)",
                fontWeight: "normal",
              }}>
                In the context of gender pay gap reporting, the four quartile pay bands are created by working out the percentage of men and women in 4 equally-sized groups, ranked from highest to lowest hourly pay.
              </div>
            <div style={{ overflowX: "auto" }}>
              <table className="composition-table" style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
                <thead>
                  <tr style={{ borderBottom: "1.5px solid var(--color-border)" }}>
                    <th style={{ textAlign: "left", padding: "0.5rem" }}>Quartile</th>
                    <th style={{ textAlign: "center", padding: "0.5rem", width: "75px" }}>%</th>
                    <th style={{ textAlign: "center", padding: "0.5rem", width: "75px" }}>%</th>
                    <th style={{ textAlign: "center", padding: "0.5rem", width: "75px", whiteSpace: "nowrap", textTransform: "none" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem", justifyContent: "center" }}>
                        %
                        <span
                          style={{ position: "relative", display: "inline-flex", alignItems: "center", cursor: "help" }}
                          onMouseEnter={e => {
                            const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                            const tip = document.getElementById("other-tooltip");
                            if (tip) {
                              tip.style.display = "block";
                              tip.style.top = (rect.bottom + 6) + "px";
                              tip.style.left = (rect.left + rect.width / 2 - 80) + "px";
                              tip.style.opacity = "1";
                              tip.style.transition = "opacity 0.2s ease-in-out";
                            }
                          }}
                          onMouseLeave={() => {
                            const tip = document.getElementById("other-tooltip");
                            if (tip) { tip.style.opacity = "0"; setTimeout(() => { if (tip.style.opacity === "0") tip.style.display = "none"; }, 200); }
                          }}
                        >
                          <Info size={12} />
                        </span>
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: "1px solid var(--color-border-light)" }}>
                    <td style={{ padding: "0.5rem" }}><strong>Lower Quartile (0-25%)</strong></td>
                    <td style={{ padding: "0 4px" }}><input type="number" className="form-input text-center" style={{ padding: "0.25rem", border: "1px solid #FFBB2B" }} value={onboarding.quartileLowerFemale} onChange={e => onChange("quartileLowerFemale", e.target.value)} /></td>
                    <td style={{ padding: "0 4px" }}><input type="number" className="form-input text-center" style={{ padding: "0.25rem", border: "1px solid #FFBB2B" }} value={onboarding.quartileLowerMale} onChange={e => onChange("quartileLowerMale", e.target.value)} /></td>
                    <td style={{ padding: "0 4px" }}><input type="number" className="form-input text-center" style={{ padding: "0.25rem", border: "1px solid #FFBB2B" }} value={onboarding.quartileLowerNonBinary} onChange={e => onChange("quartileLowerNonBinary", e.target.value)} /></td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--color-border-light)" }}>
                    <td style={{ padding: "0.5rem" }}><strong>Lower Middle (25-50%)</strong></td>
                    <td style={{ padding: "0 4px" }}><input type="number" className="form-input text-center" style={{ padding: "0.25rem", border: "1px solid #FFBB2B" }} value={onboarding.quartileLowerMiddleFemale} onChange={e => onChange("quartileLowerMiddleFemale", e.target.value)} /></td>
                    <td style={{ padding: "0 4px" }}><input type="number" className="form-input text-center" style={{ padding: "0.25rem", border: "1px solid #FFBB2B" }} value={onboarding.quartileLowerMiddleMale} onChange={e => onChange("quartileLowerMiddleMale", e.target.value)} /></td>
                    <td style={{ padding: "0 4px" }}><input type="number" className="form-input text-center" style={{ padding: "0.25rem", border: "1px solid #FFBB2B" }} value={onboarding.quartileLowerMiddleNonBinary} onChange={e => onChange("quartileLowerMiddleNonBinary", e.target.value)} /></td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--color-border-light)" }}>
                    <td style={{ padding: "0.5rem" }}><strong>Upper Middle (50-75%)</strong></td>
                    <td style={{ padding: "0 4px" }}><input type="number" className="form-input text-center" style={{ padding: "0.25rem", border: "1px solid #FFBB2B" }} value={onboarding.quartileUpperMiddleFemale} onChange={e => onChange("quartileUpperMiddleFemale", e.target.value)} /></td>
                    <td style={{ padding: "0 4px" }}><input type="number" className="form-input text-center" style={{ padding: "0.25rem", border: "1px solid #FFBB2B" }} value={onboarding.quartileUpperMiddleMale} onChange={e => onChange("quartileUpperMiddleMale", e.target.value)} /></td>
                    <td style={{ padding: "0 4px" }}><input type="number" className="form-input text-center" style={{ padding: "0.25rem", border: "1px solid #FFBB2B" }} value={onboarding.quartileUpperMiddleNonBinary} onChange={e => onChange("quartileUpperMiddleNonBinary", e.target.value)} /></td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--color-border-light)" }}>
                    <td style={{ padding: "0.5rem" }}><strong>Upper Quartile (75-100%)</strong></td>
                    <td style={{ padding: "0 4px" }}><input type="number" className="form-input text-center" style={{ padding: "0.25rem", border: "1px solid #FFBB2B" }} value={onboarding.quartileUpperFemale} onChange={e => onChange("quartileUpperFemale", e.target.value)} /></td>
                    <td style={{ padding: "0 4px" }}><input type="number" className="form-input text-center" style={{ padding: "0.25rem", border: "1px solid #FFBB2B" }} value={onboarding.quartileUpperMale} onChange={e => onChange("quartileUpperMale", e.target.value)} /></td>
                    <td style={{ padding: "0 4px" }}><input type="number" className="form-input text-center" style={{ padding: "0.25rem", border: "1px solid #FFBB2B" }} value={onboarding.quartileUpperNonBinary} onChange={e => onChange("quartileUpperNonBinary", e.target.value)} /></td>
                  </tr>
                </tbody>
              </table>
            </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {onboarding.logoPreview ? (
                <div style={{ display: "flex", gap: "1.5rem", alignItems: "center", padding: "1.25rem", border: "1px solid var(--color-border)", borderRadius: "var(--radius-md)", backgroundColor: "var(--color-surface-2)" }}>
                  <div style={{ width: "80px", height: "80px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", display: "flex", alignItems: "center", justifyContent: "center", padding: "0.5rem", backgroundColor: "#fff" }}>
                    <img src={onboarding.logoPreview} alt="Logo preview" style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 600, fontSize: "0.95rem", color: "var(--color-text)", margin: 0 }}>Logo Uploaded</p>
                    <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", margin: "0.25rem 0 0" }}>Your corporate logo is ready for the Charter.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onChange("logoPreview", "")}
                    className="btn btn-secondary"
                    style={{ padding: "0.5rem 1rem", color: "var(--color-error)", display: "flex", alignItems: "center", gap: "0.5rem", borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
                  >
                    <Trash2 size={16} /> Remove
                  </button>
                </div>
              ) : (
                <div style={{ border: "2px dashed var(--color-border)", borderRadius: "var(--radius-md)", padding: "1.25rem", textAlign: "center", position: "relative", backgroundColor: "var(--color-surface-2)" }}>
                  <input
                    type="file"
                    accept="image/png, image/svg+xml, image/jpeg, image/jpg"
                    onChange={onLogoUpload}
                    style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", opacity: 0, cursor: "pointer" }}
                  />
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
                    <Upload size={20} className="text-muted" style={{ pointerEvents: "none" }} />
                    <span className="text-muted" style={{ fontSize: "0.85rem", pointerEvents: "none" }}>Click to select corporate logo</span>
                  </div>
                </div>
              )}
              <p className="text-muted" style={{ fontSize: "0.75rem", color: "#666", marginTop: "0.25rem", lineHeight: "1.4" }}>
                Upon completion of the GED you will become a ‘supporter’ of the charter, please upload your logo so that we can display it on our website
              </p>
            </div>

            <div className="form-nav" style={{ marginTop: "1rem" }}>
              <button type="button" className="btn btn-secondary" onClick={onBack}>
                Back
              </button>
              <button type="button" className="btn btn-primary" onClick={onNext}>
                Proceed to Payment
              </button>
            </div>
            <CreditsFooter />
          </div>
        </div>
  );
}
