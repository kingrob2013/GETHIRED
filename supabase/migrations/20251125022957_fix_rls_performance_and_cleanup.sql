/*
  # Fix RLS Performance and Database Cleanup

  1. Security Improvements
    - Optimize RLS policies to prevent re-evaluation of auth.uid() for each row
    - Replace direct auth.uid() calls with (select auth.uid()) for better query performance

  2. Database Cleanup
    - Remove unused index on lemon_squeezy_id column
*/

-- Drop and recreate policies with optimized auth.uid() calls
DROP POLICY IF EXISTS "Users can read own subscription" ON subscriptions;
DROP POLICY IF EXISTS "Users can insert own subscription" ON subscriptions;
DROP POLICY IF EXISTS "Users can update own subscription" ON subscriptions;

CREATE POLICY "Users can read own subscription"
  ON subscriptions
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

CREATE POLICY "Users can insert own subscription"
  ON subscriptions
  FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

CREATE POLICY "Users can update own subscription"
  ON subscriptions
  FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

-- Remove unused index
DROP INDEX IF EXISTS idx_subscriptions_lemon_squeezy_id;
