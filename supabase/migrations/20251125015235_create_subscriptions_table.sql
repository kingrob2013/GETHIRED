/*
  # Create subscriptions table

  1. New Tables
    - `subscriptions`
      - `id` (uuid, primary key) - Unique identifier for each subscription record
      - `user_id` (uuid, foreign key) - References auth.users, the user who owns this subscription
      - `lemon_squeezy_id` (text) - The subscription ID from Lemon Squeezy
      - `status` (text) - Subscription status (active, cancelled, expired, etc.)
      - `product_id` (text) - The product ID from Lemon Squeezy
      - `variant_id` (text) - The variant ID from Lemon Squeezy
      - `created_at` (timestamptz) - When the subscription was created
      - `updated_at` (timestamptz) - When the subscription was last updated
      - `ends_at` (timestamptz) - When the subscription ends (for cancelled subscriptions)
  
  2. Security
    - Enable RLS on `subscriptions` table
    - Add policy for authenticated users to read their own subscription data
*/

CREATE TABLE IF NOT EXISTS subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  lemon_squeezy_id text UNIQUE,
  status text DEFAULT 'inactive' NOT NULL,
  product_id text,
  variant_id text,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL,
  ends_at timestamptz
);

ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own subscription"
  ON subscriptions
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own subscription"
  ON subscriptions
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own subscription"
  ON subscriptions
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_subscriptions_user_id ON subscriptions(user_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_lemon_squeezy_id ON subscriptions(lemon_squeezy_id);