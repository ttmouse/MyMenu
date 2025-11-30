import React, { useState } from 'react';

const RestaurantList = ({ restaurants, lang, onSelect, onImport }) => {
    const [showImportModal, setShowImportModal] = useState(false);
    const [importJson, setImportJson] = useState('');
    const [importError, setImportError] = useState('');

    const handlePasteFromClipboard = async () => {
        setImportError('');
        try {
            // Check if clipboard API is available
            if (!navigator.clipboard || !navigator.clipboard.readText) {
                setImportError(lang === 'zh'
                    ? '您的浏览器不支持自动粘贴，请手动粘贴到下方文本框'
                    : 'Browser does not support auto-paste, please paste manually');
                return;
            }

            const text = await navigator.clipboard.readText();

            if (!text || text.trim() === '') {
                setImportError(lang === 'zh'
                    ? '剪贴板为空，请先复制 JSON 数据'
                    : 'Clipboard is empty');
                return;
            }

            setImportJson(text);
            // Show success feedback
            alert(lang === 'zh' ? '已粘贴！请检查内容后点击确认导入' : 'Pasted! Please check and confirm');
        } catch (e) {
            console.error('Clipboard error:', e);
            setImportError(lang === 'zh'
                ? '无法读取剪贴板。请手动粘贴到下方文本框（长按文本框选择粘贴）'
                : 'Cannot read clipboard. Please paste manually (long press textbox)');
        }
    };

    const handleImport = () => {
        setImportError('');
        try {
            const data = JSON.parse(importJson);

            // Validate required fields
            if (!data.name || !data.menu || !Array.isArray(data.menu)) {
                setImportError(lang === 'zh' ? '数据格式不正确，请检查 name 和 menu 字段' : 'Invalid format');
                return;
            }

            const success = onImport(data);
            if (success) {
                setShowImportModal(false);
                setImportJson('');
                alert(lang === 'zh' ? '导入成功！' : lang === 'vi' ? 'Nhập thành công!' : 'Import successful!');
            } else {
                setImportError(lang === 'zh' ? '导入失败，请重试' : 'Import failed');
            }
        } catch (e) {
            setImportError(lang === 'zh' ? 'JSON 格式错误，请检查' : 'Invalid JSON format');
        }
    };

    return (
        <div className="flex flex-col">
            <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold text-lg">
                    {lang === 'zh' ? '选择店铺' : lang === 'vi' ? 'Chọn Nhà Hàng' : 'Select Restaurant'}
                </h2>
                <button
                    onClick={() => setShowImportModal(true)}
                    className="px-3 py-1.5 bg-emerald-500 text-white text-sm rounded-lg hover:bg-emerald-600 transition-colors flex items-center gap-1"
                >
                    <i className="fas fa-plus"></i>
                    <span>{lang === 'zh' ? '导入店铺' : lang === 'vi' ? 'Nhập' : 'Import'}</span>
                </button>
            </div>

            <div className="flex flex-col gap-4">
                {restaurants.map(restaurant => (
                    <div
                        key={restaurant.id}
                        onClick={() => onSelect(restaurant)}
                        className="bg-white rounded-xl p-4 shadow-md active:scale-95 transition-transform cursor-pointer flex items-center justify-between border border-gray-100 hover:shadow-lg"
                    >
                        <div className="flex items-center">
                            <div className="w-16 h-16 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 mr-4 overflow-hidden shrink-0">
                                {restaurant.image ? (
                                    <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
                                ) : (
                                    <i className="fas fa-store text-2xl"></i>
                                )}
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-800">{restaurant.name}</h3>
                                <p className="text-sm text-gray-500 line-clamp-1">{restaurant.description}</p>
                                <div className="mt-1 flex items-center text-xs text-gray-400">
                                    <span className="bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded">
                                        {restaurant.status === 'open' ? (lang === 'zh' ? '营业中' : lang === 'vi' ? 'Đang mở' : 'Open') : 'Closed'}
                                    </span>
                                    <span className="mx-2">•</span>
                                    <span>{restaurant.rating} ★</span>
                                </div>
                            </div>
                        </div>
                        <div className="text-gray-300">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </div>
                    </div>
                ))}

                {/* Coming Soon Placeholder */}
                <div className="bg-gray-50 rounded-xl p-4 border border-dashed border-gray-300 flex items-center justify-center text-gray-400">
                    <span>
                        {lang === 'zh' ? '更多店铺即将入驻...' : lang === 'vi' ? 'Sắp có thêm nhà hàng...' : 'More restaurants coming soon...'}
                    </span>
                </div>
            </div>

            {/* Import Modal */}
            {showImportModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowImportModal(false)}>
                    <div className="bg-white rounded-2xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-gray-800">
                                {lang === 'zh' ? '导入店铺数据' : lang === 'vi' ? 'Nhập dữ liệu' : 'Import Restaurant'}
                            </h3>
                            <button onClick={() => setShowImportModal(false)} className="text-gray-400 hover:text-gray-600">
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        {/* AI Prompt Template Section */}
                        <div className="mb-4 p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                            <div className="flex justify-between items-center mb-2">
                                <p className="text-sm font-semibold text-emerald-800">
                                    {lang === 'zh' ? '📋 AI 提示词模板' : lang === 'vi' ? '📋 Mẫu prompt AI' : '📋 AI Prompt Template'}
                                </p>
                                <button
                                    onClick={() => {
                                        const promptText = `请帮我将这张菜单图片转换成 JSON 格式的数据。

**要求：**
1. 严格按照以下 JSON 结构输出
2. 识别菜单中的所有菜品，包括名称和价格
3. 将菜品按类别分组（如果菜单有分类的话）
4. 提供中文、越南语、英文三种语言的翻译
5. **重要：请将 JSON 数据放在代码块中输出，方便复制**

**JSON 格式模板：**
\`\`\`json
{
  "name": "店铺名称",
  "description": "店铺简介（中文） / Mô tả (Tiếng Việt) / Description (English)",
  "rating": 4.5,
  "menu": [
    {
      "nameCN": "分类名称（中文）",
      "nameVN": "Tên danh mục (Tiếng Việt)",
      "nameEN": "Category Name (English)",
      "items": [
        {
          "id": 1001,
          "nameCN": "菜品名称（中文）",
          "nameVN": "Tên món ăn (Tiếng Việt)",
          "nameEN": "Dish Name (English)",
          "price": 50
        }
      ]
    }
  ]
}
\`\`\`

**注意事项：**
- id 从 1001 开始递增，每个菜品的 id 必须唯一
- price 只需要数字，不要带单位（默认单位是千越南盾 k）
- rating 可以设置为 4.0-5.0 之间的任意值
- 如果菜单图片没有明确的分类，可以创建一个通用分类
- **请将完整的 JSON 放在 \`\`\`json 代码块中，这样我可以直接复制**`;
                                        navigator.clipboard.writeText(promptText);
                                        alert(lang === 'zh' ? '提示词已复制！' : lang === 'vi' ? 'Đã sao chép!' : 'Copied!');
                                    }}
                                    className="px-2 py-1 bg-emerald-600 text-white text-xs rounded hover:bg-emerald-700 transition-colors"
                                >
                                    <i className="fas fa-copy mr-1"></i>
                                    {lang === 'zh' ? '复制' : lang === 'vi' ? 'Sao chép' : 'Copy'}
                                </button>
                            </div>
                            <p className="text-xs text-emerald-700">
                                {lang === 'zh'
                                    ? '复制此提示词，在任何 AI 助手（Claude、ChatGPT 等）中上传菜单图片，即可生成 JSON 数据'
                                    : lang === 'vi'
                                        ? 'Sao chép prompt này, tải ảnh menu lên AI (Claude, ChatGPT...) để tạo JSON'
                                        : 'Copy this prompt, upload menu image to any AI (Claude, ChatGPT...) to generate JSON'}
                            </p>
                        </div>

                        <div className="flex justify-between items-center mb-3">
                            <p className="text-sm text-gray-600">
                                {lang === 'zh' ? '粘贴从 AI 生成的 JSON 数据：' : lang === 'vi' ? 'Dán JSON từ AI:' : 'Paste JSON from AI:'}
                            </p>
                            <button
                                onClick={handlePasteFromClipboard}
                                className="px-3 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600 transition-colors flex items-center gap-1"
                            >
                                <i className="fas fa-clipboard"></i>
                                {lang === 'zh' ? '从剪贴板粘贴' : lang === 'vi' ? 'Dán từ clipboard' : 'Paste from Clipboard'}
                            </button>
                        </div>

                        <textarea
                            value={importJson}
                            onChange={(e) => setImportJson(e.target.value)}
                            placeholder='{"name": "店铺名", "description": "...", "menu": [...]}'
                            className="w-full h-64 p-3 border border-gray-300 rounded-lg text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />

                        {importError && (
                            <div className="mt-2 text-sm text-red-500">
                                {importError}
                            </div>
                        )}

                        <div className="mt-4 flex gap-2">
                            <button
                                onClick={handleImport}
                                className="flex-1 bg-emerald-500 text-white py-2.5 rounded-lg hover:bg-emerald-600 transition-colors font-medium"
                            >
                                {lang === 'zh' ? '确认导入' : lang === 'vi' ? 'Xác nhận' : 'Confirm'}
                            </button>
                            <button
                                onClick={() => setShowImportModal(false)}
                                className="px-4 bg-gray-100 text-gray-600 py-2.5 rounded-lg hover:bg-gray-200 transition-colors"
                            >
                                {lang === 'zh' ? '取消' : lang === 'vi' ? 'Hủy' : 'Cancel'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RestaurantList;
