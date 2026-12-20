/* What the admin sign-in actions return to the page: never internal details. */
export type SignInState =
  | { step: "email"; message?: string; at?: number }
  | { step: "code"; hint: string; message?: string; at?: number };

export const initialSignInState: SignInState = { step: "email" };

/** What an admin action returns: a short message for a toast. */
export type ActionState = { ok: boolean; message?: string; at?: number };
export const initialActionState: ActionState = { ok: false };
