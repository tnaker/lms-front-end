import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// Định nghĩa màu chủ đạo
const PRIMARY_COLOR = "#1F4E79";

export default function LoginLMS() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Xử lý đăng nhập LMS (GIỮ NGUYÊN API/LOGIC)
    if (username && password) {
      // --- LOGIC ĐIỀU HƯỚNG MỚI ---
      
      // Kiểm tra username để phân quyền (Giả lập)
      // Trong thực tế: Bạn sẽ check biến role trả về từ API (ví dụ: res.data.role === 'tutor')
      
      if (username.toLowerCase().includes("tutor")) {
        // Nếu tên đăng nhập có chữ "tutor", chuyển sang trang Giảng viên
        navigate("/tutor");
      } else {
        // Mặc định chuyển sang trang Mentee (Dashboard)
        navigate("/mentee");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* 1. Header Top Bar màu xanh chủ đạo */}
      <div style={{ backgroundColor: PRIMARY_COLOR }} className="flex items-center h-16 px-4 shadow-md">
        {/* Logo và Tiêu đề trong Header */}
        <div className="flex items-center">
          <img
            // Giảm kích thước logo để đặt ở góc trên bên trái
            className="h-12 w-auto" 
            src="/images/logobachkhoa.png" // Đảm bảo đường dẫn này đúng
            alt="Logo BK"
          />
          <h1 className="ml-3 text-xl font-bold text-white uppercase">
            Đăng nhập
          </h1>
        </div>
      </div>
      {/* Kết thúc Header */}

      <div className="flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
        {/* Khung đăng nhập theo style của ảnh mẫu */}
        <div className="max-w-md w-full p-8 bg-white rounded-lg shadow-xl">
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Tên người dùng */}
            <div>
              <label
                htmlFor="username"
                className="block text-base font-normal text-gray-700 mb-1" // Chỉnh font size/weight
              >
                Tên người dùng
              </label>
              <input
                id="username"
                name="username"
                type="text"
                required
                className="appearance-none rounded-md relative block w-full px-4 py-2 border border-gray-300 placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:text-sm"
                placeholder="Nhập 'tutor' để vào Tutor, tên khác để vào Mentee" // Cập nhật placeholder hướng dẫn
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            
            {/* Mật khẩu */}
            <div>
              <label
                htmlFor="password"
                className="block text-base font-normal text-gray-700 mb-1" // Chỉnh font size/weight
              >
                Mật khẩu
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="appearance-none rounded-md relative block w-full px-4 py-2 border border-gray-300 placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:text-sm"
                placeholder="Nhập mật khẩu của bạn" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* Nút Đăng nhập */}
            <div className="pt-2"> 
              <button
                type="submit"
                style={{ backgroundColor: PRIMARY_COLOR }}
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-base font-medium rounded-md text-white hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-700 transition"
              >
                Đăng nhập
              </button>
            </div>
          </form>

          {/* Quên mật khẩu? */}
          <div className="mt-4 text-center">
            <button
              type="button"
              className="text-base text-gray-600 hover:text-gray-800 transition"
              onClick={() => { /* Xử lý chuyển hướng đến trang quên mật khẩu */ }}
            >
              Quên mật khẩu?
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}