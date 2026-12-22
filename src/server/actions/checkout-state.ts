/* What the checkout's Server Action returns to the cart page. */
export type CheckoutState = {
  ok: boolean;
  message?: string;
  errors?: Record<string, string>;
  /** On success: the Paystack page to send the visitor to. */
  payUrl?: string;
  /** "info" when nothing went wrong but nothing was done (London payment not on yet): a calmer modal. */
  notice?: "info";
  /** Changes on every reply (refreshes the bot check). */
  at?: number;
};

export const initialCheckoutState: CheckoutState = { ok: false };
