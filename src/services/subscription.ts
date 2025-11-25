import { supabase } from '../lib/supabase';

const CHECKOUT_URL = 'https://gethired.lemonsqueezy.com/buy/4723b402-26cd-4a36-b899-f09e5a59c1cc';

export async function checkUserSubscription(userId: string): Promise<boolean> {
  try {
    const { data, error } = await supabase
      .from('subscriptions')
      .select('status, ends_at')
      .eq('user_id', userId)
      .maybeSingle();

    if (error) {
      console.error('Error checking subscription:', error);
      return false;
    }

    if (!data) {
      return false;
    }

    if (data.status === 'active') {
      return true;
    }

    if (data.ends_at) {
      const endsAt = new Date(data.ends_at);
      const now = new Date();
      if (endsAt > now) {
        return true;
      }
    }

    return false;
  } catch (error) {
    console.error('Error checking subscription:', error);
    return false;
  }
}

export function openCheckout() {
  window.open(CHECKOUT_URL, '_blank');
}
