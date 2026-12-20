/* A missing order or entry inside the admin: stays in the admin look (not the public 404). */
export default function AdminNotFound() {
  return (
    <main className="ad-signin">
      <div className="ad-signin-card">
        <h1>Not found</h1>
        <p className="lead">That order or entry doesn&rsquo;t exist, or the link is incomplete. Go back and pick it from the list.</p>
      </div>
    </main>
  );
}
