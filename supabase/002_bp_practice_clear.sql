-- Lets the family login delete practice rows, so "Clear" removes them everywhere.
-- Safe to run more than once.
grant delete on public.bp_practice to authenticated;
drop policy if exists "Family can clear bp_practice" on public.bp_practice;
create policy "Family can clear bp_practice" on public.bp_practice
  for delete to authenticated using (scenario_id <> '__cleared__');
