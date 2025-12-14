import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { restaurantAPI } from "../services/api";
import Loading from "../components/Loading";

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRestaurants();
  }, []);

  const loadRestaurants = async () => {
    try {
      const response = await restaurantAPI.getAll();
      setRestaurants(response.data.slice(0, 6)); // Show only 6 on home page
    } catch (error) {
      console.error("Failed to load restaurants:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome to FoodWorld</h1>
          <p className="text-xl mb-8">
            Discover amazing restaurants and order your favorite meals
          </p>
          <Link
            to="/restaurants"
            className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors inline-block"
          >
            Explore Restaurants
          </Link>
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Featured Restaurants
          </h2>
          {restaurants.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {restaurants.map((restaurant) => (
                <Link
                  key={restaurant.id}
                  to={`/restaurants/${restaurant.id}`}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
                >
                  {restaurant.logoUrl && (
                    <img
                      src={restaurant.logoUrl}
                      alt={restaurant.name}
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        e.target.src =
                          "https://via.placeholder.com/400x300?text=Restaurant";
                      }}
                    />
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">
                      {restaurant.name}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {restaurant.description}
                    </p>
                    <div className="flex items-center text-sm text-gray-500">
                      <span>📍 {restaurant.address}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">
              No restaurants available yet.
            </p>
          )}
          <div className="text-center mt-8">
            <Link
              to="/restaurants"
              className="text-orange-600 hover:text-orange-700 font-semibold"
            >
              View All Restaurants →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
