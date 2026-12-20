/* The empty cards that show while a page loads (the video's load-in). */
export function PageSkeleton() {
  return (
    <div className="ad-loading" role="status" aria-label="Loading">
      <div className="ad-top">
        <div className="ad-skel" style={{ width: 220, height: 30, borderRadius: 10 }} />
      </div>
      <div className="ad-skel-cards">
        <div className="ad-skel" />
        <div className="ad-skel" />
        <div className="ad-skel" />
      </div>
      <div className="ad-skel-panels">
        <div className="ad-skel" />
        <div className="ad-skel" />
      </div>
    </div>
  );
}

export function TableSkeleton() {
  return (
    <div className="ad-loading" role="status" aria-label="Loading">
      <div className="ad-top">
        <div className="ad-skel" style={{ width: 220, height: 30, borderRadius: 10 }} />
      </div>
      <div className="ad-skel" style={{ height: 420 }} />
    </div>
  );
}
