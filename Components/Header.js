// components/Header.js
"use client";
import { useTheme } from "../context/ThemeContext";

export default function Header({ noteCount }) {
    const { darkMode, toggleTheme } = useTheme();

    return (
        <header className="flex justify-between items-center p-6 bg-white dark:bg-gray-800 shadow-md">
            <div className="flex items-center gap-2">
                <span className="text-2xl">📝</span>
                <h1 className="text-xl font-bold tracking-tight">Ghi Chú Cá Nhân</h1>
            </div>

            <div className="flex items-center gap-4">
                <span className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-4 py-1 rounded-full text-sm font-semibold">
                    {noteCount} ghi chú
                </span>

                <button
                    onClick={toggleTheme}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 hover:ring-2 ring-purple-500 transition-all"
                >
                    {darkMode ? "☀️" : "🌙"}
                </button>
            </div>
        </header>
    );
}