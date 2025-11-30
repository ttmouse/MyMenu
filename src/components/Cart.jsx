import React from 'react';

const Cart = ({ totalCount, totalPrice, onClick }) => {
    if (totalCount === 0) return null;

    return (
        <div className="absolute bottom-4 left-4 right-4 z-30">
            <div
                className="bg-gray-900 text-white rounded-full shadow-2xl flex items-center justify-between p-1 pr-2 h-14 cursor-pointer active:scale-95 transition-transform"
                onClick={onClick}
            >
                <div className="flex items-center h-full">
                    <div className="bg-gray-700 w-12 h-12 rounded-full flex items-center justify-center ml-1 relative border-2 border-gray-800">
                        <i className="fas fa-shopping-cart text-xl text-white"></i>
                        <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-gray-900">
                            {totalCount}
                        </div>
                    </div>
                    <div className="ml-3 flex flex-col justify-center">
                        <span className="font-bold text-lg leading-tight">{totalPrice}k</span>
                        <span className="text-xs text-gray-400">Total</span>
                    </div>
                </div>
                <button className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-2 px-6 rounded-full transition-colors h-10 flex items-center">
                    View
                </button>
            </div>
        </div>
    );
};

export default Cart;
