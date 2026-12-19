-- REVIEW-ONLY SQL: apply in the Supabase SQL editor after owner approval.
-- Extends the existing saved-assessment allowlist. No data or RLS changes.
begin;

alter table public.saved_assessments
  drop constraint saved_assessments_slug_check,
  add constraint saved_assessments_slug_check
    check (assessment_slug in (
      'big-five', 'mbti', 'enneagram', 'hexaco', 'attachment-style',
      'love-styles', 'dark-triad', 'narcissistic-dynamics',
      'psychopathy-traits',
      'highly-sensitive-person',
      'emotional-intelligence', 'resilience', 'adhd-traits',
      'autism-quotient', 'intolerance-of-uncertainty', 'rejection-sensitivity',
      'cognitive-functions', 'perfectionism', 'social-anxiety-traits',
      'self-compassion', 'alexithymia', 'psychological-flexibility',
      'defense-mechanisms', 'maladaptive-schemas',
      'perceptual-inkblot',
      'dimensional-personality-style',
      'relational-apperception',
      'emotional-identity-flux',
      'symbolic-metaphor', 'locus-of-control-agency'
    ));

commit;
