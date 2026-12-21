import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-md">
        <p className="text-5xl font-bold text-[#4CAF50] mb-2">404</p>
        <h1 className="text-xl font-semibold text-gray-800 mb-2">Page not found</h1>
        <p className="text-sm text-gray-600 mb-6">
          The page you are looking for does not exist or has moved.
        </p>
        <Link
          to="/"
          className="inline-block bg-[#4CAF50] text-white px-6 py-2 rounded-full font-semibold hover:bg-green-700 transition"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
