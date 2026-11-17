import type { MaturityBand } from './database.types'

export interface GoalScores {
  flexible_working: number
  senior_representation: number
  executive_accountability: number
  frontline_progression: number
  intersectional_pay_gap: number
  bias_free_recruitment: number
  sponsorship_networks: number
}

export function calculateTotalScore(scores: GoalScores): number {
  return Object.values(scores).reduce((sum, v) => sum + v, 0)
}

/** 0–10 Emerging · 11–20 Developing · 21–29 Strategic · 31–35 Innovating */
export function getMaturityBand(totalScore: number): MaturityBand {
  if (totalScore <= 10) return 'Emerging'
  if (totalScore <= 20) return 'Developing'
  if (totalScore < 30) return 'Strategic'
  return 'Innovating'
}

export function getProcurementAdvice(band: MaturityBand): string {
  const advice: Record<MaturityBand, string> = {
    Emerging:
      "To improve your maturity, focus on moving beyond basic compliance by establishing formal commitments and proactive equity policies. Joining the WiBC can provide the framework to help you progress.",
    Developing:
      "You are making great progress in embedding inclusive practices. We invite you to join the WiBC as a 'Supporter' or 'Signatory' to access peer-learning and structured support to reach the next level.",
    Strategic:
      "Outstanding work! Your strong alignment with gender equity values positions you as a highly attractive employer with the tools to attract and retain diverse women in your organisation. Consider becoming a full WiBC Signatory to publicly showcase your commitment and have the chance to join a network of peers.",
    Innovating:
      "Exceptional! Your organisation is a true sector leader. We invite you to partner with WiBC to co-author best practice guides, share your insights, and mentor other businesses in the region.",
  }
  return advice[band]
}

export function getBandDescription(band: MaturityBand): string {
  const descriptions: Record<MaturityBand, string> = {
    Emerging:
      'Your organisation meets basic legal requirements but lacks a proactive gender equity strategy.',
    Developing:
      "Your organisation is actively working to embed inclusive practices and develop an intersectional focus.",
    Strategic:
      'Your organisation has strongly embedded gender equity practices and policies across the business.',
    Innovating:
      'Your organisation is a true sector leader, setting new standards for equity, transparency, and inclusive culture.',
  }
  return descriptions[band]
}

export function getGoalMaturityLabel(score: number): string {
  const labels: Record<number, string> = {
    0: 'Not Assessed',
    1: 'Foundational',
    2: 'Developing',
    3: 'Embedding',
    4: 'Strategic',
    5: 'Innovating',
  }
  return score > 0 ? `Level ${score} (${labels[score]})` : (labels[score] ?? 'Not Assessed')
}

export function getGoalPriorityLevel(score: number): 'high' | 'medium' | 'strong' {
  if (score <= 2) return 'high'
  if (score === 3) return 'medium'
  return 'strong'
}

