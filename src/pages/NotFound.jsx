import { Link, useLocation } from 'react-router-dom';

export default function NotFound() {
  const location = useLocation();

  return (
    <div className="page not-found">
      <h1 className="page-title">404 — Page not found</h1>
      <p>
        Nothing lives at <code>{location.pathname}</code>.
      </p>
      <Link to="/" className="button button-primary">
        Back to boards
      </Link>
    </div>
  );
}
