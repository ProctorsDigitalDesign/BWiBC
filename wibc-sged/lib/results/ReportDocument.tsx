import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { GOALS } from "@/lib/goals";
import {
  getBandDescription,
  getGoalMaturityLabel,
  getGoalPriorityLevel,
  getProcurementAdvice,
  type GoalScores,
} from "@/lib/scoring";
import type { MaturityBand } from "@/lib/database.types";

export type ReportProfile = {
  company_name?: string;
  contact_name?: string;
  industry_sector?: string;
  workforce_female?: string;
  workforce_male?: string;
  workforce_non_binary?: string;
  quartile_lower_female?: string;
  quartile_lower_male?: string;
  quartile_lower_middle_female?: string;
  quartile_lower_middle_male?: string;
  quartile_upper_middle_female?: string;
  quartile_upper_middle_male?: string;
  quartile_upper_female?: string;
  quartile_upper_male?: string;
};

export type ReportData = {
  total_score: number;
  maturity_band: string;
  scores: Record<string, number>;
};

const colors = {
  ink: "#111111",
  muted: "#666666",
  light: "#888888",
  line: "#E8E4DC",
  soft: "#F7F7F5",
  accent: "#FFBB2B",
  accentDark: "#b07a00",
  white: "#FFFFFF",
};

const styles = StyleSheet.create({
  page: {
    paddingTop: 40,
    paddingBottom: 48,
    paddingHorizontal: 40,
    fontFamily: "Helvetica",
    fontSize: 10,
    color: colors.ink,
    backgroundColor: colors.white,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 18,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  company: {
    fontSize: 18,
    fontFamily: "Helvetica-Bold",
    marginBottom: 4,
  },
  meta: {
    fontSize: 9,
    color: colors.muted,
  },
  brand: {
    fontSize: 9,
    color: colors.accentDark,
    fontFamily: "Helvetica-Bold",
    textAlign: "right",
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    marginBottom: 8,
    color: colors.ink,
  },
  sectionSub: {
    fontSize: 9,
    color: colors.muted,
    marginBottom: 10,
  },
  summaryGrid: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  summaryCard: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 6,
    padding: 10,
    backgroundColor: colors.soft,
  },
  summaryCardAccent: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 6,
    padding: 10,
    backgroundColor: "#FFEDB8",
  },
  label: {
    fontSize: 7,
    fontFamily: "Helvetica-Bold",
    color: colors.muted,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginBottom: 6,
  },
  bigScore: {
    fontSize: 22,
    fontFamily: "Helvetica-Bold",
    marginBottom: 4,
  },
  bandPill: {
    alignSelf: "flex-start",
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  bandPillText: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
  },
  cardTitle: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    marginBottom: 4,
    lineHeight: 1.35,
  },
  body: {
    fontSize: 9,
    lineHeight: 1.45,
    color: colors.ink,
  },
  scoreRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  scoreName: {
    flex: 1,
    fontSize: 9,
    paddingRight: 8,
  },
  scoreValue: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    width: 28,
    textAlign: "right",
  },
  scoreLabel: {
    fontSize: 8,
    color: colors.muted,
    width: 110,
    textAlign: "right",
  },
  barTrack: {
    flexDirection: "row",
    gap: 2,
    width: 70,
    marginHorizontal: 8,
  },
  barSeg: {
    flex: 1,
    height: 5,
    borderRadius: 1,
    backgroundColor: "#E5E5E5",
  },
  barSegOn: {
    backgroundColor: colors.accent,
  },
  demoRow: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 8,
  },
  demoItem: {
    fontSize: 9,
  },
  quartileRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  adviceBox: {
    borderWidth: 1,
    borderColor: "#F5D48A",
    backgroundColor: "#FFFAF0",
    borderRadius: 6,
    padding: 12,
  },
  footer: {
    position: "absolute",
    bottom: 24,
    left: 40,
    right: 40,
    fontSize: 8,
    color: colors.light,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  priorityBadge: {
    fontSize: 7,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
});

function ScoreBar({ score }: { score: number }) {
  return (
    <View style={styles.barTrack}>
      {Array.from({ length: 5 }).map((_, i) => (
        <View key={i} style={i < score ? [styles.barSeg, styles.barSegOn] : styles.barSeg} />
      ))}
    </View>
  );
}

