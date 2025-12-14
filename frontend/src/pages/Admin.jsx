import { useState, useEffect } from 'react';
import { restaurantAPI, menuItemAPI } from '../services/api';
import ProtectedRoute from '../components/ProtectedRoute';
import Loading from '../components/Loading';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('restaurants');
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showRestaurantModal, setShowRestaurantModal] = useState(false);
  const [showMenuItemModal, setShowMenuItemModal] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [editingRestaurant, setEditingRestaurant] = useState(null);
  const [editingMenuItem, setEditingMenuItem] = useState(null);

  const loadRestaurants = async () => {
    setLoading(true);
    try {
      const response = await restaurantAPI.getAll();
      setRestaurants(response.data);
    } catch (error) {
      console.error('Failed to load restaurants:', error);
      alert('Failed to load restaurants');
    } finally {
      setLoading(false);
    }
  };

  const handleRestaurantSubmit = async (formData) => {
    try {
      if (editingRestaurant) {
        await restaurantAPI.update(editingRestaurant.id, formData);
      } else {
        await restaurantAPI.create(formData);
      }
      setShowRestaurantModal(false);
      setEditingRestaurant(null);
      loadRestaurants();
    } catch (error) {
      alert(error.message || 'Failed to save restaurant');
    }
  };

  const handleMenuItemSubmit = async (formData) => {
    try {
      if (editingMenuItem) {
        await menuItemAPI.update(
          selectedRestaurant.id,
          editingMenuItem.id,
          formData
        );
      } else {
        await menuItemAPI.create(selectedRestaurant.id, formData);
      }
      setShowMenuItemModal(false);
      setEditingMenuItem(null);
      loadRestaurants();
    } catch (error) {
      alert(error.message || 'Failed to save menu item');
    }
  };

  const handleDeleteRestaurant = async (id) => {
    if (!confirm('Are you sure you want to delete this restaurant?')) return;
    try {
      await restaurantAPI.delete(id);
      loadRestaurants();
    } catch (error) {
      alert('Failed to delete restaurant');
    }
  };

  const handleDeleteMenuItem = async (restaurantId, menuItemId) => {
    if (!confirm('Are you sure you want to delete this menu item?')) return;
    try {
      await menuItemAPI.delete(restaurantId, menuItemId);
      loadRestaurants();
    } catch (error) {
      alert('Failed to delete menu item');
    }
  };

  useEffect(() => {
    loadRestaurants();
  }, []);

  return (
    <ProtectedRoute requireAdmin={true}>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Admin Panel</h1>

        <div className="mb-6">
          <div className="flex space-x-4 border-b">
            <button
              onClick={() => setActiveTab('restaurants')}
              className={`px-4 py-2 font-semibold ${
                activeTab === 'restaurants'
                  ? 'border-b-2 border-orange-600 text-orange-600'
                  : 'text-gray-600'
              }`}
            >
              Restaurants
            </button>
          </div>
        </div>

        {activeTab === 'restaurants' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Restaurants</h2>
              <button
                onClick={() => {
                  setEditingRestaurant(null);
                  setShowRestaurantModal(true);
                }}
                className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700"
              >
                Add Restaurant
              </button>
            </div>

            {loading ? (
              <Loading />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {restaurants.map((restaurant) => (
                  <div
                    key={restaurant.id}
                    className="bg-white rounded-lg shadow-md p-6"
                  >
                    {restaurant.logoUrl && (
                      <img
                        src={restaurant.logoUrl}
                        alt={restaurant.name}
                        className="w-full h-32 object-cover rounded mb-4"
                      />
                    )}
                    <h3 className="text-xl font-bold mb-2">{restaurant.name}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {restaurant.description}
                    </p>
                    <div className="space-y-2 mb-4">
                      <button
                        onClick={() => {
                          setSelectedRestaurant(restaurant);
                          setShowMenuItemModal(true);
                          setEditingMenuItem(null);
                        }}
                        className="w-full bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700"
                      >
                        Add Menu Item
                      </button>
                      <button
                        onClick={() => {
                          setEditingRestaurant(restaurant);
                          setShowRestaurantModal(true);
                        }}
                        className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteRestaurant(restaurant.id)}
                        className="w-full bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </div>
                    {restaurant.menuItems && restaurant.menuItems.length > 0 && (
                      <div className="mt-4">
                        <h4 className="font-semibold mb-2">Menu Items:</h4>
                        <div className="space-y-2">
                          {restaurant.menuItems.map((item) => (
                            <div
                              key={item.id}
                              className="flex justify-between items-center bg-gray-50 p-2 rounded"
                            >
                              <span className="text-sm">{item.name}</span>
                              <div className="space-x-2">
                                <button
                                  onClick={() => {
                                    setSelectedRestaurant(restaurant);
                                    setEditingMenuItem(item);
                                    setShowMenuItemModal(true);
                                  }}
                                  className="text-blue-600 hover:text-blue-700 text-sm"
                                >
                                  Edit
                                </button>
                                <button
                                  onClick={() =>
                                    handleDeleteMenuItem(restaurant.id, item.id)
                                  }
                                  className="text-red-600 hover:text-red-700 text-sm"
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {showRestaurantModal && (
          <RestaurantModal
            restaurant={editingRestaurant}
            onClose={() => {
              setShowRestaurantModal(false);
              setEditingRestaurant(null);
            }}
            onSubmit={handleRestaurantSubmit}
          />
        )}

        {showMenuItemModal && selectedRestaurant && (
          <MenuItemModal
            restaurant={selectedRestaurant}
            menuItem={editingMenuItem}
            onClose={() => {
              setShowMenuItemModal(false);
              setEditingMenuItem(null);
              setSelectedRestaurant(null);
            }}
            onSubmit={handleMenuItemSubmit}
          />
        )}
      </div>
    </ProtectedRoute>
  );
};

const RestaurantModal = ({ restaurant, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: restaurant?.name || '',
    description: restaurant?.description || '',
    address: restaurant?.address || '',
    phoneNumber: restaurant?.phoneNumber || '',
    logoUrl: restaurant?.logoUrl || '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold mb-4">
          {restaurant ? 'Edit Restaurant' : 'Add Restaurant'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="3"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Address *
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number *
            </label>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Logo URL
            </label>
            <input
              type="url"
              name="logoUrl"
              value={formData.logoUrl}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700"
            >
              {restaurant ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const MenuItemModal = ({ restaurant, menuItem, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: menuItem?.name || '',
    description: menuItem?.description || '',
    price: menuItem?.price || '',
    imageUrl: menuItem?.imageUrl || '',
    stock: menuItem?.stock || '',
    available: menuItem?.available !== undefined ? menuItem.available : true,
  });

  const handleChange = (e) => {
    const value =
      e.target.type === 'checkbox'
        ? e.target.checked
        : e.target.type === 'number'
        ? parseFloat(e.target.value) || ''
        : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold mb-4">
          {menuItem ? 'Edit Menu Item' : 'Add Menu Item'}
        </h2>
        <p className="text-sm text-gray-600 mb-4">
          Restaurant: {restaurant.name}
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="3"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Price *
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              step="0.01"
              min="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Stock *
            </label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              required
              min="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Image URL
            </label>
            <input
              type="url"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              name="available"
              checked={formData.available}
              onChange={handleChange}
              className="mr-2"
            />
            <label className="text-sm font-medium text-gray-700">
              Available
            </label>
          </div>
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700"
            >
              {menuItem ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Admin;

