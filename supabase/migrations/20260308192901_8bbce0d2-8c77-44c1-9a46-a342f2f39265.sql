
-- Drop the restrictive INSERT policies
DROP POLICY "Anyone can post tasks" ON public.tasks;
DROP POLICY "Authenticated users can create tasks" ON public.tasks;

-- Recreate as PERMISSIVE so either condition works (OR logic)
CREATE POLICY "Anyone can post tasks"
  ON public.tasks FOR INSERT
  WITH CHECK (user_id IS NULL);

CREATE POLICY "Authenticated users can create tasks"
  ON public.tasks FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);