function pct(raw?: string) {
  const n = parseFloat(raw ?? "0");
  return Number.isFinite(n) ? n : 0;
}

export function ReportDocument({
  result,
  profile,
  generatedOn,
}: {
  result: ReportData;
  profile: ReportProfile;
  generatedOn: string;
}) {
  const band = result.maturity_band as MaturityBand;
  const goalsWithScores = GOALS.map((g) => ({
    goal: g,
    score: result.scores[g.id] ?? 0,
  }));
  const byScore = [...goalsWithScores].sort((a, b) => b.score - a.score);
  const strongest = byScore[0];
  const weakest = byScore[byScore.length - 1];
  const priorityOrder = [...goalsWithScores].sort((a, b) => a.score - b.score);

  const f = pct(profile.workforce_female);
  const m = pct(profile.workforce_male);
  const nb = pct(profile.workforce_non_binary);
  const hasDemo = f > 0 || m > 0;
  const demoTotal = f + m + nb || 100;

  const quartiles = [
    { label: "Lower (0–25%)", f: pct(profile.quartile_lower_female), m: pct(profile.quartile_lower_male) },
    { label: "Lower Middle", f: pct(profile.quartile_lower_middle_female), m: pct(profile.quartile_lower_middle_male) },
    { label: "Upper Middle", f: pct(profile.quartile_upper_middle_female), m: pct(profile.quartile_upper_middle_male) },
    { label: "Upper (75–100%)", f: pct(profile.quartile_upper_female), m: pct(profile.quartile_upper_male) },
  ];
  const hasQuartiles = quartiles.some((q) => q.f > 0 || q.m > 0);

  return (
    <Document
      title={`WiBC Gender Equity Diagnostic — ${profile.company_name ?? "Results"}`}
      author="Women in Business Charter"
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.company}>{profile.company_name ?? "Your Organisation"}</Text>
            <Text style={styles.meta}>
              Gender Equity Diagnostic · {generatedOn}
              {profile.industry_sector ? ` · ${profile.industry_sector}` : ""}
            </Text>
          </View>
          <Text style={styles.brand}>Women in Business Charter</Text>
        </View>

        <View style={styles.summaryGrid}>
          <View style={styles.summaryCardAccent}>
            <Text style={styles.label}>Your overall score</Text>
            <Text style={styles.bigScore}>{result.total_score}/35</Text>
            <View style={styles.bandPill}>
              <Text style={styles.bandPillText}>{result.maturity_band}</Text>
            </View>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.label}>Your greatest strength</Text>
            <Text style={styles.cardTitle}>{strongest.goal.title}</Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <ScoreBar score={strongest.score} />
              <Text style={styles.scoreValue}>{strongest.score}/5</Text>
            </View>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.label}>Biggest opportunity to improve</Text>
            <Text style={styles.cardTitle}>{weakest.goal.title}</Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <ScoreBar score={weakest.score} />
              <Text style={styles.scoreValue}>{weakest.score}/5</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What your score tells us</Text>
          <Text style={styles.body}>{getBandDescription(band)}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Goal scores</Text>
          <Text style={styles.sectionSub}>How your organisation tracks against each Charter goal</Text>
          {goalsWithScores.map(({ goal, score }) => (
            <View key={goal.id} style={styles.scoreRow} wrap={false}>
              <Text style={styles.scoreName}>{goal.title}</Text>
              <ScoreBar score={score} />
              <Text style={styles.scoreValue}>{score}/5</Text>
              <Text style={styles.scoreLabel}>{getGoalMaturityLabel(score)}</Text>
            </View>
          ))}
        </View>

        <View style={styles.footer} fixed>
          <Text>Women in Business Charter · Gender Equity Diagnostic</Text>
          <Text
            render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
          />
        </View>
      </Page>

      <Page size="A4" style={styles.page}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Where to focus first</Text>
          <Text style={styles.sectionSub}>
            Start with the highest-impact gaps to improve maturity most quickly
          </Text>
          {priorityOrder.map(({ goal, score }, rank) => {
            const priority = getGoalPriorityLevel(score);
            const priorityStyles =
              priority === "high"
                ? { color: "#b91c1c", backgroundColor: "#fff1f1" }
                : priority === "medium"
                  ? { color: "#c45000", backgroundColor: "#fff8ee" }
                  : { color: "#166534", backgroundColor: "#f0faf5" };
            const level = goal.levels.find((l) => l.value === score);
            const next = goal.levels.find((l) => l.value === score + 1);
            return (
              <View
                key={goal.id}
                wrap={false}
                style={{
                  marginBottom: 12,
                  borderWidth: 1,
                  borderColor: colors.line,
                  borderRadius: 6,
                  padding: 10,
                }}
              >
                <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 6 }}>
                  <Text style={{ fontSize: 10, fontFamily: "Helvetica-Bold" }}>
                    #{rank + 1} {goal.title}
                  </Text>
                  <Text style={[styles.priorityBadge, priorityStyles]}>
                    {priority === "high" ? "High priority" : priority === "medium" ? "In progress" : "Strong"}
                  </Text>
                </View>
                <Text style={{ fontSize: 8, color: colors.muted, marginBottom: 6 }}>
                  {getGoalMaturityLabel(score)}
                </Text>
                {level ? <Text style={styles.body}>{level.text}</Text> : null}
                {next ? (
                  <View style={{ marginTop: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: colors.line }}>
                    <Text style={{ fontSize: 8, fontFamily: "Helvetica-Bold", marginBottom: 4 }}>
                      Next level guidance
                    </Text>
                    <Text style={styles.body}>{next.guide ?? next.text}</Text>
                  </View>
                ) : null}
              </View>
            );
          })}
        </View>

        <View style={styles.footer} fixed>
          <Text>Women in Business Charter · Gender Equity Diagnostic</Text>
          <Text
            render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
          />
        </View>
      </Page>

      <Page size="A4" style={styles.page}>
        {hasDemo ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Your team makeup</Text>
            <Text style={styles.sectionSub}>Gender balance data you provided</Text>
            <View style={styles.demoRow}>
              {f > 0 ? (
                <Text style={styles.demoItem}>
                  Female {Math.round((f / demoTotal) * 100)}%
                </Text>
              ) : null}
              {m > 0 ? (
                <Text style={styles.demoItem}>
                  Male {Math.round((m / demoTotal) * 100)}%
                </Text>
              ) : null}
              {nb > 0 ? (
                <Text style={styles.demoItem}>
                  Other {Math.round((nb / demoTotal) * 100)}%
                </Text>
              ) : null}
            </View>
            {hasQuartiles ? (
              <View style={{ marginTop: 8 }}>
                <Text style={[styles.label, { marginBottom: 6 }]}>Pay quartile composition</Text>
                {quartiles.map((q) => (
                  <View key={q.label} style={styles.quartileRow}>
                    <Text style={{ fontSize: 9 }}>{q.label}</Text>
                    <Text style={{ fontSize: 9, color: colors.muted }}>
                      Female {q.f}% · Male {q.m}%
                    </Text>
                  </View>
                ))}
              </View>
            ) : null}
          </View>
        ) : null}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your action plan</Text>
          <View style={styles.adviceBox}>
            <Text style={styles.body}>{getProcurementAdvice(band)}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Next step with WiBC</Text>
          <Text style={styles.body}>
            Apply to become an Accredited Signatory within 30 days and have your full £150 diagnostic fee
            deducted from your annual membership fee. All your diagnostic profile data will pre-fill your
            application automatically.
          </Text>
          <Text style={[styles.body, { marginTop: 8, color: colors.muted }]}>
            womeninbusinesscharter.org/join-us-become-a-signatory
          </Text>
        </View>

        {profile.contact_name ? (
          <Text style={[styles.meta, { marginTop: 12 }]}>Submitted by {profile.contact_name}</Text>
        ) : null}

        <Text style={[styles.meta, { marginTop: 16 }]}>Powered by Proctor + Stevenson</Text>

        <View style={styles.footer} fixed>
          <Text>Women in Business Charter · Gender Equity Diagnostic</Text>
          <Text
            render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
          />
        </View>
      </Page>
    </Document>
  );
}

// Keep GoalScores type import used for scoring helpers alignment
export type { GoalScores };
