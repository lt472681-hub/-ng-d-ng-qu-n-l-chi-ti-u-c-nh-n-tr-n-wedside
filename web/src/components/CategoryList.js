import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

// Component con cho mỗi hàng trong bảng (mỗi danh mục)
// Việc tách ra component nhỏ này giúp code dễ đọc hơn
const CategoryItem = ({ category, onEdit, onDelete }) => {
  const isExpense = category.type === "Chi tiêu";

  // Thay đổi màu sắc của tag "Loại" tùy theo là Chi tiêu hay Thu nhập
  const typeClasses = isExpense
    ? "bg-red-100 text-red-800"
    : "bg-green-100 text-green-800";

  return (
    <tr className="border-b hover:bg-gray-50 transition-colors duration-200">
      <td className="p-4 font-medium text-gray-800">{category.name}</td>
      <td className="p-4">
        <span
          className={`px-3 py-1 text-sm font-semibold rounded-full ${typeClasses}`}
        >
          {category.type}
        </span>
      </td>
      <td className="p-4 text-center">
        <div className="flex justify-center items-center gap-4">
          <button
            onClick={() => onEdit(category)}
            className="text-gray-500 hover:text-blue-600 transition-colors"
            aria-label="Chỉnh sửa"
            title="Chỉnh sửa"
          >
            <FaEdit size={18} />
          </button>
          <button
            onClick={() => onDelete(category.id)}
            className="text-gray-500 hover:text-red-600 transition-colors"
            aria-label="Xóa"
            title="Xóa"
          >
            <FaTrash size={16} />
          </button>
        </div>
      </td>
    </tr>
  );
};

// Component chính cho cả bảng danh sách
const CategoryList = ({ categories, onEdit, onDelete }) => {
  return (
    <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200">
      <table className="w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-4 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">
              Tên danh mục
            </th>
            <th className="p-4 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">
              Loại
            </th>
            <th className="p-4 text-center text-sm font-semibold text-gray-600 uppercase tracking-wider">
              Hành động
            </th>
          </tr>
        </thead>
        <tbody>
          {/* Kiểm tra nếu có danh mục thì hiển thị, không thì báo trống */}
          {categories.length > 0 ? (
            categories.map((cat) => (
              <CategoryItem
                key={cat.id}
                category={cat}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))
          ) : (
            <tr>
              <td colSpan="3" className="text-center p-6 text-gray-500">
                Chưa có danh mục nào. Hãy thêm một danh mục mới!
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CategoryList;
