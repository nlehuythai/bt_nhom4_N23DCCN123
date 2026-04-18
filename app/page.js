// app/page.js
"use client";
import { useState, useEffect } from "react";
import Header from "../Components/Header";
import { ThemeProvider } from "../context/ThemeContext";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [inputValue, setInputValue] = useState("");

  // 1. Load dữ liệu từ localStorage khi trang vừa mở
  useEffect(() => {
    const saved = localStorage.getItem("my-notes-data");
    if (saved) {
      try {
        setNotes(JSON.parse(saved));
      } catch (e) {
        console.error("Lỗi parse dữ liệu:", e);
      }
    }
  }, []);

  // 2. Tự động lưu vào localStorage mỗi khi danh sách notes thay đổi
  useEffect(() => {
    localStorage.setItem("my-notes-data", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (!inputValue.trim()) return;
    const newNote = {
      id: Date.now(),
      text: inputValue,
      time: new Date().toLocaleString("vi-VN"),
    };
    setNotes([newNote, ...notes]);
    setInputValue("");
  };

  const deleteNote = (id) => {
    if (confirm("Bạn có chắc muốn xóa ghi chú này?")) {
      setNotes(notes.filter((n) => n.id !== id));
    }
  };

  return (
    <ThemeProvider>
      <Header noteCount={notes.length} />

      <main className="max-w-2xl mx-auto p-6">
        {/* Form nhập */}
        <div className="flex gap-2 mb-8 group">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addNote()}
            placeholder="Nhập ghi chú mới..."
            className="flex-1 p-4 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-800 outline-none focus:ring-2 focus:ring-purple-500 transition-all"
          />
          <button
            onClick={addNote}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-4 rounded-xl font-bold shadow-lg shadow-purple-500/30 transition-all active:scale-95"
          >
            + Thêm
          </button>
        </div>

        {/* Danh sách */}
        <div className="space-y-4">
          {notes.map((note) => (
            <div
              key={note.id}
              className="group bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex justify-between items-center hover:shadow-md transition-all animate-in fade-in slide-in-from-bottom-2"
            >
              <div>
                <p className="text-lg leading-tight">{note.text}</p>
                <p className="text-[11px] text-gray-400 mt-2 font-mono uppercase">
                  {note.time}
                </p>
              </div>
              <button
                onClick={() => deleteNote(note.id)}
                className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded-lg transition-all"
              >
                Xóa
              </button>
            </div>
          ))}

          {notes.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-400 italic">Chưa có ghi chú nào. Hãy thêm gì đó!</p>
            </div>
          )}
        </div>
      </main>
    </ThemeProvider>
  );
}