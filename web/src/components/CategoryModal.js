import React, { useState, useEffect } from "react";
import "./CategoryModal.css";

function CategoryModal({ isOpen, onClose, onSave, category }) {
  const [name, setName] = useState("");
  const [type, setType] = useState("Chi tiêu"); // Mặc định là 'Chi tiêu'

  // useEffect sẽ chạy mỗi khi modal được mở hoặc đối tượng `category` thay đổi
  useEffect(() => {
    // Nếu có `category` truyền vào (tức là đang ở chế độ SỬA)
    if (category) {
      setName(category.name);
      setType(category.type);
    } else {
      // Nếu không (tức là đang ở chế độ THÊM MỚI), reset form
      setName("");
      setType("Chi tiêu");
    }
  }, [category, isOpen]); // Phụ thuộc vào `category` và `isOpen`

  const handleSubmit = (e) => {
    e.preventDefault(); // Ngăn trình duyệt tải lại trang
    if (!name.trim()) {
      alert("Tên danh mục không được để trống!");
      return;
    }
    // Gọi hàm onSave từ component cha với dữ liệu mới
    onSave({ name, type });
  };

  // Nếu modal không mở, không hiển thị gì cả
  if (!isOpen) return null;

  return (
    // Lớp nền mờ bao trùm toàn trang
    <div className="category-modal-overlay">
      {/* Nội dung Modal */}
      <div className="category-modal">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          {category ? "Chỉnh sửa Danh mục" : "Thêm Danh mục mới"}
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Trường nhập Tên danh mục */}
          <div className="mb-4">
            <label
              htmlFor="categoryName"
              className="block text-gray-700 font-medium mb-2"
            >
              Tên danh mục
            </label>
            <input
              id="categoryName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ví dụ: Tiền nhà, Mua sắm..."
              className="input-field"
              required
              autoFocus // Tự động focus vào ô này khi modal mở
            />
          </div>

          {/* Trường chọn Loại danh mục */}
          <div className="mb-6">
            <label
              htmlFor="categoryType"
              className="block text-gray-700 font-medium mb-2"
            >
              Loại
            </label>
            <select
              id="categoryType"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="select-field"
            >
              <option value="Chi tiêu">Chi tiêu</option>
              <option value="Thu nhập">Thu nhập</option>
            </select>
          </div>

          {/* Các nút hành động */}
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-cancel">
              Hủy
            </button>
            <button type="submit" className="btn-primary">
              {category ? "Lưu thay đổi" : "Thêm"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Thêm một chút animation đơn giản với CSS (tùy chọn)
// Bạn có thể thêm đoạn này vào file CSS chính của mình, ví dụ `index.css`
/*
@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fade-in-up {
  animation: fade-in-up 0.3s ease-out forwards;
}
*/

export default CategoryModal;
