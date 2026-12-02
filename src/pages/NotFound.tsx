import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-ivory">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold text-deep">404</h1>
        <p className="mb-4 text-xl text-deep/60">Oops! Page not found</p>
        <Link to="/" className="text-emerald underline hover:text-emerald/80">
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
