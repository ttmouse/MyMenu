import React from 'react';

const OrderSummary = ({ cartItems, totalPrice, onBack, lang }) => {
    return (
        <div className="flex flex-col h-full bg-white">
            <header className="bg-white p-4 shadow-sm z-10 flex items-center sticky top-0 border-b border-gray-100">
                <button
                    onClick={onBack}
                    className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-full mr-2"
                >
                    <i className="fas fa-arrow-left"></i>
                </button>
                <h1 className="text-xl font-bold text-gray-800">
                    {lang === 'zh' ? '订单详情' : lang === 'vi' ? 'Chi tiết đơn hàng' : 'Order Details'}
                </h1>
            </header>

            <div className="flex-1 overflow-y-auto p-4">
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 mb-6">
                    <h2 className="font-bold text-gray-700 mb-4 border-b border-gray-200 pb-2">
                        {lang === 'zh' ? '已点餐品' : lang === 'vi' ? 'Món đã chọn' : 'Items'}
                    </h2>

                    {cartItems.map(item => (
                        <div key={item.id} className="flex justify-between items-start mb-4 last:mb-0 pb-4 border-b border-gray-100 last:border-b-0">
                            <div className="flex-1 pr-3">
                                {/* Vietnamese name - PRIMARY (Large and Bold) */}
                                <div className="text-lg font-bold text-gray-900 mb-1 leading-tight">
                                    {item.nameVN}
                                </div>

                                {/* Chinese name - SECONDARY (Smaller) */}
                                <div className="text-sm text-gray-600 mb-1">
                                    {item.nameCN}
                                </div>

                                {/* Quantity */}
                                <div className="text-sm text-gray-500 mt-2">
                                    {lang === 'zh' ? '数量' : lang === 'vi' ? 'Số lượng' : 'Qty'}: <span className="font-semibold text-gray-700">×{item.qty}</span>
                                </div>
                            </div>

                            <div className="text-right shrink-0">
                                <div className="text-xl font-bold text-emerald-600">{item.price * item.qty}k</div>
                                <div className="text-xs text-gray-400 mt-1">{item.price}k/ea</div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-between items-center p-5 bg-emerald-50 rounded-xl border-2 border-emerald-200">
                    <span className="text-lg font-bold text-gray-800">
                        {lang === 'zh' ? '总计' : lang === 'vi' ? 'Tổng cộng' : 'Total'}
                    </span>
                    <span className="text-3xl font-bold text-emerald-600">{totalPrice}k</span>
                </div>

                <div className="mt-8 text-center text-gray-400 text-sm">
                    <p>{lang === 'zh' ? '请向服务员出示此页面' : lang === 'vi' ? 'Vui lòng đưa màn hình này cho nhân viên' : 'Please show this screen to the waiter'}</p>
                </div>
            </div>

            <div className="p-4 bg-white shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
                <button
                    onClick={onBack}
                    className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 rounded-xl shadow-lg transition-colors flex items-center justify-center"
                >
                    <i className="fas fa-plus-circle mr-2"></i>
                    {lang === 'zh' ? '继续点单' : lang === 'vi' ? 'Tiếp tục gọi món' : 'Continue Ordering'}
                </button>
            </div>
        </div>
    );
};

export default OrderSummary;
