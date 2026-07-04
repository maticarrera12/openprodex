import { describe, expect, it } from "vitest"
import { calcPoints } from "@/features/matches/utils/points"
import type { Match } from "@/features/matches/types"

function buildMatch(overrides: Partial<Match> = {}): Match {
  return {
    id: "match-1",
    home: "ARG",
    away: "FRA",
    hs: 1,
    as: 1,
    pred: { hs: 1, as: 1, penWinnerCode: "ARG" },
    penWinnerCode: "ARG",
    status: "FINISHED",
    minute: null,
    kickoff: "2026-07-01T00:00:00Z",
    stage: "Round of 16",
    ...overrides,
  }
}

describe("calcPoints", () => {
  it("marks a correctly-picked penalty winner as exact when the scoreline is also exact", () => {
    const points = calcPoints(buildMatch())
    expect(points?.exact).toBe(true)
    expect(points?.winner).toBe(false)
    expect(points?.pts).toBeGreaterThan(50)
  })

  it("marks a correct-result-only pick with a correct pen winner as winner, not exact", () => {
    const points = calcPoints(
      buildMatch({
        pred: { hs: 0, as: 0, penWinnerCode: "ARG" },
      }),
    )
    expect(points?.exact).toBe(false)
    expect(points?.winner).toBe(true)
    expect(points?.pts).toBeGreaterThan(24)
  })

  it("still marks a plain exact scoreline pick as exact with no pen bonus involved", () => {
    const points = calcPoints(
      buildMatch({
        hs: 2,
        as: 1,
        penWinnerCode: null,
        pred: { hs: 2, as: 1, penWinnerCode: null },
      }),
    )
    expect(points?.exact).toBe(true)
    expect(points?.winner).toBe(false)
  })
})
