import React from 'react';

const MenuItem = ({ item, lang, qty, onUpdateCart, isFavorite, onToggleFavorite }) => {
    const getName = () => {
        if (lang === 'zh') return item.nameCN;
        if (lang === 'vi') return item.nameVN;
        return item.nameEN;
    };

    const getSubName = () => {
        if (lang === 'zh') return item.nameVN; // Show VN as sub for ZH
        if (lang === 'vi') return item.nameCN; // Show CN as sub for VI
        return item.nameVN; // Show VN as sub for EN
    };

    return (
        <div className="flex p-4 border-b border-gray-50 last:border-b-0 bg-white">
            {/* Item Text */}
            <div className="flex-1 pr-2">
                <div className="flex items-center mb-1">
                    <h4 className="font-bold text-gray-800 text-base leading-tight">{getName()}</h4>
                    <button
                        onClick={(e) => { e.stopPropagation(); onToggleFavorite(item.id); }}
                        className={`ml-2 text-lg focus:outline-none transition-colors ${isFavorite ? 'text-red-500' : 'text-gray-300 hover:text-red-400'}`}
                    >
                        <i className={`${isFavorite ? 'fas' : 'far'} fa-heart`}></i>
                    </button>
                </div>
                <p className="text-xs text-gray-500 mb-1">{getSubName()}</p>
                <div className="font-semibold text-emerald-600">{item.price}k</div>
            </div>

            {/* Add/Remove Controls */}
            <div className="flex items-end">
                {qty > 0 ? (
                    <div className="flex items-center">
                        <button
                            onClick={() => onUpdateCart(item.id, -1)}
                            className="w-7 h-7 rounded-full border border-gray-300 text-gray-500 flex items-center justify-center active:bg-gray-100"
                        >
                            <i className="fas fa-minus text-xs"></i>
                        </button>
                        <span className="w-8 text-center font-medium text-sm">{qty}</span>
                        <button
                            onClick={() => onUpdateCart(item.id, 1)}
                            className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center active:bg-emerald-600 shadow-sm"
                        >
                            <i className="fas fa-plus text-xs"></i>
                        </button>
                    </div>
                ) : (
                    <button
                        onClick={() => onUpdateCart(item.id, 1)}
                        className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center active:bg-emerald-600 shadow-sm relative"
                    >
                        <i className="fas fa-plus text-xs"></i>
                    </button>
                )}
            </div>
        </div>
    );
};

export default MenuItem;
