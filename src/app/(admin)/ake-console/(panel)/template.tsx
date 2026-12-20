/* Remounts on every page change, so each page enters with the same single soft fade (.ad-page). */
export default function PanelTemplate({ children }: { children: React.ReactNode }) {
  return <div className="ad-page">{children}</div>;
}
