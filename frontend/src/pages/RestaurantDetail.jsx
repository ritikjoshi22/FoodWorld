import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { restaurantAPI, menuItemAPI, reviewAPI } from "../services/api";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import Loading from "../components/Loading";
import ReviewModal from "../components/ReviewModal";

const RestaurantDetail = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [selectedMenuItem, setSelectedMenuItem] = useState(null);
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    loadRestaurant();
    loadMenuItems();
    loadReviews();
  }, [id]);

  const loadRestaurant = async () => {
    try {
      const response = await restaurantAPI.getById(id);
      setRestaurant(response.data);
    } catch (error) {
      console.error("Failed to load restaurant:", error);
    }
  };

  const loadMenuItems = async () => {
    try {
      const response = await menuItemAPI.getByRestaurant(id);
      setMenuItems(response.data);
    } catch (error) {
      console.error("Failed to load menu items:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadReviews = async () => {
    try {
      const response = await reviewAPI.getByRestaurant(id);
      setReviews(response.data);
    } catch (error) {
      console.error("Failed to load reviews:", error);
    }
  };

  const handleAddToCart = async (menuItemId) => {
    if (!isAuthenticated) {
      alert("Please login to add items to cart");
      return;
    }

    try {
      await addToCart(menuItemId, 1);
      alert("Item added to cart!");
    } catch (error) {
      alert(error.message || "Failed to add item to cart");
    }
  };

  const handleReviewSubmit = () => {
    loadReviews();
    setShowReviewModal(false);
  };

  if (loading) {
    return <Loading />;
  }

  if (!restaurant) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="text-gray-500">Restaurant not found</p>
      </div>
    );
  }

  const averageRating =
    reviews.length > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
      : 0;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Restaurant Header */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-6">
          {restaurant.logoUrl && (
            <img
              src={restaurant.logoUrl}
              alt={restaurant.name}
              className="w-full md:w-48 h-48 object-cover rounded-lg"
              onError={(e) => {
                e.target.src =
                  "https://via.placeholder.com/400x300?text=Restaurant";
              }}
            />
          )}
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">{restaurant.name}</h1>
            <p className="text-gray-600 mb-4">{restaurant.description}</p>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center">
                <span className="font-semibold mr-2">📍 Address:</span>
                {restaurant.address}
              </div>
              {restaurant.phoneNumber && (
                <div className="flex items-center">
                  <span className="font-semibold mr-2">📞 Phone:</span>
                  {restaurant.phoneNumber}
                </div>
              )}
              {reviews.length > 0 && (
                <div className="flex items-center">
                  <span className="font-semibold mr-2">⭐ Rating:</span>
                  {averageRating.toFixed(1)} ({reviews.length} reviews)
                </div>
              )}
            </div>
            {isAuthenticated && (
              <button
                onClick={() => setShowReviewModal(true)}
                className="mt-4 bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700"
              >
                Write a Review
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Menu</h2>
        {menuItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems
              .filter((item) => item.available)
              .map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
                >
                  {item.imageUrl && (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        e.target.src =
                          "https://via.placeholder.com/400x300?text=Food";
                      }}
                    />
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-orange-600">
                        ${item.price.toFixed(2)}
                      </span>
                      <button
                        onClick={() => handleAddToCart(item.id)}
                        className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700 transition-colors"
                      >
                        Add to Cart
                      </button>
                    </div>
                    {item.stock !== undefined && (
                      <p className="text-sm text-gray-500 mt-2">
                        Stock: {item.stock}
                      </p>
                    )}
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <p className="text-gray-500">No menu items available</p>
        )}
      </div>

      {/* Reviews */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Reviews</h2>
        {reviews.length > 0 ? (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="bg-white rounded-lg shadow-md p-6"
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="font-semibold">
                      {review.userName || "Anonymous"}
                    </h4>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={
                            i < review.rating
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </span>
                </div>
                {review.comment && (
                  <p className="text-gray-600 mt-2">{review.comment}</p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No reviews yet</p>
        )}
      </div>

      {showReviewModal && (
        <ReviewModal
          restaurantId={id}
          menuItemId={selectedMenuItem?.id}
          onClose={() => setShowReviewModal(false)}
          onSubmit={handleReviewSubmit}
        />
      )}
    </div>
  );
};

export default RestaurantDetail;
