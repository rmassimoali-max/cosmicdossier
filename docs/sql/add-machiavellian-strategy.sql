-- Add Machiavellian Strategy to the live saved-assessment slug allowlist.
-- Preserves all currently permitted slugs, RLS, and existing rows.
begin;
alter table public.saved_assessments
  drop constraint saved_assessments_slug_check,
  add constraint saved_assessments_slug_check
    check (assessment_slug in (
      'big-five', 'mbti', 'enneagram', 'hexaco', 'attachment-style',
      'love-styles', 'dark-triad', 'narcissistic-dynamics', 'psychopathy-traits',
      'highly-sensitive-person', 'emotional-intelligence', 'resilience',
      'adhd-traits', 'autism-quotient', 'intolerance-of-uncertainty',
      'rejection-sensitivity', 'cognitive-functions', 'perfectionism',
      'social-anxiety-traits', 'self-compassion', 'alexithymia',
      'psychological-flexibility', 'defense-mechanisms', 'maladaptive-schemas',
      'perceptual-inkblot', 'dimensional-personality-style', 'relational-apperception',
      'emotional-identity-flux', 'symbolic-metaphor', 'locus-of-control-agency',
      'dissociative-absorption-experiences', 'codependency-fawn-response',
      'schema-modes', 'machiavellian-strategy'
    ));
commit;
