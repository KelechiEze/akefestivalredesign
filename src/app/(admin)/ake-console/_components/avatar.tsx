/* Initials avatar in a rounded square (the video's photo tiles, without photos); green dot = new. */
import { avatarColour, initials } from "./format";

export function Avatar({ name, seed, live, small }: { name: string; seed?: string; live?: boolean; small?: boolean }) {
  return (
    <span className={`ad-av${small ? " sm" : ""}${live ? " live" : ""}`} style={{ background: avatarColour(seed ?? name) }} aria-hidden>
      {initials(name)}
    </span>
  );
}
