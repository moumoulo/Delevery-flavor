import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

// Sample data for the prototype. Real restaurant data will come from the API
// (see server/index.js) in a later phase.
const SAMPLE_RESTAURANTS = [
  { id: "1", name: "Restaurant 1", category: "Fast food", rating: 4.5 },
  { id: "2", name: "Restaurant 2", category: "Pizza", rating: 4.2 },
  { id: "3", name: "Restaurant 3", category: "Grill", rating: 4.7 },
  { id: "4", name: "Restaurant 4", category: "Traditional", rating: 4.4 },
  { id: "5", name: "Restaurant 5", category: "Sushi", rating: 4.1 },
  { id: "6", name: "Restaurant 6", category: "Desserts", rating: 4.6 },
];

export default function Search() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SAMPLE_RESTAURANTS;
    return SAMPLE_RESTAURANTS.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-[#4CAF50] text-white py-6 px-4">
        <div className="container mx-auto">
          <h1 className="text-2xl font-bold mb-3">Restaurants</h1>
          <label htmlFor="restaurant-search" className="sr-only">
            Search restaurants
          </label>
          <input
            id="restaurant-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or category"
            className="w-full max-w-xl rounded-full px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
          />
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <p className="text-sm text-gray-500 mb-4">
          Prototype data — live restaurant listings are not connected yet.
        </p>
        {results.length === 0 ? (
          <p className="text-gray-700 bg-white rounded-lg shadow p-6">
            No restaurant matches “{query}”.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {results.map((restaurant) => (
              <Link
                key={restaurant.id}
                to={`/store/${restaurant.id}`}
                className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow duration-200 block"
              >
                <img
                  src={`https://picsum.photos/seed/restaurant-${restaurant.id}/400/250`}
                  alt=""
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="p-4">
                  <h2 className="text-lg font-medium text-gray-800 mb-1">
                    {restaurant.name}
                  </h2>
                  <p className="text-sm text-gray-600">
                    {restaurant.category} · ⭐ {restaurant.rating}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
