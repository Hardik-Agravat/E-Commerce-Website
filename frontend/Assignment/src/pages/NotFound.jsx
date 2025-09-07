import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h2 className="text-3xl font-bold">404 — Page not found</h2>
      <p className="mt-3 text-gray-600">The page you are looking for doesn’t exist.</p>
      <Link to="/" className="mt-6 inline-block bg-blue-600 text-white px-4 py-2 rounded">Go home</Link>
    </div>
  );
}
