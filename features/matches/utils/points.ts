import type { Match, MatchPoints } from "../types"
import { calcScorePts } from "@/features/predictions/utils/scoring"
import { MATCH_SCORING } from "@/features/scoring/constants"

export function calcPoints(match: Match): MatchPoints | null {
  if (match.status !== "FINISHED" || !match.pred || match.hs === null || match.as === null) return null

  const pts = calcScorePts(
    { home_score: match.pred.hs, away_score: match.pred.as, pen_winner_code: match.pred.penWinnerCode },
    { home: match.hs, away: match.as, pen_winner_code: match.penWinnerCode },
  )

  // pts may include the penaltyWinner bonus on top of exactScore/correctResult,
  // so compare by threshold rather than exact equality.
  const exact = pts >= MATCH_SCORING.exactScore
  const winner = !exact && pts >= MATCH_SCORING.correctResult

  return { exact, winner, pts }
}
