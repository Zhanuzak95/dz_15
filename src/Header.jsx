import React from "react";
function Header() {
  return (
    <header className="bg-slate-800 text-white px-4 py-3">
      <div className="flex items-center justify-between">
        
        <h1 className="text-xl font-bold">
          TaskNest
        </h1>

        <nav className="flex gap-4">
          <button className="text-gray-300 hover:text-white transition">
            Главная
          </button>
          <button className="text-gray-300 hover:text-white transition">
            Задачи
          </button>
          <button className="text-gray-300 hover:text-white transition">
            Профиль
          </button>
        </nav>

      </div>
    </header>
  );
}

export default Header;
