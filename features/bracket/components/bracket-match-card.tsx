import { useEffect, useRef, useState } from "react"
import { TeamLogo } from "@/features/shared/components/team-logo"
import type { BracketMatch } from "@/features/bracket/types"

type BracketMatchCardProps = {
  match: BracketMatch
  final?: boolean
  onPickScore?: (matchId: string, home: number, away: number, penWinnerCode: string | null) => void
  userScore?: { home: number; away: number; penWinnerCode?: string | null } | null
}

export function BracketMatchCard({ match, final = false, onPickScore, userScore }: BracketMatchCardProps) {
  const empty = match.a === "???"
  const aWon = match.done && (match.sa !== null && match.sb !== null) && (match.sa > match.sb || (match.pen && (match.sap ?? -1) > (match.sbp ?? -1)))
  const bWon = match.done && (match.sa !== null && match.sb !== null) && (match.sb > match.sa || (match.pen && (match.sbp ?? -1) > (match.sap ?? -1)))
  const canPick = Boolean(onPickScore && match.matchId && !match.done && !empty)

  const [home, setHome] = useState<number | null>(userScore?.home ?? null)
  const [away, setAway] = useState<number | null>(userScore?.away ?? null)
  const [penWinner, setPenWinner] = useState<string | null>(userScore?.penWinnerCode ?? null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])

  function scheduleSave(nextHome: number | null, nextAway: number | null, nextPenWinner: string | null) {
    if (nextHome === null || nextAway === null || !match.matchId || !onPickScore) return
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => onPickScore(match.matchId!, nextHome, nextAway, nextPenWinner), 600)
  }
  function bumpHome(next: number | null) {
    setHome(next)
    const isDraw = next !== null && away !== null && next === away
    const nextPenWinner = isDraw ? penWinner : null
    if (!isDraw) setPenWinner(null)
    scheduleSave(next, away, nextPenWinner)
  }
  function bumpAway(next: number | null) {
    setAway(next)
    const isDraw = home !== null && next !== null && home === next
    const nextPenWinner = isDraw ? penWinner : null
    if (!isDraw) setPenWinner(null)
    scheduleSave(home, next, nextPenWinner)
  }
  function pickPenWinner(code: string) {
    const next = penWinner === code ? null : code
    setPenWinner(next)
    if (home !== null && away !== null && match.matchId && onPickScore) {
      if (timer.current) clearTimeout(timer.current)
      onPickScore(match.matchId, home, away, next)
    }
  }
  const showPenPicker = canPick && home !== null && away !== null && home === away

  return (
    <div className="relative">
      <article
        className={`h-[110px] overflow-hidden rounded-2xl border ${
          final ? "border-(--color-lime-deep) bg-(--color-lime-bg)" : "border-(--color-border-hi) bg-(--color-card-hi)"
        }`}
      >
        <div className="flex items-center justify-between border-b border-(--color-border-hi) px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-(--color-text3)">
          <span>{match.done ? "Final" : match.kickoff ?? "TBD"}</span>
          {match.pen ? <span className="text-(--color-amber)">PEN</span> : null}
          {!match.done && !empty ? <span className="text-(--color-primary)">abierto</span> : null}
        </div>

        <BracketTeam
          code={match.a}
          logo={match.logoA}
          score={canPick ? home : match.sa}
          pen={match.sap}
          won={aWon}
          dimmed={bWon || empty}
          editable={canPick}
          onBump={bumpHome}
        />
        <div className="h-px bg-(--color-border-hi)" />
        <BracketTeam
          code={match.b}
          logo={match.logoB}
          score={canPick ? away : match.sb}
          pen={match.sbp}
          won={bWon}
          dimmed={aWon || empty}
          editable={canPick}
          onBump={bumpAway}
        />
      </article>

      {showPenPicker ? (
        <div className="absolute inset-x-0 top-full z-10 mt-1 flex items-center justify-center gap-1.5 rounded-lg border border-(--color-border-hi) bg-(--color-card-hi) px-2 py-1.5 shadow-[0_8px_20px_rgba(0,0,0,0.25)]">
          <span className="font-mono text-[9px] text-(--color-text3)">¿Penales?</span>
          <button
            type="button"
            onClick={() => pickPenWinner(match.a)}
            className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
              penWinner === match.a
                ? "border-(--color-lime-deep) bg-(--color-lime-bg) text-(--color-primary)"
                : "border-(--color-border-hi) bg-(--color-bg2) text-(--color-text2)"
            }`}
          >
            {match.a}
          </button>
          <button
            type="button"
            onClick={() => pickPenWinner(match.b)}
            className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
              penWinner === match.b
                ? "border-(--color-lime-deep) bg-(--color-lime-bg) text-(--color-primary)"
                : "border-(--color-border-hi) bg-(--color-bg2) text-(--color-text2)"
            }`}
          >
            {match.b}
          </button>
        </div>
      ) : null}
    </div>
  )
}

function BracketTeam({
  code,
  logo,
  score,
  pen,
  won,
  dimmed,
  editable = false,
  onBump,
}: {
  code: string
  logo: string | null
  score: number | null
  pen: number | null
  won: boolean
  dimmed: boolean
  editable?: boolean
  onBump?: (next: number | null) => void
}) {
  const empty = code === "???"

  return (
    <div
      className={`flex items-center gap-2.5 px-3 py-2.5 ${won ? "bg-(--color-lime-bg)" : ""}`}
      style={{ opacity: dimmed && !empty ? 0.48 : 1 }}
    >
      {empty ? (
        <span className="inline-flex size-[22px] rounded-full border border-dashed border-(--color-border-hi)" />
      ) : (
        <TeamLogo code={code} logo={logo} size={22} />
      )}

      <span className={`flex-1 text-sm font-semibold ${empty ? "text-(--color-text3)" : won ? "text-(--color-primary)" : "text-foreground"}`}>
        {empty ? "TBD" : code}
      </span>

      {editable && onBump ? (
        <span className="inline-flex items-center gap-1">
          <button
            type="button"
            aria-label={`Restar goles ${code}`}
            disabled={score === null}
            onClick={() => onBump(score !== null && score > 0 ? score - 1 : null)}
            className="inline-flex size-5 items-center justify-center rounded border border-(--color-border-hi) bg-(--color-card-hi) text-[11px] leading-none text-foreground disabled:opacity-40"
          >
            −
          </button>
          <span className="w-3 text-center font-mono text-sm font-semibold">{score ?? "-"}</span>
          <button
            type="button"
            aria-label={`Sumar goles ${code}`}
            onClick={() => onBump(score === null ? 0 : score + 1)}
            className="inline-flex size-5 items-center justify-center rounded border border-(--color-border-hi) bg-(--color-card-hi) text-[11px] leading-none text-foreground"
          >
            +
          </button>
        </span>
      ) : score !== null ? (
        <span className="inline-flex items-baseline gap-1 font-mono">
          <span className={`text-base font-semibold ${won ? "text-(--color-primary)" : "text-foreground"}`}>{score}</span>
          {pen !== null ? <span className="text-[10px] text-(--color-amber)">({pen})</span> : null}
        </span>
      ) : (
        <span className="font-mono text-xs text-(--color-text4)">—</span>
      )}
    </div>
  )
}
