import { useState, useEffect, useMemo } from 'react'
import './App.css'
import restaurantsData from './data/restaurants.json'
import RestaurantList from './components/RestaurantList'
import Menu from './components/Menu'
import Cart from './components/Cart'
import OrderSummary from './components/OrderSummary'

function App() {
  const [restaurants, setRestaurants] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [userLang, setUserLang] = useState('zh'); // Language for browsing menu
  const [displayLang, setDisplayLang] = useState('vi'); // Language for showing to staff
  const [view, setView] = useState('list'); // 'list', 'menu', 'order'
  const [cart, setCart] = useState({}); // { itemId: qty }
  const [favorites, setFavorites] = useState([]);
  const [showLangModal, setShowLangModal] = useState(false);

  useEffect(() => {
    // Load built-in restaurants
    let allRestaurants = [...restaurantsData];

    // Load custom restaurants from localStorage
    const customRestaurantsJson = localStorage.getItem('myMenuCustomRestaurants');
    if (customRestaurantsJson) {
      try {
        const customRestaurants = JSON.parse(customRestaurantsJson);
        // Assign unique IDs to custom restaurants (starting from 1000)
        const customWithIds = customRestaurants.map((r, index) => ({
          ...r,
          id: 1000 + index,
          status: r.status || 'open',
          image: r.image || ''
        }));
        allRestaurants = [...customWithIds, ...allRestaurants];
      } catch (e) {
        console.error('Failed to load custom restaurants:', e);
      }
    }

    setRestaurants(allRestaurants);

    // Load favorites from local storage
    const savedFavs = localStorage.getItem('myMenuFavorites');
    if (savedFavs) {
      setFavorites(JSON.parse(savedFavs));
    }

    // Load language preferences
    const savedUserLang = localStorage.getItem('myMenuUserLang');
    const savedDisplayLang = localStorage.getItem('myMenuDisplayLang');
    if (savedUserLang) setUserLang(savedUserLang);
    if (savedDisplayLang) setDisplayLang(savedDisplayLang);
  }, []);

  const handleRestaurantSelect = (restaurant) => {
    setSelectedRestaurant(restaurant);
    setView('menu');
    setCart({}); // Reset cart when switching restaurants
  };

  const updateUserLang = (lang) => {
    setUserLang(lang);
    localStorage.setItem('myMenuUserLang', lang);
  };

  const updateDisplayLang = (lang) => {
    setDisplayLang(lang);
    localStorage.setItem('myMenuDisplayLang', lang);
  };

  const updateCart = (itemId, change) => {
    setCart(prev => {
      const newQty = (prev[itemId] || 0) + change;
      if (newQty <= 0) {
        const { [itemId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [itemId]: newQty };
    });
  };

  const toggleFavorite = (itemId) => {
    setFavorites(prev => {
      const newFavs = prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId];
      localStorage.setItem('myMenuFavorites', JSON.stringify(newFavs));
      return newFavs;
    });
  };

  // Computed Cart Data
  const cartData = useMemo(() => {
    if (!selectedRestaurant) return { count: 0, price: 0, items: [] };

    const allItems = selectedRestaurant.menu.flatMap(cat => cat.items);
    let count = 0;
    let price = 0;
    const items = [];

    for (const [id, qty] of Object.entries(cart)) {
      const item = allItems.find(i => i.id === parseInt(id));
      if (item) {
        count += qty;
        price += item.price * qty;
        items.push({ ...item, qty });
      }
    }

    return { count, price, items };
  }, [cart, selectedRestaurant]);

  const goBack = () => {
    if (view === 'order') {
      setView('menu');
    } else if (view === 'menu') {
      setView('list');
      setSelectedRestaurant(null);
    }
  };

  const handleImportRestaurant = (restaurantData) => {
    try {
      // Get existing custom restaurants
      const existingJson = localStorage.getItem('myMenuCustomRestaurants');
      const existing = existingJson ? JSON.parse(existingJson) : [];

      // Add new restaurant
      const updated = [restaurantData, ...existing];
      localStorage.setItem('myMenuCustomRestaurants', JSON.stringify(updated));

      // Reload restaurants
      const customWithIds = updated.map((r, index) => ({
        ...r,
        id: 1000 + index,
        status: r.status || 'open',
        image: r.image || ''
      }));
      setRestaurants([...customWithIds, ...restaurantsData]);

      return true;
    } catch (e) {
      console.error('Failed to import restaurant:', e);
      return false;
    }
  };

  return (
    <div className="container">
      {/* Header - Only show in List and Menu views (Order has its own header) */}
      {view !== 'order' && (
        <header className="p-4 border-b flex justify-between items-center bg-white sticky top-0 z-10 shadow-sm h-16 shrink-0">
          <div className="flex items-center overflow-hidden">
            {view !== 'list' && (
              <button
                onClick={goBack}
                className="mr-2 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-600 shrink-0"
              >
                <i className="fas fa-arrow-left"></i>
              </button>
            )}
            <h1 className="font-bold text-lg text-emerald-600 truncate">
              {view === 'list' ? 'MyMenu' : selectedRestaurant?.name}
            </h1>
          </div>

          <button
            onClick={() => setShowLangModal(true)}
            className="px-3 py-1 rounded-full bg-gray-100 text-sm font-medium text-gray-600 hover:bg-gray-200 transition-colors shrink-0 ml-2 flex items-center gap-1"
          >
            <i className="fas fa-language"></i>
            <span>{userLang.toUpperCase()}</span>
          </button>
        </header>
      )}

      {/* Language Selector Modal */}
      {showLangModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowLangModal(false)}>
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-800">
                {userLang === 'zh' ? '语言设置' : userLang === 'vi' ? 'Cài đặt ngôn ngữ' : 'Language Settings'}
              </h3>
              <button onClick={() => setShowLangModal(false)} className="text-gray-400 hover:text-gray-600">
                <i className="fas fa-times"></i>
              </button>
            </div>

            {/* User Language */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {userLang === 'zh' ? '🧑 浏览语言（您看菜单）' : userLang === 'vi' ? '🧑 Ngôn ngữ duyệt' : '🧑 Browsing Language'}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['zh', 'vi', 'en'].map(lang => (
                  <button
                    key={lang}
                    onClick={() => updateUserLang(lang)}
                    className={`py-2 px-3 rounded-lg border-2 transition-colors ${userLang === lang
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700 font-bold'
                        : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                      }`}
                  >
                    {lang === 'zh' ? '中文' : lang === 'vi' ? 'Tiếng Việt' : 'English'}
                  </button>
                ))}
              </div>
            </div>

            {/* Display Language */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {userLang === 'zh' ? '👨‍🍳 展示语言（给店员看）' : userLang === 'vi' ? '👨‍🍳 Ngôn ngữ hiển thị' : '👨‍🍳 Display Language'}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['zh', 'vi', 'en'].map(lang => (
                  <button
                    key={lang}
                    onClick={() => updateDisplayLang(lang)}
                    className={`py-2 px-3 rounded-lg border-2 transition-colors ${displayLang === lang
                        ? 'border-blue-500 bg-blue-50 text-blue-700 font-bold'
                        : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                      }`}
                  >
                    {lang === 'zh' ? '中文' : lang === 'vi' ? 'Tiếng Việt' : 'English'}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setShowLangModal(false)}
              className="w-full bg-emerald-500 text-white py-2.5 rounded-lg hover:bg-emerald-600 transition-colors font-medium"
            >
              {userLang === 'zh' ? '完成' : userLang === 'vi' ? 'Xong' : 'Done'}
            </button>
          </div>
        </div>
      )}

      <main className="flex-1 bg-gray-50 overflow-hidden flex flex-col relative">
        {view === 'list' && (
          <div className="flex-1 overflow-y-auto p-4">
            <RestaurantList
              restaurants={restaurants}
              lang={userLang}
              onSelect={handleRestaurantSelect}
              onImport={handleImportRestaurant}
            />
          </div>
        )}

        {view === 'menu' && selectedRestaurant && (
          <>
            <Menu
              restaurant={selectedRestaurant}
              lang={userLang}
              cart={cart}
              onUpdateCart={updateCart}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
            <Cart
              totalCount={cartData.count}
              totalPrice={cartData.price}
              onClick={() => setView('order')}
            />
          </>
        )}

        {view === 'order' && (
          <OrderSummary
            cartItems={cartData.items}
            totalPrice={cartData.price}
            onBack={() => setView('menu')}
            lang={displayLang}
          />
        )}
      </main>
    </div>
  )
}

export default App
