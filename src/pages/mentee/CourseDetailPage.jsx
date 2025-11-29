// src/pages/mentee/CourseDetailPage.jsx
import React, { useState } from "react";
import { NavLink, Link, useParams } from "react-router-dom";

function AccordionSection({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b last:border-b-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 text-sm hover:bg-gray-50"
      >
        <span className="font-medium text-gray-800">{title}</span>
        <span className="text-xs text-gray-500">{open ? "▴" : "▾"}</span>
      </button>
      {open && <div className="border-t px-4 py-2 bg-white">{children}</div>}
    </div>
  );
}

export default function CourseDetailPage() {
  const { courseId } = useParams();
  const courseName = "[Tên lớp học]";

  return (
    <div className="min-h-screen bg-white">
      {/* TOP BAR */}
      <header className="bg-[#0b6fe0] text-white shadow-md">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center border border-white/30">
              <span className="text-xl">🎓</span>
            </div>
            <span className="font-semibold text-sm md:text-base">
              Hệ thống quản lý học tập
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <NavLink
              to="/mentee"
              className="hover:border-b hover:border-white/60"
            >
              Trang chủ
            </NavLink>
            <NavLink
              to="/mentee/courses"
              className={({ isActive }) =>
                isActive
                  ? "font-semibold border-b-2 border-white"
                  : "hover:border-b hover:border-white/60"
              }
            >
              Khóa học của tôi
            </NavLink>
            <NavLink
              to="/mentee/register"
              className="hover:border-b hover:border-white/60"
            >
              Đăng ký môn học
            </NavLink>
            <NavLink
              to="/mentee/schedule"
              className="hover:border-b hover:border-white/60"
            >
              Lịch học
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <button className="relative w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-lg">
              🔔
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-[10px] flex items-center justify-center">
                11
              </span>
            </button>
            <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-xs md:text-sm">
              <span className="w-6 h-6 rounded-full bg-white/40 flex items-center justify-center text-[11px]">
                U
              </span>
              <span>Username</span>
            </div>
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <main className="max-w-6xl mx-auto px-6 py-5">
        {/* breadcrumb */}
        <div className="text-xs text-gray-500 mb-2">
          <Link to="/mentee" className="hover:underline">
            Trang chủ
          </Link>{" "}
          /{" "}
          <Link to="/mentee/courses" className="hover:underline">
            Các khóa học của tôi
          </Link>{" "}
          / <span>{courseName}</span>
        </div>

        <h1 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4">
          {courseName}
        </h1>

        {/* tabs */}
        <div className="flex gap-6 text-sm border-b mb-4">
          <button className="pb-2 border-b-2 border-[#0b6fe0] text-[#0b6fe0] font-semibold">
            Khóa học
          </button>
          <button className="pb-2 text-gray-500 hover:text-gray-700">
            Điểm số
          </button>
        </div>

        {/* ACCORDION */}
        <div className="border rounded-md bg-gray-50">
          {/* 1. Chung */}
          <AccordionSection title="Chung" defaultOpen>
            <div className="divide-y text-sm">
              <div className="flex items-center justify-between py-2">
                <span>Đề cương môn học</span>
                <button className="text-blue-600 text-xs hover:underline">
                  Xem chi tiết
                </button>
              </div>
              <div className="flex items-center justify-between py-2">
                <span>Thông báo ngày 29/10</span>
                <button className="text-blue-600 text-xs hover:underline">
                  Xem chi tiết
                </button>
              </div>
            </div>
          </AccordionSection>

          {/* 2. Bài giảng */}
          <AccordionSection title="Bài giảng">
            <div className="divide-y text-sm">
              {["Chương 1", "Chương 2", "Chương 3", "Chương 4", "Chương 5"].map(
                (ch, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between py-2"
                  >
                    <span>{ch}</span>
                    <button className="text-blue-600 text-xs hover:underline">
                      Xem chi tiết
                    </button>
                  </div>
                )
              )}
            </div>
          </AccordionSection>

          {/* 3. Lớp học */}
          <AccordionSection title="Lớp học">
            <div className="divide-y text-sm">
              {["Buổi 1", "Buổi 2", "Buổi 3", "Buổi 4", "Buổi 5"].map(
                (s, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between py-2"
                  >
                    <span>{s}</span>
                    <Link
                      to={`/mentee/courses/${courseId}/sessions/${i + 1}`}
                      className="text-blue-600 text-xs hover:underline"
                    >
                      {i === 0 ? "Đã kết thúc" : "Tham gia"}
                    </Link>
                  </div>
                )
              )}
            </div>
          </AccordionSection>

          {/* 4. Bài tập */}
          <AccordionSection title="Bài tập">
            <div className="divide-y text-sm">
              {/* Bài tập ôn tập chương 1 */}
              <div className="flex items-center justify-between py-2">
                <span>Bài tập ôn tập chương 1</span>
                <button className="text-blue-600 text-xs hover:underline">
                  Xem chi tiết
                </button>
              </div>

              {/* Quiz ôn tập chương 1 */}
              <div className="flex items-center justify-between py-2">
                <span>Quiz ôn tập chương 1</span>
                <Link
                  to={`/mentee/courses/${courseId}/quizzes/1`}
                  className="text-blue-600 text-xs hover:underline"
                >
                  Tham gia
                </Link>
              </div>

              {/* Bài tập ôn tập chương 2 */}
              <div className="flex items-center justify-between py-2">
                <span>Bài tập ôn tập chương 2</span>
                <button className="text-blue-600 text-xs hover:underline">
                  Xem chi tiết
                </button>
              </div>

              {/* Quiz ôn tập chương 2 */}
              <div className="flex items-center justify-between py-2">
                <span>Quiz ôn tập chương 2</span>
                <Link
                  to={`/mentee/courses/${courseId}/quizzes/2`}
                  className="text-blue-600 text-xs hover:underline"
                >
                  Tham gia
                </Link>
              </div>

              {/* Quiz ôn tập giữa kỳ */}
              <div className="flex items-center justify-between py-2">
                <span>Quiz ôn tập giữa kỳ</span>
                <Link
                  to={`/mentee/courses/${courseId}/quizzes/3`}
                  className="text-blue-600 text-xs hover:underline"
                >
                  Tham gia
                </Link>
              </div>
            </div>
          </AccordionSection>
        </div>
      </main>
    </div>
  );
}
