import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";
import CategoryList from "../components/CategoryList";
import CategoryModal from "../components/CategoryModal";
import "./Categories.css";

// Dữ liệu ban đầu (sau này có thể lấy từ API)
const initialCategories = [
  { id: 1, name: "Ăn uống", type: "Chi tiêu" },
  { id: 2, name: "Lương", type: "Thu nhập" },
  { id: 3, name: "Đi lại", type: "Chi tiêu" },
  { id: 4, name: "Đầu tư", type: "Thu nhập" },
];

function CategoriesPage() {
  const [categories, setCategories] = useState(initialCategories);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // State để biết đang sửa danh mục nào, null nghĩa là đang thêm mới
  const [editingCategory, setEditingCategory] = useState(null);

  // Mở modal để thêm mới
  const handleAddCategory = () => {
    setEditingCategory(null);
    setIsModalOpen(true);
  };

  // Mở modal để chỉnh sửa
  const handleEditCategory = (category) => {
    setEditingCategory(category);
    setIsModalOpen(true);
  };

  // Xóa danh mục (có hỏi xác nhận)
  const handleDeleteCategory = (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa danh mục này không?")) {
      setCategories(categories.filter((cat) => cat.id !== id));
    }
  };

  // Xử lý lưu (thêm mới hoặc cập nhật)
  const handleSaveCategory = (categoryData) => {
    if (editingCategory) {
      // Cập nhật
      setCategories(
        categories.map((cat) =>
          cat.id === editingCategory.id ? { ...cat, ...categoryData } : cat
        )
      );
    } else {
      // Thêm mới
      setCategories([...categories, { id: Date.now(), ...categoryData }]);
    }
    setIsModalOpen(false); // Đóng modal sau khi lưu
  };

  return (
    <div className="categories-page">
      <div className="container">
        <header className="categories-header">
          <h1 className="title">📂 Quản lý Danh mục</h1>
          <button onClick={handleAddCategory} className="btn-add">
            <FaPlus />
            <span>Thêm mới</span>
          </button>
        </header>

        <main>
          <CategoryList
            categories={categories}
            onEdit={handleEditCategory}
            onDelete={handleDeleteCategory}
          />
        </main>

        {isModalOpen && (
          <CategoryModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSave={handleSaveCategory}
            category={editingCategory}
          />
        )}
      </div>
    </div>
  );
}

export default CategoriesPage;
