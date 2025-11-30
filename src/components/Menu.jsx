import React, { useState, useEffect, useRef } from 'react';
import MenuItem from './MenuItem';

const Menu = ({ restaurant, lang, cart, onUpdateCart, favorites, onToggleFavorite }) => {
    const [activeCategory, setActiveCategory] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const scrollContainerRef = useRef(null);
    const categoryRefs = useRef([]);

    // Filter menu based on search query and add Favorites category
    const filteredMenu = React.useMemo(() => {
        let menu = restaurant.menu;

        // 1. Filter by search query
        if (searchQuery) {
            const lowerQuery = searchQuery.toLowerCase();
            menu = menu.map(cat => ({
                ...cat,
                items: cat.items.filter(item =>
                    (item.nameCN && item.nameCN.toLowerCase().includes(lowerQuery)) ||
                    (item.nameVN && item.nameVN.toLowerCase().includes(lowerQuery)) ||
                    (item.nameEN && item.nameEN.toLowerCase().includes(lowerQuery))
                )
            })).filter(cat => cat.items.length > 0);
        }

        // 2. Add Favorites category if not searching (or if searching and favorites match)
        // Only add if there are favorites for this restaurant
        const allItems = restaurant.menu.flatMap(cat => cat.items);
        const favoriteItems = allItems.filter(item => favorites.includes(item.id));

        if (favoriteItems.length > 0 && !searchQuery) {
            const favCategory = {
                nameCN: "我的收藏",
                nameVN: "Yêu thích",
                nameEN: "Favorites",
                items: favoriteItems
            };
            return [favCategory, ...menu];
        }

        return menu;
    }, [restaurant, searchQuery, favorites]);

    const scrollToCategory = (index) => {
        setActiveCategory(index);
        const el = document.getElementById(`cat-${index}`);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const onScroll = (e) => {
        const container = e.target;
        // Simple scroll spy
        // Note: This might need refinement for perfect accuracy
        restaurant.menu.forEach((_, index) => {
            const el = document.getElementById(`cat-${index}`);
            if (el) {
                const rect = el.getBoundingClientRect();
                // Check if element is near the top (considering header offset)
                if (rect.top <= 150 && rect.bottom > 150) {
                    setActiveCategory(index);
                }
            }
        });
    };

    const getCategoryName = (cat) => {
        if (lang === 'zh') return cat.nameCN;
        if (lang === 'vi') return cat.nameVN;
        return cat.nameEN;
    };

    return (
        <div className="flex flex-col h-full bg-white relative" style={{ height: '100%' }}>
            {/* Search Bar */}
            <div className="p-3 bg-white border-b border-gray-100 sticky top-0 z-20">
                <div className="relative">
                    <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                    <input
                        type="text"
                        placeholder={lang === 'zh' ? "搜索菜品..." : lang === 'vi' ? "Tìm món ăn..." : "Search food..."}
                        className="w-full bg-gray-100 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex-1 flex overflow-hidden">
                {/* Sidebar (Categories) - Only show if not searching or if search yields results */}
                {!searchQuery && (
                    <div className="w-24 bg-gray-50 overflow-y-auto no-scrollbar pb-20 border-r border-gray-100">
                        {filteredMenu.map((cat, index) => (
                            <div
                                key={index}
                                onClick={() => scrollToCategory(index)}
                                className={`p-3 text-xs text-center cursor-pointer border-b border-gray-100 transition-colors duration-200 flex flex-col justify-center min-h-[60px] ${activeCategory === index
                                    ? 'bg-white text-emerald-600 border-l-4 border-l-emerald-500 font-bold'
                                    : 'text-gray-500 hover:bg-gray-100'
                                    }`}
                            >
                                <span>{getCategoryName(cat)}</span>
                            </div>
                        ))}
                    </div>
                )}

                {/* Main Content */}
                <div
                    className="flex-1 overflow-y-auto smooth-scroll pb-24"
                    onScroll={onScroll}
                    ref={scrollContainerRef}
                >
                    {filteredMenu.map((cat, index) => (
                        <div key={index} id={`cat-${index}`} className="mb-2">
                            {/* Category Header */}
                            <div className="sticky top-0 bg-white/95 backdrop-blur-sm px-4 py-2 z-10 shadow-sm border-b border-gray-50">
                                <h3 className="font-bold text-gray-800 text-sm">
                                    {getCategoryName(cat)}
                                </h3>
                            </div>

                            {/* Items */}
                            <div>
                                {cat.items.map(item => (
                                    <MenuItem
                                        key={item.id}
                                        item={item}
                                        lang={lang}
                                        qty={cart[item.id] || 0}
                                        onUpdateCart={onUpdateCart}
                                        isFavorite={favorites.includes(item.id)}
                                        onToggleFavorite={onToggleFavorite}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}

                    {filteredMenu.length === 0 && (
                        <div className="p-8 text-center text-gray-400">
                            <p>{lang === 'zh' ? '未找到相关菜品' : 'No items found'}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Menu;
