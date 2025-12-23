import { useState } from "react";

function MainDashboard() {
  const [boards, setBoards] = useState([
    {
      id: 1,
      title: "Учебная доска",
      description: "Задания по React",
      createdAt: "2025-03-15",
    },
  ]);

  const addBoard = () => {
    const newBoard = {
      id: Date.now(),
      title: "Новая доска",
      description: "Описание доски",
      createdAt: "2025-03-20",
    };

    setBoards([...boards, newBoard]);
  };

  const deleteBoard = (id) => {
    setBoards(boards.filter((board) => board.id !== id));
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4 text-white">
        Mock-доски
      </h1>

      <button
        onClick={addBoard}
        className="mb-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Добавить доску
      </button>

      {/* Сетка карточек */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {boards.map((board) => (
          <div
            key={board.id}
            className="
              bg-slate-800
              border
              rounded-xl
              p-4
              flex
              flex-col
              justify-between
              text-white
              hover:border-blue-500
              hover:shadow-lg
              transition
            "
          >
            {/* Контент карточки */}
            <div>
              <h3 className="text-lg font-semibold mb-2">
                {board.title}
              </h3>
              <p className="text-gray-300 mb-2">
                {board.description}
              </p>
              <p className="text-sm text-gray-400">
                Дата: {board.createdAt}
              </p>
            </div>

            {/* Кнопка */}
            <button
              onClick={() => deleteBoard(board.id)}
              className="mt-4 px-3 py-1 bg-red-600 rounded hover:bg-red-700"
            >
              Удалить
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MainDashboard;
