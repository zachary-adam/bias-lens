const RESPONSES = {
  strongly_left: {
    high: [
      "The analyzed text exhibits strong left-ideological framing. Multiple linguistic markers were detected: heavy emphasis on collective action, systemic critique language, redistributive value framing, and activist terminology. The text consistently attributes societal outcomes to structural forces rather than individual agency, a hallmark of progressive rhetorical strategy. Word choice and framing patterns align strongly with content produced by progressive political movements and advocacy organizations.",
      "High-confidence strong left-leaning classification. The text deploys characteristic progressive discourse architecture: oppressor/oppressed framing, appeal to marginalized group identities, critique of existing institutional power, and emotionally charged language designed to mobilize collective response. The density of ideologically loaded terminology places this text in the strongly left region of the bias spectrum.",
    ],
    low: [
      "The text shows probable strong left-leaning orientation, though moderate inter-model agreement introduces some classification uncertainty. Strong progressive framing elements are present — collective action language, systemic critique, redistributive emphasis — but ambiguous passages or mixed signals reduce confidence in the strongly-left classification. Consider reviewing for contextual framing that may have introduced classifier uncertainty.",
    ],
  },
  lean_left: {
    high: [
      "The text demonstrates a moderate left-leaning orientation with high classification confidence. Progressive framing elements are present but not dominant: the language favors collective welfare over individual outcomes, applies mild systemic critique, and employs terminology consistent with center-left political discourse. The ideological signal is detectable but measured, suggesting either moderate political content or a balanced piece with left-leaning prevalence.",
      "Lean-left classification confirmed by model consensus. The text shows selective emphasis on inequality, institutional critique, and community-oriented values — all characteristic of center-left framing — while avoiding the more extreme terminology of activist discourse. This framing pattern is common in mainstream progressive journalism and policy commentary.",
    ],
    low: [
      "A slight left-leaning tendency is detected, though model agreement is below the high-confidence threshold. Some progressive framing elements coexist with more neutral language, producing a borderline lean-left classification. The text may reflect moderate political content or a consciously balanced piece that nonetheless leans marginally toward progressive framing.",
    ],
  },
  neutral: {
    high: [
      "The analyzed text demonstrates ideologically balanced framing. All three model backends independently classify this text as neutral, indicating strong classification confidence. The language exhibits balanced perspective presentation, neutral word choice, and an absence of strong emotional loading toward either ideological direction. This framing pattern is consistent with objective journalism, factual reporting, or deliberately non-partisan analytical content.",
      "High-confidence neutral classification. The text employs measured, non-partisan language with no detectable systematic bias toward either progressive or conservative framing. Both causal explanations (structural vs. individual) and value appeals (collective vs. individual) appear in balanced proportion. This pattern is characteristic of wire service reporting, academic writing, or professional policy analysis.",
      "Neutral classification confirmed with strong inter-model agreement. The text presents information without ideological loading — it avoids activist terminology, inflammatory framing, selective emphasis, and emotionally charged language. The linguistic markers associated with both left and right ideological orientations are absent or present in equal measure.",
    ],
  },
  lean_right: {
    high: [
      "The text demonstrates a moderate right-leaning orientation with high classification confidence. Conservative framing elements are present but not extreme: the language emphasizes individual responsibility over structural explanations, expresses mild skepticism of institutional authority, and employs terminology consistent with center-right political discourse. This framing pattern is common in mainstream conservative commentary and policy analysis.",
      "Lean-right classification confirmed by model consensus. The text shows selective emphasis on market solutions, individual agency, and traditional value frameworks — characteristic markers of center-right framing. The absence of extreme partisan terminology suggests moderate conservative content rather than strongly ideological material.",
    ],
    low: [
      "A slight right-leaning tendency is detected with moderate model confidence. Conservative framing elements are present alongside more neutral language, producing a borderline lean-right classification. The text may reflect moderate conservative content or a consciously balanced piece with marginal right-leaning prevalence in emphasis and framing choices.",
    ],
  },
  strongly_right: {
    high: [
      "The analyzed text exhibits strong right-ideological framing. Multiple linguistic markers were detected: heavy emphasis on individual liberty, traditional value appeals, skepticism of progressive social change, and market-oriented solution framing. The text consistently attributes societal outcomes to individual choices rather than structural forces, and employs terminology aligned with conservative political movements and advocacy organizations.",
      "High-confidence strongly right-leaning classification. The text deploys characteristic conservative discourse architecture: appeals to national identity, traditional authority, individual responsibility, and skepticism of collectivist frameworks. The emotional loading and ideological density of the language places this text firmly in the strongly right region of the bias spectrum.",
    ],
    low: [
      "The text shows probable strong right-leaning orientation, though moderate inter-model agreement introduces some classification uncertainty. Conservative framing elements are clearly present — individual liberty emphasis, traditional value appeals, anti-institutional rhetoric — but ambiguous passages reduce confidence in the strongly-right classification. The core ideological orientation is detectable, but the classification boundary is less certain than in high-agreement cases.",
    ],
  },
}

export function getResponse(category, ima) {
  const tier = ima >= 0.65 ? 'high' : 'low'
  const pool = RESPONSES[category]
  if (!pool) return RESPONSES.neutral.high[0]

  // Neutral always uses high tier
  if (category === 'neutral') {
    const variants = pool.high
    return variants[Math.floor(Math.random() * variants.length)]
  }

  const variants = pool[tier] || pool.high
  return variants[Math.floor(Math.random() * variants.length)]
}
