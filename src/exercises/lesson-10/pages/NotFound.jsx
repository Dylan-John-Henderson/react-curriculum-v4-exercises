import { Link, useLocation } from 'react-router-dom';
import { paths } from '../routePaths.js';

export default function NotFound() {
  const { pathname } = useLocation();

  return (
    <section>
      <h2>404: Not Found</h2>
      <p>
        No page exists at <code>{pathname}</code>.
      </p>
      <Link to={paths.home}>Back to Home</Link>
    </section>
  );
}
