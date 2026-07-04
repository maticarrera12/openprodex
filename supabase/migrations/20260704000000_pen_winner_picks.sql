-- Add pen_winner_code to predictions, knockout_score_picks, and bracket_picks.
-- Stores the user's pick for who wins on penalties when their predicted
-- scoreline for a knockout match is a draw. NULL means not applicable
-- (non-draw pick, group-stage match, or not yet picked).

ALTER TABLE public.predictions
  ADD COLUMN pen_winner_code TEXT NULL;

ALTER TABLE public.knockout_score_picks
  ADD COLUMN pen_winner_code TEXT NULL;

ALTER TABLE public.bracket_picks
  ADD COLUMN pen_winner_code TEXT NULL;
