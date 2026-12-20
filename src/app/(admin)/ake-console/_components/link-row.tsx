"use client";

/* A table row that opens its page when clicked anywhere (the first cell also holds a real link, for keyboards). */
import { useRouter } from "next/navigation";

export function LinkRow({ href, i = 0, children }: { href: string; i?: number; children: React.ReactNode }) {
  const router = useRouter();
  return (
    <tr
      className="link"
      style={{ "--i": i } as React.CSSProperties}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a,button,input,select,textarea,label")) return;
        router.push(href);
      }}
    >
      {children}
    </tr>
  );
}
