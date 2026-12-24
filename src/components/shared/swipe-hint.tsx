/*
  "Swipe for more →" under a list that swipes sideways on phones (.m-swipe,
  src/styles/pages/57-swipe.css). Hidden on wider screens, where the list is
  a normal grid. Decorative: the list itself is reachable with the keyboard.
*/
export function SwipeHint({ label = "Swipe for more", dark }: { label?: string; dark?: boolean }) {
  return (
    <p className={`swipe-hint${dark ? " on-dark" : ""}`} aria-hidden="true">
      {label}
      <svg width="14" height="14" viewBox="0 0 14 14">
        <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </p>
  );
}
